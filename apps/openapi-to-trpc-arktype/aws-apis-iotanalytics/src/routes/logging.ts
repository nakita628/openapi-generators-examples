import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeLoggingOptionsResponseSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
  RoleArnSchema,
} from '../components'

const t = initTRPC.create()

export const loggingRouter = t.router({
  getLogging: t.procedure.output(DescribeLoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putLogging: t.procedure
    .input(
      type({
        loggingOptions: type({
          'roleArn?': type(RoleArnSchema).and(
            type('unknown').describe(
              'The ARN of the role that grants permission to IoT Analytics to perform logging.',
            ),
          ),
          'level?': type(LoggingLevelSchema).and(
            type('unknown').describe('The logging level. Currently, only ERROR is supported.'),
          ),
          'enabled?': type(LoggingEnabledSchema).and(
            type('unknown').describe('If true, logging is enabled for IoT Analytics.'),
          ),
        }).describe('Information about logging options.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
