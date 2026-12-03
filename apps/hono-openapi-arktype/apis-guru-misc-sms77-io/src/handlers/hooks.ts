import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    describeRoute({
      operationId: 'HooksGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'hooks?': type(
                    type({
                      'created?': 'string',
                      'event_type?': 'string',
                      'id?': 'string',
                      'request_method?': 'string',
                      'target_url?': 'string',
                    }),
                  ).array(),
                  'success?': 'boolean',
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['hooks'],
    }),
    validator('query', type({ action: "'read'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    describeRoute({
      operationId: 'HooksPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'id?': 'number.integer', 'success?': 'boolean' })),
            },
          },
          description: 'Hook subscribed',
        },
      },
      tags: ['hooks'],
    }),
    validator(
      'query',
      type({
        action: "'subscribe' | 'unsubscribe'",
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'target_url?': 'string',
        'event_type?': "'all' | 'sms_mo' | 'dlr' | 'voice_status'",
        'request_method?': "'POST' | 'JSON' | 'GET'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
