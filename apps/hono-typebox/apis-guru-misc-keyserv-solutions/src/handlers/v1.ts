import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  FindCredentialsSchema,
  ProductCreateModifySchema,
  SubscriptionCreateModifySchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/KeysApi/Current/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Custom/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Expiry/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/KeysApi/Find/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi',
    tbValidator('json', Type.Union([Type.Union([ProductCreateModifySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/ProductsApi',
    tbValidator('json', Type.Union([Type.Union([ProductCreateModifySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Count',
    tbValidator('json', Type.Union([Type.Union([ApiKeySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Find',
    tbValidator(
      'query',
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
    tbValidator('json', Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/List',
    tbValidator(
      'query',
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
    tbValidator('json', Type.Union([Type.Union([ApiKeySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/Save',
    tbValidator('json', Type.Union([Type.Union([ProductCreateModifySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ProductsApi/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator('header', Type.Object({ 'x-api-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ProductsApi/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator('header', Type.Object({ 'x-api-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/SubscriptionsApi',
    tbValidator('json', Type.Union([Type.Union([SubscriptionCreateModifySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi',
    tbValidator('json', Type.Union([Type.Union([SubscriptionCreateModifySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    tbValidator('json', Type.Union([Type.Union([ApiCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    tbValidator('json', Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    tbValidator('json', Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    tbValidator('json', Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    tbValidator('json', Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    tbValidator('json', Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/List',
    tbValidator(
      'query',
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
    tbValidator('json', Type.Union([Type.Union([FindCredentialsSchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    tbValidator('json', Type.Union([Type.Union([SubscriptionCreateModifySchema]), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('header', Type.Object({ 'x-api-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator('header', Type.Object({ 'x-api-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
