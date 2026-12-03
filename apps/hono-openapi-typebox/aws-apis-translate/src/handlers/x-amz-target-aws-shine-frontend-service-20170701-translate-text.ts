import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnsupportedLanguagePairExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TranslateTextResponseSchema,
  TranslateTextRequestSchema,
  TextSizeLimitExceededExceptionSchema,
  DetectedLanguageLowConfidenceExceptionSchema,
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

export const xAmzTargetAwsShineFrontendService20170701TranslateTextHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
  describeRoute({
    operationId: 'TranslateText',
    description:
      'Translates input text from the source language to the target language. For a list of available languages and language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TranslateTextResponseSchema)) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TextSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TextSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'UnsupportedLanguagePairException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedLanguagePairExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DetectedLanguageLowConfidenceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DetectedLanguageLowConfidenceExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('AWSShineFrontendService_20170701.TranslateText'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(TranslateTextRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
