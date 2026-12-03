import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  NotFoundExceptionSchema,
  InvalidSecurityExceptionSchema,
  ValidationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  EndpointDisabledExceptionSchema,
  PlatformApplicationDisabledExceptionSchema,
  KMSDisabledExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KMSNotFoundExceptionSchema,
  KMSOptInRequiredSchema,
  KMSThrottlingExceptionSchema,
  KMSAccessDeniedExceptionSchema,
  PublishBatchResponseSchema,
  PublishBatchRequestEntrySchema,
  BatchEntryIdsNotDistinctExceptionSchema,
  BatchRequestTooLongExceptionSchema,
  EmptyBatchRequestExceptionSchema,
  InvalidBatchEntryIdExceptionSchema,
  TooManyEntriesInBatchRequestExceptionSchema,
} from '../components'

export const actionPublishBatchHandler = new Hono()
  .get(
    '/#Action=PublishBatch',
    describeRoute({
      operationId: 'GET_PublishBatch',
      description:
        '<p>Publishes up to ten messages to the specified topic. This is a batch version of <code>Publish</code>. For FIFO topics, multiple messages within a single batch are published in the order they are sent, and messages are deduplicated within the batch and across batches for 5 minutes.</p> <p>The result of publishing each message is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> <p>The maximum allowed individual message size and the maximum total payload size (the sum of the individual lengths of all of the batched messages) are both 256 KB (262,144 bytes). </p> <p>Some actions take lists of parameters. These lists are specified using the <code>param.n</code> notation. Values of <code>n</code> are integers starting from 1. For example, a parameter list with two elements looks like this: </p> <p>&amp;AttributeName.1=first</p> <p>&amp;AttributeName.2=second</p> <p>If you send a batch message to a topic, Amazon SNS publishes the batch message to each endpoint that is subscribed to the topic. The format of the batch message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the batch message is saved and Amazon SNS immediately delivers the message to subscribers.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PublishBatchResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: { 'text/xml': { schema: resolver(EndpointDisabledExceptionSchema) } },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: { 'text/xml': { schema: resolver(PlatformApplicationDisabledExceptionSchema) } },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '487': {
          description: 'BatchEntryIdsNotDistinctException',
          content: { 'text/xml': { schema: resolver(BatchEntryIdsNotDistinctExceptionSchema) } },
        },
        '488': {
          description: 'BatchRequestTooLongException',
          content: { 'text/xml': { schema: resolver(BatchRequestTooLongExceptionSchema) } },
        },
        '489': {
          description: 'EmptyBatchRequestException',
          content: { 'text/xml': { schema: resolver(EmptyBatchRequestExceptionSchema) } },
        },
        '490': {
          description: 'InvalidBatchEntryIdException',
          content: { 'text/xml': { schema: resolver(InvalidBatchEntryIdExceptionSchema) } },
        },
        '491': {
          description: 'TooManyEntriesInBatchRequestException',
          content: {
            'text/xml': { schema: resolver(TooManyEntriesInBatchRequestExceptionSchema) },
          },
        },
        '492': {
          description: 'KMSDisabledException',
          content: { 'text/xml': { schema: resolver(KMSDisabledExceptionSchema) } },
        },
        '493': {
          description: 'KMSInvalidStateException',
          content: { 'text/xml': { schema: resolver(KMSInvalidStateExceptionSchema) } },
        },
        '494': {
          description: 'KMSNotFoundException',
          content: { 'text/xml': { schema: resolver(KMSNotFoundExceptionSchema) } },
        },
        '495': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(KMSOptInRequiredSchema) } },
        },
        '496': {
          description: 'KMSThrottlingException',
          content: { 'text/xml': { schema: resolver(KMSThrottlingExceptionSchema) } },
        },
        '497': {
          description: 'KMSAccessDeniedException',
          content: { 'text/xml': { schema: resolver(KMSAccessDeniedExceptionSchema) } },
        },
        '498': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
        '499': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TopicArn: z.string(),
        PublishBatchRequestEntries: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PublishBatchRequestEntrySchema),
        ),
        Action: z.literal('PublishBatch'),
        Version: z.literal('2010-03-31'),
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
    '/#Action=PublishBatch',
    describeRoute({
      operationId: 'POST_PublishBatch',
      description:
        '<p>Publishes up to ten messages to the specified topic. This is a batch version of <code>Publish</code>. For FIFO topics, multiple messages within a single batch are published in the order they are sent, and messages are deduplicated within the batch and across batches for 5 minutes.</p> <p>The result of publishing each message is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p> <p>The maximum allowed individual message size and the maximum total payload size (the sum of the individual lengths of all of the batched messages) are both 256 KB (262,144 bytes). </p> <p>Some actions take lists of parameters. These lists are specified using the <code>param.n</code> notation. Values of <code>n</code> are integers starting from 1. For example, a parameter list with two elements looks like this: </p> <p>&amp;AttributeName.1=first</p> <p>&amp;AttributeName.2=second</p> <p>If you send a batch message to a topic, Amazon SNS publishes the batch message to each endpoint that is subscribed to the topic. The format of the batch message depends on the notification protocol for each subscribed endpoint.</p> <p>When a <code>messageId</code> is returned, the batch message is saved and Amazon SNS immediately delivers the message to subscribers.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PublishBatchResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'text/xml': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InternalErrorException',
          content: { 'text/xml': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'text/xml': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: { 'text/xml': { schema: resolver(EndpointDisabledExceptionSchema) } },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: { 'text/xml': { schema: resolver(PlatformApplicationDisabledExceptionSchema) } },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: { 'text/xml': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '487': {
          description: 'BatchEntryIdsNotDistinctException',
          content: { 'text/xml': { schema: resolver(BatchEntryIdsNotDistinctExceptionSchema) } },
        },
        '488': {
          description: 'BatchRequestTooLongException',
          content: { 'text/xml': { schema: resolver(BatchRequestTooLongExceptionSchema) } },
        },
        '489': {
          description: 'EmptyBatchRequestException',
          content: { 'text/xml': { schema: resolver(EmptyBatchRequestExceptionSchema) } },
        },
        '490': {
          description: 'InvalidBatchEntryIdException',
          content: { 'text/xml': { schema: resolver(InvalidBatchEntryIdExceptionSchema) } },
        },
        '491': {
          description: 'TooManyEntriesInBatchRequestException',
          content: {
            'text/xml': { schema: resolver(TooManyEntriesInBatchRequestExceptionSchema) },
          },
        },
        '492': {
          description: 'KMSDisabledException',
          content: { 'text/xml': { schema: resolver(KMSDisabledExceptionSchema) } },
        },
        '493': {
          description: 'KMSInvalidStateException',
          content: { 'text/xml': { schema: resolver(KMSInvalidStateExceptionSchema) } },
        },
        '494': {
          description: 'KMSNotFoundException',
          content: { 'text/xml': { schema: resolver(KMSNotFoundExceptionSchema) } },
        },
        '495': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(KMSOptInRequiredSchema) } },
        },
        '496': {
          description: 'KMSThrottlingException',
          content: { 'text/xml': { schema: resolver(KMSThrottlingExceptionSchema) } },
        },
        '497': {
          description: 'KMSAccessDeniedException',
          content: { 'text/xml': { schema: resolver(KMSAccessDeniedExceptionSchema) } },
        },
        '498': {
          description: 'InvalidSecurityException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityExceptionSchema) } },
        },
        '499': {
          description: 'ValidationException',
          content: { 'text/xml': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('PublishBatch'), Version: z.literal('2010-03-31') }),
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
