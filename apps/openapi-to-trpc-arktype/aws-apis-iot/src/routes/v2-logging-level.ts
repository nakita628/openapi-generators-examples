import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListV2LoggingLevelsResponseSchema,
  LogTargetNameSchema,
  LogTargetTypeSchema,
} from '../components'

const t = initTRPC.create()

export const v2LoggingLevelRouter = t.router({
  getV2LoggingLevel: t.procedure
    .input(
      type({
        'targetType?': "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListV2LoggingLevelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoggingLevel: t.procedure
    .input(
      type({
        logTarget: type({
          'targetType?': type(LogTargetTypeSchema).and(
            type('unknown').describe('The target type.'),
          ),
          'targetName?': type(LogTargetNameSchema).and(
            type('unknown').describe('The target name.'),
          ),
        }).describe('A log target.'),
        logLevel: type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe(
          'The log level.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
