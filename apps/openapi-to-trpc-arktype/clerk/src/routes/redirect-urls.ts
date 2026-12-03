import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, RedirectURLSchema } from '../components'

const t = initTRPC.create()

export const redirectUrlsRouter = t.router({
  getRedirectUrls: t.procedure
    .input(
      type({
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(RedirectURLSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRedirectUrls: t.procedure
    .input(
      type({
        url: type('string').describe(
          'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
        ),
      }),
    )
    .output(RedirectURLSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRedirectUrlsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RedirectURLSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRedirectUrlsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
