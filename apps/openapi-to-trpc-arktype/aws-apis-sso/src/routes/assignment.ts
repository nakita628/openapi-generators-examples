import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAccountRolesResponseSchema, ListAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const assignmentRouter = t.router({
  getAssignmentRolesXAmzSsoBearerTokenAccountId: t.procedure
    .input(
      type({
        'next_token?': 'string',
        'max_result?': 'number.integer >= 1 & number.integer <= 100',
        account_id: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssignmentAccountsXAmzSsoBearerToken: t.procedure
    .input(
      type({
        'next_token?': 'string',
        'max_result?': 'number.integer >= 1 & number.integer <= 100',
        'maxResults?': 'string',
        'nextToken?': 'string',
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
