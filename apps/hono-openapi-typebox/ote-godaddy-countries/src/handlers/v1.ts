import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArrayOfCountrySchema,
  ArrayOfCountrySummarySchema,
  ErrorSchema,
  ErrorLimitSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    describeRoute({
      description: 'Authorization is not required',
      operationId: 'getCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ArrayOfCountrySummarySchema)),
            },
          },
          description: 'Request was successful',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            'marketId is required<br>regionTypeId is not a valid integer<br>regionName is required when regionTypeId is provided<br>regionTypeId is required when regionName is provided',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves summary country information for the provided marketId and filters',
      tags: ['v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marketId: Type.String(),
          regionTypeId: Type.Optional(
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
          regionName: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('key'), Type.Literal('label')], { default: 'key' }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
              default: 'ascending',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/countries/:countryKey',
    describeRoute({
      description: 'Authorization is not required',
      operationId: 'getCountry',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArrayOfCountrySchema)) },
          },
          description: 'Request was successful',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Country not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'marketId is required',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal server error',
        },
      },
      summary: 'Retrieves country and summary state information for provided countryKey',
      tags: ['v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ countryKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marketId: Type.String(),
          sort: Type.Optional(
            Type.Union([Type.Literal('key'), Type.Literal('label')], { default: 'key' }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
              default: 'ascending',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
