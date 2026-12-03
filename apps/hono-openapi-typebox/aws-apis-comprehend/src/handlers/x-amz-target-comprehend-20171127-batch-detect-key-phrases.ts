import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  TextSizeLimitExceededExceptionSchema,
  BatchSizeLimitExceededExceptionSchema,
  InternalServerExceptionSchema,
  UnsupportedLanguageExceptionSchema,
  BatchDetectKeyPhrasesResponseSchema,
  BatchDetectKeyPhrasesRequestSchema,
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

export const xAmzTargetComprehend20171127BatchDetectKeyPhrasesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectKeyPhrases',
  describeRoute({
    operationId: 'BatchDetectKeyPhrases',
    description: 'Detects the key noun phrases found in a batch of documents.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BatchDetectKeyPhrasesResponseSchema)),
          },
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
        description: 'UnsupportedLanguageException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedLanguageExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'BatchSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BatchSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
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
        'x-amz-target': Type.Literal('Comprehend_20171127.BatchDetectKeyPhrases'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(BatchDetectKeyPhrasesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
