import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const scopesRouter = t.router({
  getScopes: t.procedure
    .output(
      type({
        scopes: type('string[]')
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The list of scopes for which this user has access.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopesRequests: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
      type(
        type({
          'email?': type('string').describe("Teammate's email"),
          'first_name?': type('string').describe("Teammate's first name"),
          'id?': type('number.integer').describe('Request ID'),
          'last_name?': type('string').describe("Teammate's last name"),
          'scope_group_name?': type('string').describe(
            'Name of group of scopes associated to page teammate is requesting access to',
          ),
          'username?': type('string').describe("Teammate's username"),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopesRequestsRequestId: t.procedure.input(type({ request_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchScopesRequestsRequestIdApprove: t.procedure
    .input(type({ request_id: 'string' }))
    .output(
      type({
        'scope_group_name?': type('string').describe(
          'name of feature teammate will be given access to',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
