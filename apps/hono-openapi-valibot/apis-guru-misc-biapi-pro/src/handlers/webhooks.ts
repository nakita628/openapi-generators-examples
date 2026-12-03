import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  webhooks: v.array(WebhookSchema),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          event: v.pipe(v.string(), v.description('The webhook event')),
          id_auth: v.pipe(
            v.string(),
            v.description('The webhook authentication process to use (its ID or its name)'),
          ),
          id_service: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The service ID to associate with the webhook'),
          ),
          id_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The user ID to associate with the webhook'),
          ),
          params: v.pipe(
            v.string(),
            v.description(
              'The webhook parameters as an object with three keys: type, key and value',
            ),
          ),
          url: v.pipe(v.string(), v.description('The webhook callback url')),
        }),
      ),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
                v.object({
                  authproviders: v.array(AuthProviderSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.object({
        config: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The authentication process configuration. A dict contains either the certificate',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the authentication process to differentiate'),
        ),
        type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'The type of the authentication process (oauth, certificate, token, etc...)',
          ),
        ),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_auth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.object({
        config: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The authentication process configuration. A dict containt either the certificate',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the authentication process to differentiate'),
        ),
        type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'The type of the authentication process (oauth, certificate, token, etc...)',
          ),
        ),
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
      v.object({
        id_auth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.object({
        config: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The authentication process configuration. A dict containing either the certificate',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the authentication process to differentiate'),
        ),
        type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'The type of the authentication process (oauth, certificate, token, etc...)',
          ),
        ),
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
      v.object({
        id_auth: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          deleted: v.pipe(
            v.string(),
            v.description("a date to delete the webhook or 'null' to enable it"),
          ),
          event: v.pipe(v.string(), v.description('The webhook event')),
          id_auth: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The webhook authentication process to use'),
          ),
          id_service: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The service ID to associate with the webhook'),
          ),
          id_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The user ID to associate with the webhook'),
          ),
          url: v.pipe(v.string(), v.description('The webhook callback url')),
        }),
      ),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          deleted: v.pipe(
            v.string(),
            v.description("a date to delete the webhook or 'null' to enable it"),
          ),
          event: v.pipe(v.string(), v.description('The webhook event')),
          id_auth: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The webhook authentication process to use'),
          ),
          id_service: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The service ID to associate with the webhook'),
          ),
          id_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The user ID to associate with the webhook'),
          ),
          url: v.pipe(v.string(), v.description('The webhook callback url')),
        }),
      ),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  webhooks: v.array(WebhookSchema),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        key: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        key: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        key: v.string(),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
                v.object({
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                  webhooklogs: v.array(WebhookLogSchema),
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
      v.object({
        id_webhook: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          id_user: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          min_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          max_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expand: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
