import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileVersionRetentionSchema, FileVersionRetentionsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionRetentionsRouter = t.router({
  getFileVersionRetentions: t.procedure
    .input(
      type({
        'file_id?': 'string',
        'file_version_id?': 'string',
        'policy_id?': 'string',
        'disposition_action?': "'permanently_delete' | 'remove_retention'",
        'disposition_before?': 'string',
        'disposition_after?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    )
    .output(FileVersionRetentionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionRetentionsFileVersionRetentionId: t.procedure
    .input(type({ file_version_retention_id: 'string' }))
    .output(FileVersionRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
