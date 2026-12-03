import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BuildSchema, ErrorSchema, NeoVINSchema } from '../components'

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

export const decodeHandler = new Hono()
  .get(
    '/decode/car/epi/:vin/specs',
    describeRoute({
      description:
        "Get the basic information on specifications for a car identified by a valid VIN from EPI's decoder",
      operationId: 'decodeViaEPI',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildSchema)) } },
          description: 'Basic sepcifications details about the car',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'EPI VIN Decoder',
      tags: ['VIN Decoder API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vin: Type.String({ minLength: 10 }) }))),
    validator('query', toStandardSchemaV1(Type.Object({ api_key: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/neovin/:vin/specs',
    describeRoute({
      description:
        'Get the basic information on specifications for a car identified by a valid VIN from NeoVIN decoder',
      operationId: 'decodeViaNeoVIN',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NeoVINSchema)) } },
          description: 'Basic sepcifications details about the car',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'NeoVIN Decoder',
      tags: ['VIN Decoder API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vin: Type.String({ minLength: 10 }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          include_generic: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          force_decode: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
  .get(
    '/decode/car/:vin/specs',
    describeRoute({
      description:
        'Get the basic information on specifications for a car identified by a valid VIN',
      operationId: 'decode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildSchema)) } },
          description: 'Basic sepcifications details about the car',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'VIN Decoder',
      tags: ['VIN Decoder API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vin: Type.String({ minLength: 17 }) }))),
    validator('query', toStandardSchemaV1(Type.Object({ api_key: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
