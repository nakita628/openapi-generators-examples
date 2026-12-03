import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EventSourceNameSchema,
  IntegrationAssociationIdSchema,
  RuleActionSchema,
} from '../components'

export const rulesHandler = new Hono()
  .get(
    '/rules/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'query',
      z.object({
        publishStatus: z.enum(['DRAFT', 'PUBLISHED']).exactOptional(),
        eventSourceName: z
          .enum([
            'OnPostCallAnalysisAvailable',
            'OnRealTimeCallAnalysisAvailable',
            'OnPostChatAnalysisAvailable',
            'OnZendeskTicketCreate',
            'OnZendeskTicketStatusUpdate',
            'OnSalesforceCaseCreate',
          ])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[0-9a-zA-Z._-]+/)
          .min(1)
          .max(200)
          .meta({ description: 'A unique name for the rule.' }),
        TriggerEventSource: z
          .object({
            EventSourceName: z
              .intersection(
                EventSourceNameSchema,
                z.any().meta({ description: 'The name of the event source.' }),
              )
              .exactOptional(),
            IntegrationAssociationId: z
              .intersection(
                IntegrationAssociationIdSchema,
                z.any().meta({ description: 'The identifier for the integration association.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
          }),
        Function: z.string().meta({ description: 'The conditions of the rule.' }),
        Actions: z
          .array(RuleActionSchema)
          .meta({ description: 'A list of actions to be run when the rule is triggered.' }),
        PublishStatus: z
          .enum(['DRAFT', 'PUBLISHED'])
          .meta({ description: 'The publish status of the rule.' }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/:InstanceId/:RuleId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RuleId: z.string().min(1).max(256) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/:InstanceId/:RuleId',
    sValidator(
      'param',
      z.object({ RuleId: z.string().min(1).max(256), InstanceId: z.string().min(1).max(100) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .regex(/^[0-9a-zA-Z._-]+/)
          .min(1)
          .max(200)
          .meta({
            description:
              'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
          }),
        Function: z.string().meta({ description: 'The conditions of the rule.' }),
        Actions: z
          .array(RuleActionSchema)
          .meta({ description: 'A list of actions to be run when the rule is triggered.' }),
        PublishStatus: z
          .enum(['DRAFT', 'PUBLISHED'])
          .meta({ description: 'The publish status of the rule.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:InstanceId/:RuleId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), RuleId: z.string().min(1).max(256) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
