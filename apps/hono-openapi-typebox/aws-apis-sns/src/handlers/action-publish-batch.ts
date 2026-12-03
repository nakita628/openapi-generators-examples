import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PublishBatchResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointDisabledExceptionSchema)) },
          },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PlatformApplicationDisabledExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '487': {
          description: 'BatchEntryIdsNotDistinctException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchEntryIdsNotDistinctExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'BatchRequestTooLongException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchRequestTooLongExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'EmptyBatchRequestException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EmptyBatchRequestExceptionSchema)) },
          },
        },
        '490': {
          description: 'InvalidBatchEntryIdException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidBatchEntryIdExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'TooManyEntriesInBatchRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyEntriesInBatchRequestExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'KMSDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSDisabledExceptionSchema)) },
          },
        },
        '493': {
          description: 'KMSInvalidStateException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSInvalidStateExceptionSchema)) },
          },
        },
        '494': {
          description: 'KMSNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSNotFoundExceptionSchema)) },
          },
        },
        '495': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(KMSOptInRequiredSchema)) } },
        },
        '496': {
          description: 'KMSThrottlingException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSThrottlingExceptionSchema)) },
          },
        },
        '497': {
          description: 'KMSAccessDeniedException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSAccessDeniedExceptionSchema)) },
          },
        },
        '498': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
        '499': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          TopicArn: Type.String(),
          PublishBatchRequestEntries: Type.Array(PublishBatchRequestEntrySchema),
          Action: Type.Literal('PublishBatch'),
          Version: Type.Literal('2010-03-31'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(PublishBatchResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'EndpointDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EndpointDisabledExceptionSchema)) },
          },
        },
        '485': {
          description: 'PlatformApplicationDisabledException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PlatformApplicationDisabledExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '487': {
          description: 'BatchEntryIdsNotDistinctException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchEntryIdsNotDistinctExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'BatchRequestTooLongException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchRequestTooLongExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'EmptyBatchRequestException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EmptyBatchRequestExceptionSchema)) },
          },
        },
        '490': {
          description: 'InvalidBatchEntryIdException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidBatchEntryIdExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'TooManyEntriesInBatchRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyEntriesInBatchRequestExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'KMSDisabledException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSDisabledExceptionSchema)) },
          },
        },
        '493': {
          description: 'KMSInvalidStateException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSInvalidStateExceptionSchema)) },
          },
        },
        '494': {
          description: 'KMSNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSNotFoundExceptionSchema)) },
          },
        },
        '495': {
          description: 'KMSOptInRequired',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(KMSOptInRequiredSchema)) } },
        },
        '496': {
          description: 'KMSThrottlingException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSThrottlingExceptionSchema)) },
          },
        },
        '497': {
          description: 'KMSAccessDeniedException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(KMSAccessDeniedExceptionSchema)) },
          },
        },
        '498': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
        '499': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('PublishBatch'), Version: Type.Literal('2010-03-31') }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
