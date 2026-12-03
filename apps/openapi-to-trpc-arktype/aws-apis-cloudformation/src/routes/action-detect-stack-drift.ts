import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogicalResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetectStackDriftRouter = t.router({
  getActionDetectStackDrift: t.procedure
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'LogicalResourceIds?': type(type(LogicalResourceIdSchema).array()).and(
          type('1 <= unknown[] <= 200'),
        ),
        Action: "'DetectStackDrift'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetectStackDrift: t.procedure
    .input(type({ Action: "'DetectStackDrift'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
