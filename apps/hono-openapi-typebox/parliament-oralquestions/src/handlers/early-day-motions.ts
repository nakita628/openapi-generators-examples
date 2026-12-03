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

export const earlyDayMotionsHandler = new Hono().get(
  '/EarlyDayMotions/list',
  describeRoute({
    description:
      'Get a list of Early Day Motions which meet the specified criteria. Only supports Published and Withdrawn status.',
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
    summary: 'Returns a list of Early Day Motions',
    tags: ['Early Day Motions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'parameters.edmIds': Type.Optional(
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
        'parameters.uINWithAmendmentSuffix': Type.Optional(Type.String()),
        'parameters.searchTerm': Type.Optional(Type.String()),
        'parameters.currentStatusDateStart': Type.Optional(Type.String({ format: 'date-time' })),
        'parameters.currentStatusDateEnd': Type.Optional(Type.String({ format: 'date-time' })),
        'parameters.isPrayer': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'parameters.memberId': Type.Optional(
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
        'parameters.includeSponsoredByMember': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'parameters.tabledStartDate': Type.Optional(Type.String({ format: 'date-time' })),
        'parameters.tabledEndDate': Type.Optional(Type.String({ format: 'date-time' })),
        'parameters.statuses': Type.Optional(
          Type.Array(Type.Union([Type.Literal('Published'), Type.Literal('Withdrawn')])),
        ),
        'parameters.orderBy': Type.Optional(
          Type.Union([
            Type.Literal('DateTabledAsc'),
            Type.Literal('DateTabledDesc'),
            Type.Literal('TitleAsc'),
            Type.Literal('TitleDesc'),
            Type.Literal('SignatureCountAsc'),
            Type.Literal('SignatureCountDesc'),
          ]),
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
