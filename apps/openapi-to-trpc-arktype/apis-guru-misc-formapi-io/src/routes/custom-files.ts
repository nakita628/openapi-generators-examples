import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const customFilesRouter = t.router({
  postCustomFiles: t.procedure
    .input(
      type({
        cache_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        custom_file: type({ id: 'string', url: 'string', '+': 'reject' }),
        'errors?': 'string[]',
        status: "'success' | 'error'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
