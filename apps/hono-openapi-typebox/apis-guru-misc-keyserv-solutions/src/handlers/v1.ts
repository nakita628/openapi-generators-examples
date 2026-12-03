import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .get(
    '/v1/KeysApi/Current/:serial',
    describeRoute({
      operationId: 'KeysApi_Current',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([CurrentKeySchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Custom/:serial',
    describeRoute({
      operationId: 'KeysApi_Custom',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Expiry/:serial',
    describeRoute({
      operationId: 'KeysApi_Expiry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([ExpirySchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Find/:serial',
    describeRoute({
      operationId: 'KeysApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([KeyViewSchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['KeysApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi',
    describeRoute({
      operationId: 'ProductsApi_PatchProduct2',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([ProductCreateModifySchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    describeRoute({
      operationId: 'ProductsApi_PatchProduct',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([ProductCreateModifySchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Count',
    describeRoute({
      operationId: 'ProductsApi_Count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([CountOfSchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator('json', toStandardSchemaV1(Type.Union([Type.Union([ApiKeySchema]), Type.Null()]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Find',
    describeRoute({
      operationId: 'ProductsApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([ProductViewSchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Array(ProductViewSchema), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Union([Type.Union([ApiKeySchema]), Type.Null()]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    describeRoute({
      operationId: 'ProductsApi_Save',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([ProductViewSchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ProductsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([ProductCreateModifySchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/:serial',
    describeRoute({
      operationId: 'ProductsApi_DeleteProduct2',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-api-key': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ProductsApi/:serial',
    describeRoute({
      operationId: 'ProductsApi_DeleteProduct',
      responses: { '204': { description: '' } },
      tags: ['ProductsApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-api-key': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/SubscriptionsApi',
    describeRoute({
      operationId: 'SubscriptionsApi_PutSubscription',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([SubscriptionCreateModifySchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    describeRoute({
      operationId: 'SubscriptionsApi_PutSubscription2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([SubscriptionCreateModifySchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    describeRoute({
      operationId: 'SubscriptionsApi_Count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([CountOfSchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([ApiCredentialsSchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    describeRoute({
      operationId: 'SubscriptionsApi_Disable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    describeRoute({
      operationId: 'SubscriptionsApi_Enable',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    describeRoute({
      operationId: 'SubscriptionsApi_Find',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([SubscriptionViewSchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Array(SubscriptionViewSchema), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    describeRoute({
      operationId: 'SubscriptionsApi_Save',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.Union([KeyViewSchema]), Type.Null()])),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['SubscriptionsApi'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Union([SubscriptionCreateModifySchema]), Type.Null()])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    describeRoute({
      operationId: 'SubscriptionsApi_DeleteSubscription2',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keep: Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-api-key': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    describeRoute({
      operationId: 'SubscriptionsApi_DeleteSubscription',
      responses: { '204': { description: '' } },
      tags: ['SubscriptionsApi'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keep: Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-api-key': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
