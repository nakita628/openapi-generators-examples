import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  ResourceInUseExceptionSchema,
  TooManyTagsExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  KmsKeyValidationExceptionSchema,
  CreateEntityRecognizerResponseSchema,
  CreateEntityRecognizerRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127CreateEntityRecognizerHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.CreateEntityRecognizer',
  describeRoute({
    operationId: 'CreateEntityRecognizer',
    description:
      'Creates an entity recognizer using submitted files. After your <code>CreateEntityRecognizer</code> request is submitted, you can check job status using the <code>DescribeEntityRecognizer</code> API. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateEntityRecognizerResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TooManyTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UnsupportedLanguageException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedLanguageExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'KmsKeyValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KmsKeyValidationExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('Comprehend_20171127.CreateEntityRecognizer'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateEntityRecognizerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
