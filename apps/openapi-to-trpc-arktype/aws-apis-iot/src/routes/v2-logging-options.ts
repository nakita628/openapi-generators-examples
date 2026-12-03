import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetV2LoggingOptionsResponseSchema } from '../components'

const t = initTRPC.create()

export const v2LoggingOptionsRouter = t.router({
  getV2LoggingOptions: t.procedure.output(GetV2LoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2LoggingOptions: t.procedure
    .input(
      type({
        'roleArn?': type('string').describe(
          'The ARN of the role that allows IoT to write to Cloudwatch logs.',
        ),
        'defaultLogLevel?': type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe(
          'The default logging level.',
        ),
        'disableAllLogs?': type('boolean').describe(
          'If true all logs are disabled. The default is false.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
