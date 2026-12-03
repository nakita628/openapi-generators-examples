import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
  TargetsOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const targetsRouter = t.router({
  getTargets: t.procedure
    .input(type({ 'scrapePool?': 'string', 'state?': 'string' }))
    .output(TargetsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsMetadata: t.procedure
    .input(
      type({
        'match_target?': 'string',
        'metric?': 'string',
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
    .output(TargetMetadataOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsRelabelSteps: t.procedure
    .input(type({ scrapePool: 'string', labels: 'string' }))
    .output(TargetRelabelStepsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
