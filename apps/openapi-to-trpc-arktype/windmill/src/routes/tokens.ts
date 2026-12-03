import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ScopeDomainSchema,
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
} from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensListScopes: t.procedure.output(type(ScopeDomainSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokensIntrospect: t.procedure
    .input(type({ 'workspace?': 'string', 'path?': 'string', 'method?': 'string' }))
    .output(TokenIntrospectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensAdminReliance: t.procedure
    .input(type({ 'workspace_ids?': 'string[]', 'scopes?': 'string[]', 'read_only?': 'boolean' }))
    .output(type(TokenAdminRelianceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
