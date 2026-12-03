import { t, type UnwrapSchema } from 'elysia'
import { CriterionSchema, InlineArchiveRuleSchema, StringSchema } from '../../components/schemas'

export const AnalyzerModel = {
  ListAnalyzersQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.UnionEnum(['ACCOUNT', 'ORGANIZATION'], { default: undefined })),
  }),
  ListAnalyzersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAnalyzerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAnalyzerBody: t.Object({
    analyzerName: t.String({
      pattern: '[A-Za-z][A-Za-z0-9_.-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the analyzer to create.',
    }),
    type: t.UnionEnum(['ACCOUNT', 'ORGANIZATION'], {
      description:
        'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
      default: undefined,
    }),
    archiveRules: t.Optional(
      t.Array(InlineArchiveRuleSchema, {
        description:
          'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'The tags to apply to the analyzer.' }),
    ),
    clientToken: t.Optional(t.String({ description: 'A client token.' })),
  }),
  ListArchiveRulesParams: t.Object({
    analyzerName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
  }),
  ListArchiveRulesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListArchiveRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateArchiveRuleParams: t.Object({
    analyzerName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
  }),
  CreateArchiveRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateArchiveRuleBody: t.Object({
    ruleName: t.String({
      pattern: '[A-Za-z][A-Za-z0-9_.-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the rule to create.',
    }),
    filter: t.Record(t.String(), CriterionSchema, { description: 'The criteria for the rule.' }),
    clientToken: t.Optional(t.String({ description: 'A client token.' })),
  }),
  GetAnalyzerParams: t.Object({
    analyzerName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
  }),
  GetAnalyzerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAnalyzerParams: t.Object({
    analyzerName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
  }),
  DeleteAnalyzerQuery: t.Object({ clientToken: t.Optional(t.String()) }),
  DeleteAnalyzerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetArchiveRuleParams: t.Object({
    analyzerName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
    ruleName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
  }),
  GetArchiveRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateArchiveRuleParams: t.Object({
    analyzerName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
    ruleName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
  }),
  UpdateArchiveRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateArchiveRuleBody: t.Object({
    filter: t.Record(t.String(), CriterionSchema, {
      description:
        'A filter to match for the rules to update. Only rules that match the filter are updated.',
    }),
    clientToken: t.Optional(t.String({ description: 'A client token.' })),
  }),
  DeleteArchiveRuleParams: t.Object({
    analyzerName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
    ruleName: t.String({ pattern: '[A-Za-z][A-Za-z0-9_.-]*', minLength: 1, maxLength: 255 }),
  }),
  DeleteArchiveRuleQuery: t.Object({ clientToken: t.Optional(t.String()) }),
  DeleteArchiveRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AnalyzerModel = {
  [k in keyof typeof AnalyzerModel]: UnwrapSchema<(typeof AnalyzerModel)[k]>
}
