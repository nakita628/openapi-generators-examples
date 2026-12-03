import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClaimResponseSchema, JSONDurationSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  getOrgOrgIDOidcCustomClaims: t.procedure
    .input(type({ orgID: 'string.uuid' }))
    .output(ClaimResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIDOidcCustomClaims: t.procedure
    .input(type({ orgID: 'string.uuid', claims: 'string' }))
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgOrgIDOidcCustomClaims: t.procedure
    .input(type({ orgID: 'string.uuid', 'audience?': 'string[]', 'ttl?': JSONDurationSchema }))
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(type({ orgID: 'string.uuid', projectID: 'string.uuid' }))
    .output(ClaimResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(type({ orgID: 'string.uuid', projectID: 'string.uuid', claims: 'string' }))
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(
      type({
        orgID: 'string.uuid',
        projectID: 'string.uuid',
        'audience?': 'string[]',
        'ttl?': JSONDurationSchema,
      }),
    )
    .output(ClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
