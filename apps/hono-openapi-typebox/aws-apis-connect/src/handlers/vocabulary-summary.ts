import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  SearchVocabulariesResponseSchema,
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

export const vocabularySummaryHandler = new Hono().post(
  '/vocabulary-summary/:InstanceId',
  describeRoute({
    operationId: 'SearchVocabularies',
    description:
      'Searches for vocabularies within a specific Amazon Connect instance using <code>State</code>, <code>NameStartsWith</code>, and <code>LanguageCode</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SearchVocabulariesResponseSchema)),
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
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) })),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description: 'The maximum number of results to return per page.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 131070,
            description:
              'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          }),
        ),
        State: Type.Optional(
          Type.Union(
            [
              Type.Literal('CREATION_IN_PROGRESS'),
              Type.Literal('ACTIVE'),
              Type.Literal('CREATION_FAILED'),
              Type.Literal('DELETE_IN_PROGRESS'),
            ],
            { description: 'The current state of the custom vocabulary.' },
          ),
        ),
        NameStartsWith: Type.Optional(
          Type.String({
            pattern: '^[0-9a-zA-Z._-]+',
            minLength: 1,
            maxLength: 140,
            description: 'The starting pattern of the name of the vocabulary.',
          }),
        ),
        LanguageCode: Type.Optional(
          Type.Union(
            [
              Type.Literal('ar-AE'),
              Type.Literal('de-CH'),
              Type.Literal('de-DE'),
              Type.Literal('en-AB'),
              Type.Literal('en-AU'),
              Type.Literal('en-GB'),
              Type.Literal('en-IE'),
              Type.Literal('en-IN'),
              Type.Literal('en-US'),
              Type.Literal('en-WL'),
              Type.Literal('es-ES'),
              Type.Literal('es-US'),
              Type.Literal('fr-CA'),
              Type.Literal('fr-FR'),
              Type.Literal('hi-IN'),
              Type.Literal('it-IT'),
              Type.Literal('ja-JP'),
              Type.Literal('ko-KR'),
              Type.Literal('pt-BR'),
              Type.Literal('pt-PT'),
              Type.Literal('zh-CN'),
              Type.Literal('en-NZ'),
              Type.Literal('en-ZA'),
            ],
            {
              description:
                'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
