import { t, type UnwrapSchema } from 'elysia'
import {
  ActionSchema,
  ActionListSchema,
  AwsIotSqlVersionSchema,
  DescriptionSchema,
  IsDisabledSchema,
  SQLSchema,
} from '../../components/schemas'

export const RulesModel = {
  GetTopicRuleParams: t.Object({
    ruleName: t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
  }),
  GetTopicRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTopicRuleParams: t.Object({
    ruleName: t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
  }),
  CreateTopicRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-tagging': t.Optional(t.String()),
  }),
  CreateTopicRuleBody: t.Object({
    topicRulePayload: t.Object(
      {
        sql: t.Optional(t.Intersect([SQLSchema, t.Unknown()])),
        description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
        actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
        ruleDisabled: t.Optional(t.Intersect([IsDisabledSchema, t.Unknown()])),
        awsIotSqlVersion: t.Optional(t.Intersect([AwsIotSqlVersionSchema, t.Unknown()])),
        errorAction: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
      },
      { description: 'Describes a rule.' },
    ),
  }),
  DeleteTopicRuleParams: t.Object({
    ruleName: t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
  }),
  DeleteTopicRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReplaceTopicRuleParams: t.Object({
    ruleName: t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
  }),
  ReplaceTopicRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReplaceTopicRuleBody: t.Object({
    topicRulePayload: t.Object(
      {
        sql: t.Optional(t.Intersect([SQLSchema, t.Unknown()])),
        description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
        actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
        ruleDisabled: t.Optional(t.Intersect([IsDisabledSchema, t.Unknown()])),
        awsIotSqlVersion: t.Optional(t.Intersect([AwsIotSqlVersionSchema, t.Unknown()])),
        errorAction: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
      },
      { description: 'Describes a rule.' },
    ),
  }),
  DisableTopicRuleParams: t.Object({
    ruleName: t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
  }),
  DisableTopicRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableTopicRuleParams: t.Object({
    ruleName: t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 }),
  }),
  EnableTopicRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTopicRulesQuery: t.Object({
    topic: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
    nextToken: t.Optional(t.String()),
    ruleDisabled: t.Optional(t.Boolean()),
  }),
  ListTopicRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type RulesModel = { [k in keyof typeof RulesModel]: UnwrapSchema<(typeof RulesModel)[k]> }
