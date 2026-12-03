import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OAuthClientSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsListRouter = t.router({
  postOauthClientsList: t.procedure
    .input(PaginationSchema)
    .output(
      type({
        'data?': type(OAuthClientSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
