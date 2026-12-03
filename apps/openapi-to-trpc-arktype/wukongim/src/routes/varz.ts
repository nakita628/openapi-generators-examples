import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SystemSettingsResponseSchema, VarzResponseSchema } from '../components'

const t = initTRPC.create()

export const varzRouter = t.router({
  getVarz: t.procedure
    .input(
      type({
        'show?': "'conn'",
        'conn_limit?': 'number.integer',
        'node_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(VarzResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVarzSetting: t.procedure.output(SystemSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
