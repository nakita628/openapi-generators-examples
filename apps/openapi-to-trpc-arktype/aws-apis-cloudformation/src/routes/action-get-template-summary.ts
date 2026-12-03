import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TreatUnrecognizedResourceTypesAsWarningsSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTemplateSummaryRouter = t.router({
  getActionGetTemplateSummary: t.procedure
    .input(
      type({
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'StackSetName?': type('string').and(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        'TemplateSummaryConfig?': type({
          'TreatUnrecognizedResourceTypesAsWarnings?': type(
            TreatUnrecognizedResourceTypesAsWarningsSchema,
          ).and(
            type('unknown').describe(
              'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
            ),
          ),
        }).describe('Options for the <code>GetTemplateSummary</code> API action.'),
        Action: "'GetTemplateSummary'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTemplateSummary: t.procedure
    .input(type({ Action: "'GetTemplateSummary'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
