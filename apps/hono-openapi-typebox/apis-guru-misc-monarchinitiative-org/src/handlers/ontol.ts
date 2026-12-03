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

export const ontolHandler = new Hono()
  .get(
    '/ontol/identifier/',
    describeRoute({
      operationId: 'get_ontol_identifier_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Fetches a map from CURIEs/IDs to labels',
      tags: ['ontol/identifier'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ label: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ontol/identifier/',
    describeRoute({
      description:
        "Takes 'label' list argument either as a querystring argument or as a key\nin the POST body when content-type is application/json.",
      operationId: 'post_ontol_identifier_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Fetches a map from CURIEs/IDs to labels',
      tags: ['ontol/identifier'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ label: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontol/information_content/:subject_category/:object_category/:subject_taxon',
    describeRoute({
      description:
        '```\nIC = -log2( freq(t) / popSize )\n```\n\nHere the frequency and population is calculated for a particular dataset:\ne.g. all human disease-phenotype associations',
      operationId: 'get_information_content_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Returns information content (IC) for a set of relevant ontology classes',
      tags: ['ontol'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          subject_category: Type.String(),
          object_category: Type.String(),
          subject_taxon: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ evidence: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontol/labeler/',
    describeRoute({
      operationId: 'get_ontol_labeler_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Fetches a map from CURIEs/IDs to labels',
      tags: ['ontol/labeler'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontol/subgraph/:ontology/:node',
    describeRoute({
      operationId: 'get_extract_ontology_subgraph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology',
      tags: ['ontol'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ node: Type.String(), ontology: Type.String() })),
    ),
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
  .post(
    '/ontol/subgraph/:ontology/:node',
    describeRoute({
      operationId: 'post_extract_ontology_subgraph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Extract a subgraph from an ontology',
      tags: ['ontol'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ node: Type.String(), ontology: Type.String() })),
    ),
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
