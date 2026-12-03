import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionHandler = new Hono()
  .get(
    '/action/:actionId',
    describeRoute({
      deprecated: true,
      summary: 'Get action result (deprecated)',
      description:
        'Retrieves the result of an asynchronous action. See [Asynchronous action documentation](/guides/platform/functions/action-functions#trigger-asynchronously) for more details.',
      responses: {
        '200': {
          description: 'The action has completed successfully (output cannot exceed 2MB)',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'your-properties?': type('string').describe('The data returned by the action'),
                }).describe('The data returned by the action'),
              ),
            },
          },
        },
        '404': {
          description: 'No results. The action has not completed yet',
          content: {
            'application/json': {
              schema: resolver(type({ 'error?': type({ 'message?': 'string' }) })),
            },
          },
        },
        '500': {
          description: 'The action has completed with an error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({ 'message?': 'string', 'code?': 'string', 'payload?': type({}) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ actionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/trigger',
    describeRoute({
      deprecated: true,
      summary: 'Trigger an action (deprecated)',
      description:
        'Legacy action execution. Use POST /connections/{connectionId}/tools/{name}/calls for new synchronous callers. Existing async callers can continue using this endpoint.',
      responses: {
        '200': {
          description: 'The result of the action.',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'your-properties?': type({}).describe('The data returned by the action'),
                  }).describe(
                    'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
                  ),
                ).or(
                  type({
                    statusUrl: type('string').describe('URL to poll for the action result'),
                    id: type('string').describe('Unique identifier for the asynchronous action'),
                  }).describe(
                    'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        },
        '424': {
          description: 'Action http error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  error: type({
                    message: 'string',
                    code: 'string',
                    payload: type({}),
                    'upstream?': type({
                      'status?': 'number.integer',
                      'headers?': type({ 'content-type?': 'string' }).narrow((data) =>
                        Object.entries(data).every(
                          ([key, value]) =>
                            !new RegExp('^x-rate').test(key) || type('string').allows(value),
                        ),
                      ),
                      'body?': 'unknown',
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Action error',
          content: {
            'application/json': {
              schema: resolver(
                type({ error: type({ message: 'string', code: 'string', payload: type({}) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'connection-id': 'string',
        'provider-config-key': 'string',
        'x-async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'x-max-retries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 5'),
      }),
    ),
    validator(
      'json',
      type({
        action_name: type('string').describe('The name of the action to trigger.'),
        'input?': type({}).describe("The necessary input for your action's 'exec' function."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
