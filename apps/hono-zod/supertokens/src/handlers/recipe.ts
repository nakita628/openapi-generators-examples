import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserIdSchema, TenantInputSchema, TenantInputV2Schema } from '../components'

export const recipeHandler = new Hono()
  .post(
    '/recipe/totp/device/import',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        deviceName: z
          .string()
          .meta({ examples: ['My Authy App'] })
          .exactOptional(),
        skew: z.number().meta({ examples: [0] }),
        period: z.number().meta({ examples: [30] }),
        secretKey: z.string().meta({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        z.object({
          connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
        }),
        TenantInputSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain/v2',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        z.object({
          connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
        }),
        TenantInputV2Schema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/connectionuridomain/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list/v2',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        z.object({ appId: z.string().meta({ examples: ['app1'] }) }),
        TenantInputSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app/v2',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        z.object({ appId: z.string().meta({ examples: ['app1'] }) }),
        TenantInputV2Schema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/app/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ appId: z.string().meta({ examples: ['app1'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list/v2',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
