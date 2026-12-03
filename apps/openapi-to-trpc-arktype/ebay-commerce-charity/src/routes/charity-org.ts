import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CharityOrgSchema, CharitySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const charityOrgRouter = t.router({
  getCharityOrg: t.procedure
    .input(
      type({
        'limit?': 'string',
        'offset?': 'string',
        'q?': 'string',
        'registration_ids?': 'string',
      }),
    )
    .output(CharitySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityOrgCharityOrgId: t.procedure
    .input(type({ charity_org_id: 'string' }))
    .output(CharityOrgSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
