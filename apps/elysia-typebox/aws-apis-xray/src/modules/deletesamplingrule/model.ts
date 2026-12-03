import { t, type UnwrapSchema } from 'elysia'

export const DeletesamplingruleModel = {
  DeleteSamplingRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSamplingRuleBody: t.Object({
    RuleName: t.Optional(
      t.String({
        description:
          'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
      }),
    ),
    RuleARN: t.Optional(
      t.String({
        description:
          'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
      }),
    ),
  }),
} as const

export type DeletesamplingruleModel = {
  [k in keyof typeof DeletesamplingruleModel]: UnwrapSchema<(typeof DeletesamplingruleModel)[k]>
}
