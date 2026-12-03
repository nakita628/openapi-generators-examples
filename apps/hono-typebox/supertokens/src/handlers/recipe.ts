import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UserIdSchema, TenantInputSchema, TenantInputV2Schema } from '../components'

export const recipeHandler = new Hono()
  .post(
    '/recipe/totp/device/import',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        deviceName: Type.Optional(Type.String({ examples: ['My Authy App'] })),
        skew: Type.Number({ examples: [0] }),
        period: Type.Number({ examples: [30] }),
        secretKey: Type.String({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          connectionUriDomain: Type.String({ examples: ['core-1234.supertokens.io:3567'] }),
        }),
        TenantInputSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain/v2',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          connectionUriDomain: Type.String({ examples: ['core-1234.supertokens.io:3567'] }),
        }),
        TenantInputV2Schema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/connectionuridomain/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        connectionUriDomain: Type.String({ examples: ['core-1234.supertokens.io:3567'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list/v2',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({ appId: Type.String({ examples: ['app1'] }) }),
        TenantInputSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app/v2',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({ appId: Type.String({ examples: ['app1'] }) }),
        TenantInputV2Schema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/app/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ appId: Type.String({ examples: ['app1'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list/v2',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
