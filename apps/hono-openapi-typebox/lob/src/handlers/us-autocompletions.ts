import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UsAutocompletionsWritableSchema,
  UsAutocompletionsErrorResponse,
  UsAutocompletionsResponse,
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

export const usAutocompletionsHandler = new Hono().post(
  '/us_autocompletions',
  describeRoute({
    operationId: 'autocompletion',
    summary: 'Autocomplete',
    description:
      "Given an address prefix consisting of a partial primary line, as well as optional input of city, state, and zip code, this functionality returns up to 10 full US address suggestions. Not all of them will turn out to be valid addresses; they'll need to be [verified](#operation/verification_us).",
    tags: ['US Autocompletions'],
    responses: { '200': UsAutocompletionsResponse, default: UsAutocompletionsErrorResponse },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        case: Type.Optional(
          Type.Union([Type.Literal('upper'), Type.Literal('proper')], { default: 'upper' }),
        ),
        valid_addresses: Type.Optional(
          Type.Union([Type.Literal(true), Type.Literal(false)], { default: false }),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UsAutocompletionsWritableSchema)),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        address_prefix: Type.String({
          description: 'Only accepts numbers and street names in an alphanumeric format.\n',
        }),
        city: Type.Optional(
          Type.String({
            description:
              'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          }),
        ),
        state: Type.Optional(
          Type.String({
            description:
              'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          }),
        ),
        zip_code: Type.Optional(
          Type.String({
            description:
              'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
          }),
        ),
        geo_ip_sort: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
