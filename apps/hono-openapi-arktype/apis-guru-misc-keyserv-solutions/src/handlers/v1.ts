import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(CurrentKeySchema).or('null')) } },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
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
          content: { 'application/json': { schema: resolver(type(ExpirySchema).or('null')) } },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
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
          content: { 'application/json': { schema: resolver(type(KeyViewSchema).or('null')) } },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator(
      'param',
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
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
    validator('json', type(ProductCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    describeRoute({
      operationId: 'ProductsApi_PatchProduct',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator('json', type(ProductCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Count',
    describeRoute({
      operationId: 'ProductsApi_Count',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CountOfSchema).or('null')) } },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator('json', type(ApiKeySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Find',
    describeRoute({
      operationId: 'ProductsApi_Find',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ProductViewSchema).or('null')) } },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    ),
    validator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/List',
    describeRoute({
      operationId: 'ProductsApi_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(type(ProductViewSchema).array()).or('null')),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    ),
    validator('json', type(ApiKeySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    describeRoute({
      operationId: 'ProductsApi_Save',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type(ProductViewSchema).or('null')) } },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator('json', type(ProductCreateModifySchema).or('null')),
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
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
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
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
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
    validator('json', type(SubscriptionCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    describeRoute({
      operationId: 'SubscriptionsApi_PutSubscription2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(SubscriptionCreateModifySchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    describeRoute({
      operationId: 'SubscriptionsApi_Count',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CountOfSchema).or('null')) } },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(ApiCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    describeRoute({
      operationId: 'SubscriptionsApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionViewSchema).or('null')) },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/List',
    describeRoute({
      operationId: 'SubscriptionsApi_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(type(SubscriptionViewSchema).array()).or('null')),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).or('null'),
        ),
      }),
    ),
    validator('json', type(FindCredentialsSchema).or('null')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    describeRoute({
      operationId: 'SubscriptionsApi_Save',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type(KeyViewSchema).or('null')) } },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator('json', type(SubscriptionCreateModifySchema).or('null')),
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
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator(
      'query',
      type({
        keep: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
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
      type({
        serial: type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator(
      'query',
      type({
        keep: type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-api-key': type(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
