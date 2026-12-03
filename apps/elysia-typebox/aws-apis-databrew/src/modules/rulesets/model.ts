import { t, type UnwrapSchema } from 'elysia'
import { RuleSchema, TagValueSchema } from '../../components/schemas'

export const RulesetsModel = {
  ListRulesetsQuery: t.Object({
    targetArn: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ minLength: 1, maxLength: 2000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRulesetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRulesetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRulesetBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 255,
      description:
        'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    }),
    Description: t.Optional(
      t.String({ maxLength: 1024, description: 'The description of the ruleset.' }),
    ),
    TargetArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
    }),
    Rules: t.Array(RuleSchema, {
      minItems: 1,
      description:
        'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 200,
        description: 'Metadata tags to apply to the ruleset.',
      }),
    ),
  }),
  DescribeRulesetParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  DescribeRulesetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRulesetParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  UpdateRulesetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRulesetBody: t.Object({
    Description: t.Optional(
      t.String({ maxLength: 1024, description: 'The description of the ruleset.' }),
    ),
    Rules: t.Array(RuleSchema, {
      minItems: 1,
      description:
        'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
    }),
  }),
  DeleteRulesetParams: t.Object({ name: t.String({ minLength: 1, maxLength: 255 }) }),
  DeleteRulesetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type RulesetsModel = {
  [k in keyof typeof RulesetsModel]: UnwrapSchema<(typeof RulesetsModel)[k]>
}
