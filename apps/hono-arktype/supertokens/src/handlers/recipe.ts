import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserIdSchema, TenantInputSchema, TenantInputV2Schema } from '../components'

export const recipeHandler = new Hono()
  .post(
    '/recipe/totp/device/import',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        userId: UserIdSchema,
        'deviceName?': 'string',
        skew: 'number',
        period: 'number',
        secretKey: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type(type({ connectionUriDomain: 'string' })).and(TenantInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain/v2',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type(type({ connectionUriDomain: 'string' })).and(TenantInputV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/connectionuridomain/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ connectionUriDomain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list/v2',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type(type({ appId: 'string' })).and(TenantInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app/v2',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type(type({ appId: 'string' })).and(TenantInputV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/app/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ appId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list/v2',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
