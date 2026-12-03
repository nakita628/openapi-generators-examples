import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SNSTopicArnNotFoundFaultSchema,
  SubscriptionEventIdNotFoundFaultSchema,
  SubscriptionCategoryNotFoundFaultSchema,
  SubscriptionSeverityNotFoundFaultSchema,
  SourceNotFoundFaultSchema,
  SubscriptionNotFoundFaultSchema,
  InvalidSubscriptionStateFaultSchema,
  ModifyEventSubscriptionResultSchema,
} from '../components'

export const actionModifyEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=ModifyEventSubscription',
    describeRoute({
      operationId: 'GET_ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SNSInvalidTopicFault',
          content: { 'text/xml': { schema: resolver(SNSInvalidTopicFaultSchema) } },
        },
        '482': {
          description: 'SNSNoAuthorizationFault',
          content: { 'text/xml': { schema: resolver(SNSNoAuthorizationFaultSchema) } },
        },
        '483': {
          description: 'SNSTopicArnNotFoundFault',
          content: { 'text/xml': { schema: resolver(SNSTopicArnNotFoundFaultSchema) } },
        },
        '484': {
          description: 'SubscriptionEventIdNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionEventIdNotFoundFaultSchema) } },
        },
        '485': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionCategoryNotFoundFaultSchema) } },
        },
        '486': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionSeverityNotFoundFaultSchema) } },
        },
        '487': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
        '488': {
          description: 'InvalidSubscriptionStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSubscriptionStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SubscriptionName: z.string().max(2147483647),
        SnsTopicArn: z.string().max(2147483647).exactOptional(),
        SourceType: z.string().max(2147483647).exactOptional(),
        SourceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        EventCategories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Severity: z.string().max(2147483647).exactOptional(),
        Enabled: z.stringbool().exactOptional(),
        Action: z.literal('ModifyEventSubscription'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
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
    '/#Action=ModifyEventSubscription',
    describeRoute({
      operationId: 'POST_ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
        '481': {
          description: 'SNSInvalidTopicFault',
          content: { 'text/xml': { schema: resolver(SNSInvalidTopicFaultSchema) } },
        },
        '482': {
          description: 'SNSNoAuthorizationFault',
          content: { 'text/xml': { schema: resolver(SNSNoAuthorizationFaultSchema) } },
        },
        '483': {
          description: 'SNSTopicArnNotFoundFault',
          content: { 'text/xml': { schema: resolver(SNSTopicArnNotFoundFaultSchema) } },
        },
        '484': {
          description: 'SubscriptionEventIdNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionEventIdNotFoundFaultSchema) } },
        },
        '485': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionCategoryNotFoundFaultSchema) } },
        },
        '486': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionSeverityNotFoundFaultSchema) } },
        },
        '487': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
        '488': {
          description: 'InvalidSubscriptionStateFault',
          content: { 'text/xml': { schema: resolver(InvalidSubscriptionStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyEventSubscription'), Version: z.literal('2012-12-01') }),
    ),
    validator(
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
