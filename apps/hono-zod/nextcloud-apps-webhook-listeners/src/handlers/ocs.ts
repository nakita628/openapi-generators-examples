import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    sValidator('query', z.object({ uri: z.string().nullable().default(null).exactOptional() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'header',
      z.object({
        'ex-app-id': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/:appid',
    sValidator('param', z.object({ appid: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
