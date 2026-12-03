import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateRuleResponseSchema,
  DescribeRuleResponseSchema,
  EventSourceNameSchema,
  IntegrationAssociationIdSchema,
  ListRulesResponseSchema,
  RuleActionSchema,
} from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'publishStatus?': "'DRAFT' | 'PUBLISHED'",
        'eventSourceName?':
          "'OnPostCallAnalysisAvailable' | 'OnRealTimeCallAnalysisAvailable' | 'OnPostChatAnalysisAvailable' | 'OnZendeskTicketCreate' | 'OnZendeskTicketStatusUpdate' | 'OnSalesforceCaseCreate'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 200',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .and(/^[0-9a-zA-Z._-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('A unique name for the rule.'),
        TriggerEventSource: type({
          'EventSourceName?': type(EventSourceNameSchema).and(
            type('unknown').describe('The name of the event source.'),
          ),
          'IntegrationAssociationId?': type(IntegrationAssociationIdSchema).and(
            type('unknown').describe('The identifier for the integration association.'),
          ),
        }).describe(
          'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        ),
        Function: type('string').describe('The conditions of the rule.'),
        Actions: type(RuleActionSchema)
          .array()
          .describe('A list of actions to be run when the rule is triggered.'),
        PublishStatus: type("'DRAFT' | 'PUBLISHED'").describe('The publish status of the rule.'),
        'ClientToken?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
      }),
    )
    .output(CreateRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesInstanceIdRuleId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RuleId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(DescribeRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesInstanceIdRuleId: t.procedure
    .input(
      type({
        RuleId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .and(/^[0-9a-zA-Z._-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
          ),
        Function: type('string').describe('The conditions of the rule.'),
        Actions: type(RuleActionSchema)
          .array()
          .describe('A list of actions to be run when the rule is triggered.'),
        PublishStatus: type("'DRAFT' | 'PUBLISHED'").describe('The publish status of the rule.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesInstanceIdRuleId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RuleId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
