import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AuthProviderSchema, WebhookSchema, WebhookLogSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  webhooks: z.array(WebhookSchema),
                }),
              ),
            },
          },
          description: 'webhooks',
        },
      },
      summary: 'Get webhooks',
      tags: ['Administration'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'Adds a new webhook',
      tags: ['Administration'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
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
    describeRoute({
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'Deletes all webhooks',
      tags: ['Administration'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  authproviders: z.array(AuthProviderSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'authproviders',
        },
      },
      summary: 'Get webhooks authentication types',
      tags: ['Administration'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthProviderSchema) } },
          description: 'Successful POST on AuthProvider resource',
        },
      },
      summary: 'Adds a new webhook authentication type',
      tags: ['Administration'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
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
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthProviderSchema) } },
          description: 'Successful DELETE on AuthProvider resource',
        },
      },
      summary: 'Deletes all webhook authentication types',
      tags: ['Administration'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/auth/:id_auth',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthProviderSchema) } },
          description: 'Successful PUT on AuthProvider resource',
        },
      },
      summary: 'Updates the webhook authentication type',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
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
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthProviderSchema) } },
          description: 'Successful POST on AuthProvider resource',
        },
      },
      summary: 'Updates the webhook authentication type',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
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
    describeRoute({
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AuthProviderSchema) } },
          description: 'Successful DELETE on AuthProvider resource',
        },
      },
      summary: 'Deletes the webhook authentication type',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_auth: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id_webhook',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful PUT on Webhook resource',
        },
      },
      summary: 'Updates a webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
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
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'Updates a webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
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
    describeRoute({
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'Deletes a webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/add_to_data',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  webhooks: z.array(WebhookSchema),
                }),
              ),
            },
          },
          description: 'webhooks',
        },
      },
      summary:
        'retrieve the list of the value to add in webhooks when sending the requested webhook',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook/add_to_data',
    describeRoute({
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'Setup a field to store in user config when calling the endpoint',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'delete all entries',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/add_to_data/:key',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful GET on Webhook resource',
        },
      },
      summary: 'retrieve the value to add in the requested webhook for the requested name',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id_webhook/add_to_data/:key',
    describeRoute({
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful POST on Webhook resource',
        },
      },
      summary: 'upate the requested field to store in user config when calling the endpoint',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id_webhook/add_to_data/:key',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'Successful DELETE on Webhook resource',
        },
      },
      summary: 'delete the requested entry',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id_webhook/logs',
    describeRoute({
      description:
        'Get logs of the webhooks.<br><br>By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                  webhooklogs: z.array(WebhookLogSchema),
                }),
              ),
            },
          },
          description: 'webhooklogs',
        },
      },
      summary: 'Get webhooks logs.',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        id_webhook: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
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
