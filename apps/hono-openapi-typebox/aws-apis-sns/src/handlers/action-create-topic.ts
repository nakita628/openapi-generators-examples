import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  CreateTopicResponseSchema,
  AttributeValueSchema,
  TagSchema,
  TopicLimitExceededExceptionSchema,
  InvalidSecurityExceptionSchema,
  TagLimitExceededExceptionSchema,
  StaleTagExceptionSchema,
  TagPolicyExceptionSchema,
  ConcurrentAccessExceptionSchema,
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

export const actionCreateTopicHandler = new Hono()
  .get(
    '/#Action=CreateTopic',
    describeRoute({
      operationId: 'GET_CreateTopic',
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateTopicResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'TopicLimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TopicLimitExceededExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
        '485': {
          description: 'TagLimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededExceptionSchema)) },
          },
        },
        '486': {
          description: 'StaleTagException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StaleTagExceptionSchema)) },
          },
        },
        '487': {
          description: 'TagPolicyException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagPolicyExceptionSchema)) },
          },
        },
        '488': {
          description: 'ConcurrentAccessException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ConcurrentAccessExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String(),
          Attributes: Type.Optional(Type.Record(Type.String(), AttributeValueSchema)),
          Tags: Type.Optional(Type.Array(TagSchema)),
          DataProtectionPolicy: Type.Optional(Type.String()),
          Action: Type.Literal('CreateTopic'),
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
    '/#Action=CreateTopic',
    describeRoute({
      operationId: 'POST_CreateTopic',
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateTopicResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'TopicLimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TopicLimitExceededExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
        '485': {
          description: 'TagLimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededExceptionSchema)) },
          },
        },
        '486': {
          description: 'StaleTagException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StaleTagExceptionSchema)) },
          },
        },
        '487': {
          description: 'TagPolicyException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagPolicyExceptionSchema)) },
          },
        },
        '488': {
          description: 'ConcurrentAccessException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ConcurrentAccessExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('CreateTopic'), Version: Type.Literal('2010-03-31') }),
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
