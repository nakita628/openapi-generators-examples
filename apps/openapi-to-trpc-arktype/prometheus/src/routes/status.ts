import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  StatusBuildInfoOutputBodySchema,
  StatusConfigOutputBodySchema,
  StatusFlagsOutputBodySchema,
  StatusRuntimeInfoOutputBodySchema,
  StatusSelfMetricsOutputBodySchema,
  StatusTSDBBlocksOutputBodySchema,
  StatusTSDBOutputBodySchema,
  StatusWALReplayOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatusConfig: t.procedure.output(StatusConfigOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusRuntimeinfo: t.procedure.output(StatusRuntimeInfoOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusBuildinfo: t.procedure.output(StatusBuildInfoOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusFlags: t.procedure.output(StatusFlagsOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusTsdb: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(StatusTSDBOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusTsdbBlocks: t.procedure.output(StatusTSDBBlocksOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusWalreplay: t.procedure.output(StatusWALReplayOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusSelfMetrics: t.procedure
    .input(type({ 'metric_name_pattern?': 'string' }))
    .output(StatusSelfMetricsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
