import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const ontologyHandler = new Hono()
  .get(
    '/ontology/shared/:subject/:object',
    describeRoute({
      operationId: 'get_ontology_terms_shared_ancestor',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns the ancestor ontology terms shared by two ontology terms',
      tags: ['ontology'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ subject: Type.String(), object: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/subset/:id',
    describeRoute({
      operationId: 'get_ontology_subset',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns meta data of an ontology subset (slim)',
      tags: ['ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id',
    describeRoute({
      operationId: 'get_ontology_term',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns meta data of an ontology term',
      tags: ['ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id/graph',
    describeRoute({
      operationId: 'get_ontology_term_graph',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns graph of an ontology term',
      tags: ['ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          graph_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('topology_graph'),
                Type.Literal('regulates_transitivity_graph'),
                Type.Literal('neighborhood_graph'),
                Type.Literal('neighborhood_limited_graph'),
              ],
              { default: 'topology_graph' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:id/subgraph',
    describeRoute({
      operationId: 'get_ontology_term_subgraph',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology term',
      tags: ['ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cnode: Type.Optional(Type.Array(Type.String())),
          include_ancestors: Type.Optional(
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
          include_descendants: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          relation: Type.Optional(
            Type.Array(Type.String(), { default: ['subClassOf', 'BFO:0000050'] }),
          ),
          include_meta: Type.Optional(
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
    '/ontology/term/:id/subsets',
    describeRoute({
      operationId: 'get_ontology_term_subsets',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns subsets (slims) associated to an ontology term',
      tags: ['ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
