import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListActiveViolationsResponseSchema } from '../components'

const t = initTRPC.create()

export const activeViolationsRouter = t.router({
  getActiveViolations: t.procedure
    .input(
      type({
        'thingName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'securityProfileName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'behaviorCriteriaType?': "'STATIC' | 'STATISTICAL' | 'MACHINE_LEARNING'",
        'listSuppressedAlerts?': 'boolean',
        'verificationState?': "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListActiveViolationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
