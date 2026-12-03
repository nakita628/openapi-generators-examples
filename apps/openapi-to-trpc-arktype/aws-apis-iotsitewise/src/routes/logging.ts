import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeLoggingOptionsResponseSchema,
  LoggingLevelSchema,
  PutLoggingOptionsResponseSchema,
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
          'level?': type(LoggingLevelSchema).and(
            type('unknown').describe('The IoT SiteWise logging verbosity level.'),
          ),
        }).describe('Contains logging options.'),
      }),
    )
    .output(PutLoggingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
