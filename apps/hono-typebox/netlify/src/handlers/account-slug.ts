import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SiteSetupSchema,
  AccountAddMemberSetupSchema,
  AccountUpdateMemberSetupSchema,
} from '../components'

export const accountSlugHandler = new Hono()
  .get(
    '/:account_slug/sites',
    tbValidator('param', Type.Object({ account_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/sites',
    tbValidator('param', Type.Object({ account_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        configure_dns: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SiteSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members',
    tbValidator('param', Type.Object({ account_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:account_slug/members',
    tbValidator('param', Type.Object({ account_slug: Type.String() })),
    tbValidator('json', AccountAddMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:account_slug/members/:member_id',
    tbValidator('param', Type.Object({ account_slug: Type.String(), member_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:account_slug/members/:member_id',
    tbValidator('param', Type.Object({ account_slug: Type.String(), member_id: Type.String() })),
    tbValidator('json', AccountUpdateMemberSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:account_slug/members/:member_id',
    tbValidator('param', Type.Object({ account_slug: Type.String(), member_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
