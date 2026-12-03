import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DisableMacieResponseSchema,
  EnableMacieResponseSchema,
  GetMacieSessionResponseSchema,
  UpdateMacieSessionResponseSchema,
  UpdateMemberSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const macieRouter = t.router({
  getMacie: t.procedure.output(GetMacieSessionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMacie: t.procedure
    .input(
      type({
        'clientToken?': type('string').describe(
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
        ),
        'findingPublishingFrequency?': type(
          "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
        ).describe(
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
        ),
        'status?': type("'PAUSED' | 'ENABLED'").describe(
          'The status of an Amazon Macie account. Valid values are:',
        ),
      }),
    )
    .output(EnableMacieResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMacie: t.procedure.output(DisableMacieResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMacie: t.procedure
    .input(
      type({
        'findingPublishingFrequency?': type(
          "'FIFTEEN_MINUTES' | 'ONE_HOUR' | 'SIX_HOURS'",
        ).describe(
          'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
        ),
        'status?': type("'PAUSED' | 'ENABLED'").describe(
          'The status of an Amazon Macie account. Valid values are:',
        ),
      }),
    )
    .output(UpdateMacieSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMacieMembersId: t.procedure
    .input(
      type({
        id: 'string',
        status: type("'PAUSED' | 'ENABLED'").describe(
          'The status of an Amazon Macie account. Valid values are:',
        ),
      }),
    )
    .output(UpdateMemberSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
