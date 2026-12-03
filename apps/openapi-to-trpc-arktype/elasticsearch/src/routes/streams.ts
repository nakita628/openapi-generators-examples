import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  StreamsStatusStreamStatusSchema,
  StreamsTypesStreamTypeSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  postStreamsNameDisable: t.procedure
    .input(
      type({
        name: StreamsTypesStreamTypeSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsNameEnable: t.procedure
    .input(
      type({
        name: StreamsTypesStreamTypeSchema,
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStatus: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(
      type({
        logs: StreamsStatusStreamStatusSchema,
        'logs.otel': StreamsStatusStreamStatusSchema,
        'logs.ecs': StreamsStatusStreamStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
