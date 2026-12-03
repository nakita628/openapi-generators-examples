import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(WebhookInfoSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('query', z.object({ uri: z.string().nullable().default(null).exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    validator(
      'json',
      z.object({
        httpMethod: z.string().meta({ description: 'HTTP method to use to contact the webhook' }),
        uri: z.string().meta({ description: 'Webhook URI endpoint' }),
        event: z.string().meta({ description: 'Event class name to listen to' }),
        eventFilter: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'Mongo filter to apply to the serialized data to decide if firing' })
          .exactOptional(),
        userIdFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
          })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Array of headers to send' })
          .exactOptional(),
        authMethod: z
          .enum(['none', 'header'])
          .nullable()
          .meta({ description: 'Authentication method to use' })
          .exactOptional(),
        authData: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'Array of data for authentication' })
          .exactOptional(),
        tokenNeeded: z
          .object({
            user_ids: z.array(z.string()).exactOptional(),
            user_roles: z.array(z.string()).exactOptional(),
          })
          .nullable()
          .default(null)
          .meta({
            description:
              'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          })
          .exactOptional(),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Webhook not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    validator(
      'json',
      z.object({
        httpMethod: z.string().meta({ description: 'HTTP method to use to contact the webhook' }),
        uri: z.string().meta({ description: 'Webhook URI endpoint' }),
        event: z.string().meta({ description: 'Event class name to listen to' }),
        eventFilter: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'Mongo filter to apply to the serialized data to decide if firing' })
          .exactOptional(),
        userIdFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
          })
          .exactOptional(),
        headers: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Array of headers to send' })
          .exactOptional(),
        authMethod: z
          .enum(['none', 'header'])
          .nullable()
          .meta({ description: 'Authentication method to use' })
          .exactOptional(),
        authData: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'Array of data for authentication' })
          .exactOptional(),
        tokenNeeded: z
          .object({
            user_ids: z.array(z.string()).exactOptional(),
            user_roles: z.array(z.string()).exactOptional(),
          })
          .nullable()
          .default(null)
          .meta({
            description:
              'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
          })
          .exactOptional(),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64()),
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
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Insufficient permissions',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appid: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
