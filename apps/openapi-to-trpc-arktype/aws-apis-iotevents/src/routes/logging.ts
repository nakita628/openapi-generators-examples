import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmazonResourceNameSchema,
  DescribeLoggingOptionsResponseSchema,
  DetectorDebugOptionsSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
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
          'roleArn?': type(AmazonResourceNameSchema).and(
            type('unknown').describe(
              'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
            ),
          ),
          'level?': type(LoggingLevelSchema).and(type('unknown').describe('The logging level.')),
          'enabled?': type(LoggingEnabledSchema).and(
            type('unknown').describe('If TRUE, logging is enabled for AWS IoT Events.'),
          ),
          'detectorDebugOptions?': type(DetectorDebugOptionsSchema).and(
            type('unknown').describe(
              'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
            ),
          ),
        }).describe('The values of the AWS IoT Events logging options.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
