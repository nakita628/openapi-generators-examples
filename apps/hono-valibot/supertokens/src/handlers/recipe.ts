import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserIdSchema, TenantInputSchema, TenantInputV2Schema } from '../components'

export const recipeHandler = new Hono()
  .post(
    '/recipe/totp/device/import',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
        skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
        period: v.pipe(v.number(), v.metadata({ examples: [30] })),
        secretKey: v.pipe(
          v.string(),
          v.metadata({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.intersect([
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
        }),
        TenantInputSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain/v2',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.intersect([
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
        }),
        TenantInputV2Schema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/connectionuridomain/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        connectionUriDomain: v.pipe(
          v.string(),
          v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list/v2',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.intersect([
        v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
        TenantInputSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app/v2',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.intersect([
        v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
        TenantInputV2Schema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/app/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list/v2',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
