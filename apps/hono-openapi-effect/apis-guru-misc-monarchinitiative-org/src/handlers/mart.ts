import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxon: Schema.String, object_category: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slim: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxon: Schema.String, object_category: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slim: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxon: Schema.String, object_category: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slim: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(Schema.Struct({ taxon2: Schema.String, taxon1: Schema.String })),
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
      Schema.toStandardSchemaV1(Schema.Struct({ taxon2: Schema.String, taxon1: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
