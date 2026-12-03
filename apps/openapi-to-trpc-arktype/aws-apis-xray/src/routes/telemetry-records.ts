import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PutTelemetryRecordsResultSchema, TelemetryRecordSchema } from '../components'

const t = initTRPC.create()

export const TelemetryRecordsRouter = t.router({
  postTelemetryRecords: t.procedure
    .input(
      type({
        TelemetryRecords: type(TelemetryRecordSchema).array().describe('<p/>'),
        'EC2InstanceId?': type('string')
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('<p/>'),
        'Hostname?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('<p/>'),
        'ResourceARN?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('<p/>'),
      }),
    )
    .output(PutTelemetryRecordsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
