import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        event: z.string().meta({ description: 'The webhook event' }).exactOptional(),
        id_auth: z
          .string()
          .meta({ description: 'The webhook authentication process to use (its ID or its name)' })
          .exactOptional(),
        id_service: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The service ID to associate with the webhook' })
          .exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The user ID to associate with the webhook' })
          .exactOptional(),
        params: z
          .string()
          .meta({
            description: 'The webhook parameters as an object with three keys: type, key and value',
          })
          .exactOptional(),
        url: z.string().meta({ description: 'The webhook callback url' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/auth',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/auth',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        config: z
          .string()
          .meta({
            description:
              'The authentication process configuration. A dict contains either the certificate',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the authentication process to differentiate' }),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The type of the authentication process (oauth, certificate, token, etc...)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/auth',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/auth/:id_auth',
    sValidator(
      'param',
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        config: z
          .string()
          .meta({
            description:
              'The authentication process configuration. A dict containt either the certificate',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the authentication process to differentiate' }),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The type of the authentication process (oauth, certificate, token, etc...)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/auth/:id_auth',
    sValidator(
      'param',
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        config: z
          .string()
          .meta({
            description:
              'The authentication process configuration. A dict containing either the certificate',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the authentication process to differentiate' }),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The type of the authentication process (oauth, certificate, token, etc...)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/auth/:id_auth',
    sValidator(
      'param',
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id_webhook',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        deleted: z
          .string()
          .meta({ description: "a date to delete the webhook or 'null' to enable it" })
          .exactOptional(),
        event: z.string().meta({ description: 'The webhook event' }).exactOptional(),
        id_auth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The webhook authentication process to use' })
          .exactOptional(),
        id_service: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The service ID to associate with the webhook' })
          .exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The user ID to associate with the webhook' })
          .exactOptional(),
        url: z.string().meta({ description: 'The webhook callback url' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        deleted: z
          .string()
          .meta({ description: "a date to delete the webhook or 'null' to enable it" })
          .exactOptional(),
        event: z.string().meta({ description: 'The webhook event' }).exactOptional(),
        id_auth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The webhook authentication process to use' })
          .exactOptional(),
        id_service: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The service ID to associate with the webhook' })
          .exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The user ID to associate with the webhook' })
          .exactOptional(),
        url: z.string().meta({ description: 'The webhook callback url' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/add_to_data',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook/add_to_data',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/add_to_data/:key',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook/add_to_data/:key',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data/:key',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/logs',
    sValidator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
