import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CompareInputSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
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

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    describeRoute({
      operationId: 'get_sim_compare',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimResultSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Compare a reference profile vs one profiles',
      tags: ['sim'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          is_feature_set: Type.Optional(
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
          metric: Type.Optional(
            Type.Union(
              [
                Type.Literal('phenodigm'),
                Type.Literal('jaccard'),
                Type.Literal('simGIC'),
                Type.Literal('resnik'),
                Type.Literal('symmetric_resnik'),
              ],
              { default: 'phenodigm' },
            ),
          ),
          ref_id: Type.Optional(Type.Array(Type.String(), { default: [] })),
          query_id: Type.Optional(Type.Array(Type.String(), { default: [] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim/compare',
    describeRoute({
      operationId: 'post_sim_compare',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimResultSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Compare a reference profile vs one or more profiles',
      tags: ['sim'],
    }),
    validator('json', toStandardSchemaV1(CompareInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim/score',
    describeRoute({
      operationId: 'get_annotation_score',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SufficiencyOutputSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get annotation score',
      tags: ['sim'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String())),
          absent_id: Type.Optional(Type.Array(Type.String(), { default: [] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim/score',
    describeRoute({
      operationId: 'post_annotation_score',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SufficiencyOutputSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get annotation score',
      tags: ['sim'],
    }),
    validator('json', toStandardSchemaV1(SufficiencyPostInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim/search',
    describeRoute({
      operationId: 'get_sim_search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimResultSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Search for phenotypically similar diseases or model genes',
      tags: ['sim'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          is_feature_set: Type.Optional(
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
          metric: Type.Optional(
            Type.Union(
              [
                Type.Literal('phenodigm'),
                Type.Literal('jaccard'),
                Type.Literal('simGIC'),
                Type.Literal('resnik'),
                Type.Literal('symmetric_resnik'),
              ],
              { default: 'phenodigm' },
            ),
          ),
          id: Type.Optional(Type.Array(Type.String(), { default: [] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          taxon: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
