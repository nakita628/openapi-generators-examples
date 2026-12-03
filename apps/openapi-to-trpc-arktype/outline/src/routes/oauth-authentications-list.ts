import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OAuthAuthenticationSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthAuthenticationsListRouter = t.router({
  postOauthAuthenticationsList: t.procedure
    .input(PaginationSchema)
    .output(
      type({
        'data?': type(OAuthAuthenticationSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
