import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssociationResultsSchema } from '../components'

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

export const bioentitysetHandler = new Hono()
  .get(
    '/bioentityset/associations',
    describeRoute({
      operationId: 'get_entity_set_associations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationResultsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns compact associations for a given input set',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject: Type.Optional(Type.Array(Type.String())),
          background: Type.Optional(Type.Array(Type.String())),
          object_category: Type.Optional(Type.String()),
          object_slim: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/descriptor/counts',
    describeRoute({
      operationId: 'get_entity_set_summary',
      responses: { '200': { description: 'Success' } },
      summary: 'Summary statistics for objects associated',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject: Type.Optional(Type.Array(Type.String())),
          background: Type.Optional(Type.Array(Type.String())),
          object_category: Type.Optional(Type.String()),
          object_slim: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/graph',
    describeRoute({
      operationId: 'get_entity_set_graph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'TODO Graph object spanning all entities',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject: Type.Optional(Type.Array(Type.String())),
          background: Type.Optional(Type.Array(Type.String())),
          object_category: Type.Optional(Type.String()),
          object_slim: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/homologs/',
    describeRoute({
      operationId: 'get_entity_set_homologs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationResultsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns homology associations for a given input set of genes',
      tags: ['bioentityset/homologs'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ subject: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/overrepresentation',
    describeRoute({
      operationId: 'get_over_representation',
      responses: { '200': { description: 'Success' } },
      summary: 'Summary statistics for objects associated',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          object_category: Type.Optional(Type.String()),
          subject: Type.Optional(Type.Array(Type.String())),
          background: Type.Optional(Type.Array(Type.String())),
          subject_category: Type.Optional(Type.String({ default: 'gene' })),
          max_p_value: Type.Optional(Type.String({ default: '0.05' })),
          ontology: Type.Optional(Type.String()),
          taxon: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/slimmer/anatomy',
    describeRoute({
      operationId: 'get_entity_set_anatomy_slimmer',
      responses: { '200': { description: 'Success' } },
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      tags: ['bioentityset/slimmer'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject: Type.Array(Type.String()),
          slim: Type.Array(Type.String()),
          exclude_automatic_assertions: Type.Optional(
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
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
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
  .get(
    '/bioentityset/slimmer/function',
    describeRoute({
      operationId: 'get_entity_set_function_slimmer',
      responses: { '200': { description: 'Success' } },
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      tags: ['bioentityset/slimmer'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          relationship_type: Type.Optional(
            Type.Union([Type.Literal('involved_in'), Type.Literal('acts_upstream_of_or_within')], {
              default: 'acts_upstream_of_or_within',
            }),
          ),
          subject: Type.Array(Type.String()),
          slim: Type.Array(Type.String()),
          exclude_automatic_assertions: Type.Optional(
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
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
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
  .get(
    '/bioentityset/slimmer/phenotype',
    describeRoute({
      operationId: 'get_entity_set_phenotype_slimmer',
      responses: { '200': { description: 'Success' } },
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      tags: ['bioentityset/slimmer'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject: Type.Array(Type.String()),
          slim: Type.Array(Type.String()),
          exclude_automatic_assertions: Type.Optional(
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
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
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
