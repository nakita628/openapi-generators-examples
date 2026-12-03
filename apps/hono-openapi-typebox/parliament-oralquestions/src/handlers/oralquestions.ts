import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseListPublishedWrittenQuestionSchema,
  ApiResponseObjectSchema,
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

export const oralquestionsHandler = new Hono().get(
  '/oralquestions/list',
  describeRoute({
    description: 'A list of oral questions meeting the specified criteria.',
    operationId: 'PublishedOralQuestion_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApiResponseListPublishedWrittenQuestionSchema)),
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(ApiResponseListPublishedWrittenQuestionSchema)),
          },
          'text/json': {
            schema: resolver(toStandardSchemaV1(ApiResponseListPublishedWrittenQuestionSchema)),
          },
          'text/xml': {
            schema: resolver(toStandardSchemaV1(ApiResponseListPublishedWrittenQuestionSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseObjectSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ApiResponseObjectSchema)) },
          'text/json': { schema: resolver(toStandardSchemaV1(ApiResponseObjectSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(ApiResponseObjectSchema)) },
        },
        description: 'BadRequest',
      },
    },
    summary: 'Returns a list of oral questions',
    tags: ['Oral Questions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'parameters.answeringDateStart': Type.Optional(Type.String({ format: 'date-time' })),
        'parameters.answeringDateEnd': Type.Optional(Type.String({ format: 'date-time' })),
        'parameters.questionType': Type.Optional(
          Type.Union([Type.Literal('Substantive'), Type.Literal('Topical')]),
        ),
        'parameters.oralQuestionTimeId': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'parameters.askingMemberIds': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        'parameters.uINs': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        'parameters.answeringBodyIds': Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        'parameters.skip': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'parameters.take': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
