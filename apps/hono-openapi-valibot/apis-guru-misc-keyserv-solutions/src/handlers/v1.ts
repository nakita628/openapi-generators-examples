import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  CountOfSchema,
  CurrentKeySchema,
  ExpirySchema,
  FindCredentialsSchema,
  KeyViewSchema,
  ProductCreateModifySchema,
  ProductViewSchema,
  SubscriptionCreateModifySchema,
  SubscriptionViewSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/KeysApi/Current/:serial',
    describeRoute({
      operationId: 'KeysApi_Current',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([CurrentKeySchema]))) },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Custom/:serial',
    describeRoute({
      operationId: 'KeysApi_Custom',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Expiry/:serial',
    describeRoute({
      operationId: 'KeysApi_Expiry',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([ExpirySchema]))) },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Find/:serial',
    describeRoute({
      operationId: 'KeysApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([KeyViewSchema]))) },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi',
    describeRoute({
      operationId: 'ProductsApi_PatchProduct2',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator('json', v.nullable(v.union([ProductCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    describeRoute({
      operationId: 'ProductsApi_PatchProduct',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator('json', v.nullable(v.union([ProductCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Count',
    describeRoute({
      operationId: 'ProductsApi_Count',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([CountOfSchema]))) },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator('json', v.nullable(v.union([ApiKeySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Find',
    describeRoute({
      operationId: 'ProductsApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([ProductViewSchema]))) },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/List',
    describeRoute({
      operationId: 'ProductsApi_List',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.array(ProductViewSchema))) },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', v.nullable(v.union([ApiKeySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    describeRoute({
      operationId: 'ProductsApi_Save',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([ProductViewSchema]))) },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator('json', v.nullable(v.union([ProductCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/:serial',
    describeRoute({
      operationId: 'ProductsApi_DeleteProduct2',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ProductsApi/:serial',
    describeRoute({
      operationId: 'ProductsApi_DeleteProduct',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/SubscriptionsApi',
    describeRoute({
      operationId: 'SubscriptionsApi_PutSubscription',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([SubscriptionCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    describeRoute({
      operationId: 'SubscriptionsApi_PutSubscription2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([SubscriptionCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    describeRoute({
      operationId: 'SubscriptionsApi_Count',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([CountOfSchema]))) },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([ApiCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    describeRoute({
      operationId: 'SubscriptionsApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([SubscriptionViewSchema]))) },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/List',
    describeRoute({
      operationId: 'SubscriptionsApi_List',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.array(SubscriptionViewSchema))) },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', v.nullable(v.union([FindCredentialsSchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    describeRoute({
      operationId: 'SubscriptionsApi_Save',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(v.nullable(v.union([KeyViewSchema]))) },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', v.nullable(v.union([SubscriptionCreateModifySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    describeRoute({
      operationId: 'SubscriptionsApi_DeleteSubscription2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        keep: v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    describeRoute({
      operationId: 'SubscriptionsApi_DeleteSubscription',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'param',
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        keep: v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
