import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesVersionNumberSchema,
  TypesNameSchema,
  IndicesTypesIndexSettingsSchema,
  TypesMappingTypeMappingSchema,
  IndicesTypesAliasSchema,
  IndicesGetTemplate200Response,
  IndicesPutTemplate200Response,
} from '../components'

export const templateHandler = new Hono()
  .get(
    '/_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Get legacy index templates',
      description:
        'Get information about one or more index templates.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      externalDocs: {
        description: 'Learn more about templates',
        url: 'https://www.elastic.co/docs/manage-data/data-store/templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-get-template-v1.html',
      },
      operationId: 'indices-get-template-1',
      responses: { '200': IndicesGetTemplate200Response },
      deprecated: true,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          local: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Create or update a legacy index template',
      description:
        'Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\nElasticsearch applies templates to new indices based on an index pattern that matches the index name.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\nComposable templates always take precedence over legacy templates.\nIf no composable template matches a new index, matching legacy templates are applied according to their order.\n\nIndex templates are only applied during index creation.\nChanges to index templates do not affect existing indices.\nSettings and mappings specified in create index API requests override any settings or mappings specified in an index template.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Indices matching multiple templates**\n\nMultiple index templates can potentially match an index, in this case, both the settings and mappings are merged into the final configuration of the index.\nThe order of the merging can be controlled using the order parameter, with lower order being applied first, and higher orders overriding them.\nNOTE: Multiple matching templates with the same order value will result in a non-deterministic merging order.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`,`manage`\n',
      externalDocs: {
        description: 'Learn more about templates',
        url: 'https://www.elastic.co/docs/manage-data/data-store/templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-templates-v1.html',
      },
      operationId: 'indices-put-template',
      responses: { '200': IndicesPutTemplate200Response },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          create: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          order: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cause: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'Aliases for the index.',
            }),
          ),
          index_patterns: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'Array of wildcard expressions used to match the names\nof indices during creation.',
            }),
          ),
          mappings: Schema.optionalKey(
            TypesMappingTypeMappingSchema.annotate({
              description: 'Mapping for fields in the index.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Order in which Elasticsearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
            }),
          ),
          settings: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description: 'Configuration options for the index.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used to manage index templates externally. This number\nis not automatically generated by Elasticsearch.\nTo unset a version, replace the template without specifying one.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Create or update a legacy index template',
      description:
        'Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\nElasticsearch applies templates to new indices based on an index pattern that matches the index name.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\nComposable templates always take precedence over legacy templates.\nIf no composable template matches a new index, matching legacy templates are applied according to their order.\n\nIndex templates are only applied during index creation.\nChanges to index templates do not affect existing indices.\nSettings and mappings specified in create index API requests override any settings or mappings specified in an index template.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Indices matching multiple templates**\n\nMultiple index templates can potentially match an index, in this case, both the settings and mappings are merged into the final configuration of the index.\nThe order of the merging can be controlled using the order parameter, with lower order being applied first, and higher orders overriding them.\nNOTE: Multiple matching templates with the same order value will result in a non-deterministic merging order.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`,`manage`\n',
      externalDocs: {
        description: 'Learn more about templates',
        url: 'https://www.elastic.co/docs/manage-data/data-store/templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-templates-v1.html',
      },
      operationId: 'indices-put-template-1',
      responses: { '200': IndicesPutTemplate200Response },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          create: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          order: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cause: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesAliasSchema).annotate({
              description: 'Aliases for the index.',
            }),
          ),
          index_patterns: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'Array of wildcard expressions used to match the names\nof indices during creation.',
            }),
          ),
          mappings: Schema.optionalKey(
            TypesMappingTypeMappingSchema.annotate({
              description: 'Mapping for fields in the index.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Order in which Elasticsearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
            }),
          ),
          settings: Schema.optionalKey(
            IndicesTypesIndexSettingsSchema.annotate({
              description: 'Configuration options for the index.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used to manage index templates externally. This number\nis not automatically generated by Elasticsearch.\nTo unset a version, replace the template without specifying one.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Delete a legacy index template',
      description:
        'IMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-delete-template',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
      deprecated: true,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Check existence of index templates',
      description:
        'Get information about whether index templates exist.\nIndex templates define settings, mappings, and aliases that can be applied automatically to new indices.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      externalDocs: {
        description: 'Learn more about templates',
        url: 'https://www.elastic.co/docs/manage-data/data-store/templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-template-exists-v1.html',
      },
      operationId: 'indices-exists-template',
      responses: { '200': { description: '', content: { 'application/json': {} } } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          local: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_template',
    describeRoute({
      tags: ['indices'],
      summary: 'Get legacy index templates',
      description:
        'Get information about one or more index templates.\n\nIMPORTANT: This documentation is about legacy index templates, which are deprecated and will be replaced by the composable templates introduced in Elasticsearch 7.8.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      externalDocs: {
        description: 'Learn more about templates',
        url: 'https://www.elastic.co/docs/manage-data/data-store/templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-get-template-v1.html',
      },
      operationId: 'indices-get-template',
      responses: { '200': IndicesGetTemplate200Response },
      deprecated: true,
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flat_settings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          local: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
