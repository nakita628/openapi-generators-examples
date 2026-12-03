import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'total?': type('number').describe('total number of results'),
                  webhooks: type(WebhookSchema).array(),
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
    validator('query', type({ 'expand?': 'string' })),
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
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'event?': type('string').describe('The webhook event'),
        'id_auth?': type('string').describe(
          'The webhook authentication process to use (its ID or its name)',
        ),
        'id_service?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The service ID to associate with the webhook'),
        'id_user?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The user ID to associate with the webhook'),
        'params?': type('string').describe(
          'The webhook parameters as an object with three keys: type, key and value',
        ),
        'url?': type('string').describe('The webhook callback url'),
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
    validator('query', type({ 'expand?': 'string' })),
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
                type({
                  authproviders: type(AuthProviderSchema).array(),
                  'total?': type('number').describe('total number of results'),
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
    validator('query', type({ 'expand?': 'string' })),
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
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'config?': type('string').describe(
          'The authentication process configuration. A dict contains either the certificate',
        ),
        name: type('string').describe('The name of the authentication process to differentiate'),
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The type of the authentication process (oauth, certificate, token, etc...)'),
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
    validator('query', type({ 'expand?': 'string' })),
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
      type({
        id_auth: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'config?': type('string').describe(
          'The authentication process configuration. A dict containt either the certificate',
        ),
        name: type('string').describe('The name of the authentication process to differentiate'),
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The type of the authentication process (oauth, certificate, token, etc...)'),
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
      type({
        id_auth: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'config?': type('string').describe(
          'The authentication process configuration. A dict containing either the certificate',
        ),
        name: type('string').describe('The name of the authentication process to differentiate'),
        type: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The type of the authentication process (oauth, certificate, token, etc...)'),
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
      type({
        id_auth: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'deleted?': type('string').describe("a date to delete the webhook or 'null' to enable it"),
        'event?': type('string').describe('The webhook event'),
        'id_auth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The webhook authentication process to use'),
        'id_service?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The service ID to associate with the webhook'),
        'id_user?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The user ID to associate with the webhook'),
        'url?': type('string').describe('The webhook callback url'),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'deleted?': type('string').describe("a date to delete the webhook or 'null' to enable it"),
        'event?': type('string').describe('The webhook event'),
        'id_auth?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The webhook authentication process to use'),
        'id_service?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The service ID to associate with the webhook'),
        'id_user?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The user ID to associate with the webhook'),
        'url?': type('string').describe('The webhook callback url'),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
                type({
                  'total?': type('number').describe('total number of results'),
                  webhooks: type(WebhookSchema).array(),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        key: 'string',
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        key: 'string',
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        key: 'string',
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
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
                type({
                  'total?': type('number').describe('total number of results'),
                  webhooklogs: type(WebhookLogSchema).array(),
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
      type({
        id_webhook: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'id_user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
