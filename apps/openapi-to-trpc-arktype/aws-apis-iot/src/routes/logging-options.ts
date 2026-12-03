import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AwsArnSchema, GetLoggingOptionsResponseSchema, LogLevelSchema } from '../components'

const t = initTRPC.create()

export const loggingOptionsRouter = t.router({
  getLoggingOptions: t.procedure.output(GetLoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLoggingOptions: t.procedure
    .input(
      type({
        loggingOptionsPayload: type({
          'roleArn?': type(AwsArnSchema).and(
            type('unknown').describe('The ARN of the IAM role that grants access.'),
          ),
          'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The log level.')),
        }).describe('Describes the logging options payload.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
