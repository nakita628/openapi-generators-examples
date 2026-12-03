import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SshKeyDetailSchema } from '../components'

const t = initTRPC.create()

export const sshRouter = t.router({
  getSsh: t.procedure
    .input(
      type({
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to skip in the resultset.',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      }),
    )
    .output(type(SshKeyDetailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
