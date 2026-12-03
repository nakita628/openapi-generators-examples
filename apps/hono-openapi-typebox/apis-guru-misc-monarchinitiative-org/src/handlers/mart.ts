import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    describeRoute({
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_case_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of case associations',
      tags: ['mart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxon: Type.String(), object_category: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ slim: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/disease/:object_category/:taxon',
    describeRoute({
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_disease_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of disease associations',
      tags: ['mart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxon: Type.String(), object_category: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ slim: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/gene/:object_category/:taxon',
    describeRoute({
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      operationId: 'get_mart_gene_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of gene associations',
      tags: ['mart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxon: Type.String(), object_category: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ slim: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    describeRoute({
      operationId: 'get_mart_ortholog_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of orthologs',
      tags: ['mart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxon2: Type.String(), taxon1: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    describeRoute({
      operationId: 'get_mart_paralog_associations_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Bulk download of paralogs',
      tags: ['mart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taxon2: Type.String(), taxon1: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
