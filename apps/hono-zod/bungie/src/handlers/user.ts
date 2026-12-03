import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserUserSearchPrefixRequestSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/User/GetBungieNetUserById/:id/',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetSanitizedPlatformDisplayNames/:membershipId/',
    sValidator('param', z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetCredentialTypesForTargetAccount/:membershipId/',
    sValidator('param', z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/User/GetAvailableThemes/', (c) => { throw new Error('Not implemented') })
  .get(
    '/User/GetMembershipsById/:membershipId/:membershipType/',
    sValidator(
      'param',
      z.object({
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/User/GetMembershipsForCurrentUser/', (c) => { throw new Error('Not implemented') })
  .get(
    '/User/GetMembershipFromHardLinkedCredential/:crType/:credential/',
    sValidator(
      'param',
      z.object({
        credential: z.string(),
        crType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'The types of credentials the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.CredentialType.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/Search/Prefix/:displayNamePrefix/:page/',
    sValidator(
      'param',
      z.object({
        displayNamePrefix: z.string(),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/User/Search/GlobalName/:page/',
    sValidator(
      'param',
      z.object({
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', UserUserSearchPrefixRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
