import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, SpecsAutoCompleteResponseSchema } from '../components'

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

export const specsHandler = new Hono()
  .get(
    '/specs/car/auto-complete',
    describeRoute({
      description:
        'Auto-complete the inputs of your end users, not from active set but from taxonomy (decoder database)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpecsAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs based on taxonomy',
      tags: ['VIN Decoder API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          field: Type.Union([
            Type.Literal('make'),
            Type.Literal('model'),
            Type.Literal('trim'),
            Type.Literal('body_type'),
            Type.Literal('body_subtype'),
            Type.Literal('vehicle_type'),
            Type.Literal('transmission'),
            Type.Literal('drivetrain'),
            Type.Literal('fuel_type'),
            Type.Literal('engine'),
            Type.Literal('engine_size'),
            Type.Literal('engine_block'),
          ]),
          input: Type.String(),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
          ignore_case: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          facet_min_count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
  .get(
    '/specs/car/terms',
    describeRoute({
      description: 'Facets on taxonomy',
      operationId: 'getTaxonomyTerms',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpecsAutoCompleteResponseSchema)),
            },
          },
          description: 'List of unique terms for specified fields',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'API for getting terms from taxonomy',
      tags: ['VIN Decoder API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.Optional(Type.String()),
          field: Type.String(),
          year: Type.Optional(Type.String({ minLength: 4 })),
          make: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          trim: Type.Optional(Type.String()),
          body_type: Type.Optional(Type.String()),
          body_subtype: Type.Optional(Type.String()),
          vehicle_type: Type.Optional(Type.String()),
          transmission: Type.Optional(Type.String()),
          drivetrain: Type.Optional(Type.String()),
          fuel_type: Type.Optional(Type.String()),
          engine: Type.Optional(Type.String()),
          engine_size: Type.Optional(Type.String()),
          engine_block: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
