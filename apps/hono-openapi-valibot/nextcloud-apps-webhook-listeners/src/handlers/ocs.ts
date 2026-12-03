import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(WebhookInfoSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', v.object({ uri: v.optional(v.nullable(v.string()), null) })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        httpMethod: v.pipe(v.string(), v.description('HTTP method to use to contact the webhook')),
        uri: v.pipe(v.string(), v.description('Webhook URI endpoint')),
        event: v.pipe(v.string(), v.description('Event class name to listen to')),
        eventFilter: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Mongo filter to apply to the serialized data to decide if firing'),
          ),
        ),
        userIdFilter: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Array of headers to send'),
          ),
        ),
        authMethod: v.optional(
          v.pipe(
            v.nullable(v.picklist(['none', 'header'])),
            v.description('Authentication method to use'),
          ),
        ),
        authData: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Array of data for authentication'),
          ),
        ),
        tokenNeeded: v.pipe(
          v.optional(
            v.nullable(
              v.partial(
                v.object({ user_ids: v.array(v.string()), user_roles: v.array(v.string()) }),
              ),
            ),
            null,
          ),
          v.description(
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          ),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Webhook not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ex-app-id': v.optional(v.string()),
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        httpMethod: v.pipe(v.string(), v.description('HTTP method to use to contact the webhook')),
        uri: v.pipe(v.string(), v.description('Webhook URI endpoint')),
        event: v.pipe(v.string(), v.description('Event class name to listen to')),
        eventFilter: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Mongo filter to apply to the serialized data to decide if firing'),
          ),
        ),
        userIdFilter: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Array of headers to send'),
          ),
        ),
        authMethod: v.optional(
          v.pipe(
            v.nullable(v.picklist(['none', 'header'])),
            v.description('Authentication method to use'),
          ),
        ),
        authData: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Array of data for authentication'),
          ),
        ),
        tokenNeeded: v.pipe(
          v.optional(
            v.nullable(
              v.partial(
                v.object({ user_ids: v.array(v.string()), user_roles: v.array(v.string()) }),
              ),
            ),
            null,
          ),
          v.description(
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          ),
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
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ appid: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
