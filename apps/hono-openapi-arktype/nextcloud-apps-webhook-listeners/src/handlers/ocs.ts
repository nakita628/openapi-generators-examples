import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OCSMetaSchema, WebhookInfoSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    describeRoute({
      operationId: 'webhooks-index',
      summary: 'List registered webhooks',
      description: 'This endpoint requires admin access',
      tags: ['webhooks'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Webhook registrations returned',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: type(WebhookInfoSchema).array() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator('query', type({ 'uri?': 'string | null' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    describeRoute({
      operationId: 'webhooks-create',
      summary: 'Register a new webhook',
      description: 'This endpoint requires admin access',
      tags: ['webhooks'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Webhook registration returned',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ex-app-id?': 'string',
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        httpMethod: type('string').describe('HTTP method to use to contact the webhook'),
        uri: type('string').describe('Webhook URI endpoint'),
        event: type('string').describe('Event class name to listen to'),
        'eventFilter?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('Mongo filter to apply to the serialized data to decide if firing'),
        'userIdFilter?': type('string | null').describe(
          'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        ),
        'headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Array of headers to send'),
        'authMethod?': type("'none' | 'header' | null").describe('Authentication method to use'),
        'authData?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('Array of data for authentication'),
        'tokenNeeded?': type(type({ 'user_ids?': 'string[]', 'user_roles?': 'string[]' }))
          .or('null')
          .describe(
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    describeRoute({
      operationId: 'webhooks-show',
      summary: 'Get details on a registered webhook',
      description: 'This endpoint requires admin access',
      tags: ['webhooks'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Webhook registration returned',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'Webhook not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    describeRoute({
      operationId: 'webhooks-update',
      summary: 'Update an existing webhook registration',
      description: 'This endpoint requires admin access',
      tags: ['webhooks'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Webhook registration returned',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ex-app-id?': 'string',
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        httpMethod: type('string').describe('HTTP method to use to contact the webhook'),
        uri: type('string').describe('Webhook URI endpoint'),
        event: type('string').describe('Event class name to listen to'),
        'eventFilter?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('Mongo filter to apply to the serialized data to decide if firing'),
        'userIdFilter?': type('string | null').describe(
          'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        ),
        'headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Array of headers to send'),
        'authMethod?': type("'none' | 'header' | null").describe('Authentication method to use'),
        'authData?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('Array of data for authentication'),
        'tokenNeeded?': type(type({ 'user_ids?': 'string[]', 'user_roles?': 'string[]' }))
          .or('null')
          .describe(
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    describeRoute({
      operationId: 'webhooks-destroy',
      summary: 'Remove an existing webhook registration',
      description: 'This endpoint requires admin access',
      tags: ['webhooks'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Boolean returned whether something was deleted',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) })),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/:appid',
    describeRoute({
      operationId: 'webhooks-delete-by-app-id',
      summary: 'Remove all existing webhook registration mapped to an AppAPI app id',
      description: 'This endpoint requires admin access',
      tags: ['webhooks'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Integer number of registrations deleted',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ appid: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
