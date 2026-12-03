import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooksIntegrationIdToken: t.procedure
    .input(type({ integrationId: 'string', token: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooksIntegrationIdToken: t.procedure
    .input(
      type({
        integrationId: 'string',
        token: 'string',
        text: type('string').describe('The message text to post.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
