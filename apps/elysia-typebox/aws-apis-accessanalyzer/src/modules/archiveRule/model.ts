import { t, type UnwrapSchema } from 'elysia'

export const ArchiveRuleModel = {
  ApplyArchiveRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ApplyArchiveRuleBody: t.Object({
    analyzerArn: t.String({
      pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
      description: 'The Amazon resource name (ARN) of the analyzer.',
    }),
    ruleName: t.String({
      pattern: '[A-Za-z][A-Za-z0-9_.-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the rule to apply.',
    }),
    clientToken: t.Optional(t.String({ description: 'A client token.' })),
  }),
} as const

export type ArchiveRuleModel = {
  [k in keyof typeof ArchiveRuleModel]: UnwrapSchema<(typeof ArchiveRuleModel)[k]>
}
