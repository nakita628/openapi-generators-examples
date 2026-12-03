import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  AuthorizationErrorExceptionSchema,
  TagLimitExceededExceptionSchema,
  StaleTagExceptionSchema,
  TagPolicyExceptionSchema,
  ConcurrentAccessExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  TagKeySchema,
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

export const actionUntagResourceHandler = new Hono()
  .get(
    '/#Action=UntagResource',
    describeRoute({
      operationId: 'GET_UntagResource',
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UntagResourceResponseSchema)) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TagLimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededExceptionSchema)) },
          },
        },
        '482': {
          description: 'StaleTagException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StaleTagExceptionSchema)) },
          },
        },
        '483': {
          description: 'TagPolicyException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagPolicyExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '485': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '486': {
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
          ResourceArn: Type.String({ minLength: 1, maxLength: 1011 }),
          TagKeys: Type.Array(TagKeySchema),
          Action: Type.Literal('UntagResource'),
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
    '/#Action=UntagResource',
    describeRoute({
      operationId: 'POST_UntagResource',
      description:
        'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UntagResourceResponseSchema)) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TagLimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededExceptionSchema)) },
          },
        },
        '482': {
          description: 'StaleTagException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(StaleTagExceptionSchema)) },
          },
        },
        '483': {
          description: 'TagPolicyException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagPolicyExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '485': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '486': {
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
        Type.Object({ Action: Type.Literal('UntagResource'), Version: Type.Literal('2010-03-31') }),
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
