import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
} from '../components'

const t = initTRPC.create()

export const authorizationsRouter = t.router({
  getAuthorizations: t.procedure
    .input(type({ 'userID?': 'string', 'user?': 'string', 'orgID?': 'string', 'org?': 'string' }))
    .output(AuthorizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizations: t.procedure
    .input(AuthorizationPostRequestSchema)
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthorizationsAuthID: t.procedure
    .input(type({ authID: 'string' }))
    .output(AuthorizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorizationsAuthID: t.procedure.input(type({ authID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthorizationsAuthID: t.procedure
    .input(
      type({
        authID: 'string',
        'description?': type('string').describe('A description of the token.'),
        'status?': type("'active' | 'inactive'").describe(
          'If inactive the token is inactive and requests using the token will be rejected.',
        ),
      }),
    )
    .output(AuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
