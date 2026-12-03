import { t, type UnwrapSchema } from 'elysia'
import {
  EventSourceNameSchema,
  IntegrationAssociationIdSchema,
  RuleActionSchema,
} from '../../components/schemas'

export const RulesModel = {
  ListRulesParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  ListRulesQuery: t.Object({
    publishStatus: t.Optional(t.UnionEnum(['DRAFT', 'PUBLISHED'], { default: undefined })),
    eventSourceName: t.Optional(
      t.UnionEnum(
        [
          'OnPostCallAnalysisAvailable',
          'OnRealTimeCallAnalysisAvailable',
          'OnPostChatAnalysisAvailable',
          'OnZendeskTicketCreate',
          'OnZendeskTicketStatusUpdate',
          'OnSalesforceCaseCreate',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRuleParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRuleBody: t.Object({
    Name: t.String({
      pattern: '^[0-9a-zA-Z._-]+',
      minLength: 1,
      maxLength: 200,
      description: 'A unique name for the rule.',
    }),
    TriggerEventSource: t.Object(
      {
        EventSourceName: t.Optional(t.Intersect([EventSourceNameSchema, t.Unknown()])),
        IntegrationAssociationId: t.Optional(
          t.Intersect([IntegrationAssociationIdSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
      },
    ),
    Function: t.String({ description: 'The conditions of the rule.' }),
    Actions: t.Array(RuleActionSchema, {
      description: 'A list of actions to be run when the rule is triggered.',
    }),
    PublishStatus: t.UnionEnum(['DRAFT', 'PUBLISHED'], {
      description: 'The publish status of the rule.',
      default: undefined,
    }),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  DescribeRuleParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RuleId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  DescribeRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRuleParams: t.Object({
    RuleId: t.String({ minLength: 1, maxLength: 256 }),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRuleBody: t.Object({
    Name: t.String({
      pattern: '^[0-9a-zA-Z._-]+',
      minLength: 1,
      maxLength: 200,
      description:
        'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
    }),
    Function: t.String({ description: 'The conditions of the rule.' }),
    Actions: t.Array(RuleActionSchema, {
      description: 'A list of actions to be run when the rule is triggered.',
    }),
    PublishStatus: t.UnionEnum(['DRAFT', 'PUBLISHED'], {
      description: 'The publish status of the rule.',
      default: undefined,
    }),
  }),
  DeleteRuleParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    RuleId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  DeleteRuleHeaders: t.Object({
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
