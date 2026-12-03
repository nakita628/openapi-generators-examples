import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RepositorySchema } from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositoriesId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
