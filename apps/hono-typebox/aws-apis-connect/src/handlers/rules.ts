import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  EventSourceNameSchema,
  IntegrationAssociationIdSchema,
  RuleActionSchema,
} from '../components'

export const rulesHandler = new Hono()
  .get(
    '/rules/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        publishStatus: Type.Optional(
          Type.Union([Type.Literal('DRAFT'), Type.Literal('PUBLISHED')]),
        ),
        eventSourceName: Type.Optional(
          Type.Union([
            Type.Literal('OnPostCallAnalysisAvailable'),
            Type.Literal('OnRealTimeCallAnalysisAvailable'),
            Type.Literal('OnPostChatAnalysisAvailable'),
            Type.Literal('OnZendeskTicketCreate'),
            Type.Literal('OnZendeskTicketStatusUpdate'),
            Type.Literal('OnSalesforceCaseCreate'),
          ]),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[0-9a-zA-Z._-]+',
          minLength: 1,
          maxLength: 200,
          description: 'A unique name for the rule.',
        }),
        TriggerEventSource: Type.Object(
          {
            EventSourceName: Type.Optional(
              Type.Intersect([
                EventSourceNameSchema,
                Type.Any({ description: 'The name of the event source.' }),
              ]),
            ),
            IntegrationAssociationId: Type.Optional(
              Type.Intersect([
                IntegrationAssociationIdSchema,
                Type.Any({ description: 'The identifier for the integration association.' }),
              ]),
            ),
          },
          {
            description:
              'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
          },
        ),
        Function: Type.String({ description: 'The conditions of the rule.' }),
        Actions: Type.Array(RuleActionSchema, {
          description: 'A list of actions to be run when the rule is triggered.',
        }),
        PublishStatus: Type.Union([Type.Literal('DRAFT'), Type.Literal('PUBLISHED')], {
          description: 'The publish status of the rule.',
        }),
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/:InstanceId/:RuleId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        RuleId: Type.String({ minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/:InstanceId/:RuleId',
    tbValidator(
      'param',
      Type.Object({
        RuleId: Type.String({ minLength: 1, maxLength: 256 }),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Name: Type.String({
          pattern: '^[0-9a-zA-Z._-]+',
          minLength: 1,
          maxLength: 200,
          description:
            'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
        }),
        Function: Type.String({ description: 'The conditions of the rule.' }),
        Actions: Type.Array(RuleActionSchema, {
          description: 'A list of actions to be run when the rule is triggered.',
        }),
        PublishStatus: Type.Union([Type.Literal('DRAFT'), Type.Literal('PUBLISHED')], {
          description: 'The publish status of the rule.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:InstanceId/:RuleId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        RuleId: Type.String({ minLength: 1, maxLength: 256 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
