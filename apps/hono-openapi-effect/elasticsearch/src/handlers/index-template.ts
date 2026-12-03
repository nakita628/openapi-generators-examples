import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesVersionNumberSchema,
  TypesNameSchema,
  TypesIndicesSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesTypesDataStreamVisibilitySchema,
  IndicesTypesIndexTemplateSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
  IndicesGetIndexTemplate200Response,
  IndicesPutIndexTemplate200Response,
  IndicesSimulateTemplate200Response,
} from '../components'

export const indexTemplateHandler = new Hono()
  .get(
    '/_index_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Get index templates',
      description:
        'Get information about one or more index templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-get-index-template-1',
      responses: { '200': IndicesGetIndexTemplate200Response },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          include_defaults: Schema.String.check(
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
          include_managed_fields: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_index_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Create or update an index template',
      description:
        "Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\n\nElasticsearch applies templates to new indices based on an wildcard pattern that matches the index name.\nIndex templates are applied during data stream or index creation.\nFor data streams, these settings and mappings are applied when the stream's backing indices are created.\nSettings and mappings specified in a create index API request override any settings or mappings specified in an index template.\nChanges to index templates do not affect existing indices, including the existing backing indices of a data stream.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Multiple matching templates**\n\nIf multiple index templates match the name of a new index or data stream, the template with the highest priority is used.\n\nMultiple templates with overlapping index patterns at the same priority are not allowed and an error will be thrown when attempting to create a template matching an existing index template at identical priorities.\n\n**Composing aliases, mappings, and settings**\n\nWhen multiple component templates are specified in the `composed_of` field for an index template, they are merged in the order specified, meaning that later component templates override earlier component templates.\nAny mappings, settings, or aliases from the parent index template are merged in next.\nFinally, any configuration on the index request itself is merged.\nMapping definitions are merged recursively, which means that later mapping components can introduce new field mappings and update the mapping configuration.\nIf a field mapping is already contained in an earlier component, its definition will be completely overwritten by the later one.\nThis recursive merging strategy applies not only to field mappings, but also root options like `dynamic_templates` and `meta`.\nIf an earlier component contains a `dynamic_templates` block, then by default new `dynamic_templates` entries are appended onto the end.\nIf an entry already exists with the same key, then it is overwritten by the new definition.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n",
      operationId: 'indices-put-index-template',
      responses: { '200': IndicesPutIndexTemplate200Response },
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
          cause: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('api'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_patterns: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
            }),
          ),
          composed_of: Schema.optionalKey(
            Schema.Array(TypesNameSchema).annotate({
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Schema.optionalKey(
            IndicesPutIndexTemplateIndexTemplateMappingSchema.annotate({
              description:
                'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
            }),
          ),
          data_stream: Schema.optionalKey(
            IndicesTypesDataStreamVisibilitySchema.annotate({
              description:
                'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.\nExternal systems can use these version numbers to simplify template management.\nTo unset a version, replace the template without specifying one.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional user metadata about the index template.\nIt may have any contents.\nIt is not automatically generated or used by Elasticsearch.\nThis user-defined object is stored in the cluster state, so keeping it short is preferable\nTo unset the metadata, replace the template without specifying it.',
            }),
          ),
          allow_auto_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          ignore_missing_component_templates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Create or update an index template',
      description:
        "Index templates define settings, mappings, and aliases that can be applied automatically to new indices.\n\nElasticsearch applies templates to new indices based on an wildcard pattern that matches the index name.\nIndex templates are applied during data stream or index creation.\nFor data streams, these settings and mappings are applied when the stream's backing indices are created.\nSettings and mappings specified in a create index API request override any settings or mappings specified in an index template.\nChanges to index templates do not affect existing indices, including the existing backing indices of a data stream.\n\nYou can use C-style `/* *\\/` block comments in index templates.\nYou can include comments anywhere in the request body, except before the opening curly bracket.\n\n**Multiple matching templates**\n\nIf multiple index templates match the name of a new index or data stream, the template with the highest priority is used.\n\nMultiple templates with overlapping index patterns at the same priority are not allowed and an error will be thrown when attempting to create a template matching an existing index template at identical priorities.\n\n**Composing aliases, mappings, and settings**\n\nWhen multiple component templates are specified in the `composed_of` field for an index template, they are merged in the order specified, meaning that later component templates override earlier component templates.\nAny mappings, settings, or aliases from the parent index template are merged in next.\nFinally, any configuration on the index request itself is merged.\nMapping definitions are merged recursively, which means that later mapping components can introduce new field mappings and update the mapping configuration.\nIf a field mapping is already contained in an earlier component, its definition will be completely overwritten by the later one.\nThis recursive merging strategy applies not only to field mappings, but also root options like `dynamic_templates` and `meta`.\nIf an earlier component contains a `dynamic_templates` block, then by default new `dynamic_templates` entries are appended onto the end.\nIf an entry already exists with the same key, then it is overwritten by the new definition.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n",
      operationId: 'indices-put-index-template-1',
      responses: { '200': IndicesPutIndexTemplate200Response },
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
          cause: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('api'))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_patterns: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
            }),
          ),
          composed_of: Schema.optionalKey(
            Schema.Array(TypesNameSchema).annotate({
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Schema.optionalKey(
            IndicesPutIndexTemplateIndexTemplateMappingSchema.annotate({
              description:
                'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
            }),
          ),
          data_stream: Schema.optionalKey(
            IndicesTypesDataStreamVisibilitySchema.annotate({
              description:
                'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.\nExternal systems can use these version numbers to simplify template management.\nTo unset a version, replace the template without specifying one.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional user metadata about the index template.\nIt may have any contents.\nIt is not automatically generated or used by Elasticsearch.\nThis user-defined object is stored in the cluster state, so keeping it short is preferable\nTo unset the metadata, replace the template without specifying it.',
            }),
          ),
          allow_auto_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          ignore_missing_component_templates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_index_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Delete an index template',
      description:
        'The provided <index-template> may contain multiple template names separated by a comma. If multiple template\nnames are specified then there is no wildcard support and the provided names should match completely with\nexisting templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-delete-index-template',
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
    '/_index_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Check index templates',
      description:
        'Check whether index templates exist.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-exists-index-template',
      responses: { '200': { description: '', content: { 'application/json': {} } } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_index_template',
    describeRoute({
      tags: ['indices'],
      summary: 'Get index templates',
      description:
        'Get information about one or more index templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-get-index-template',
      responses: { '200': IndicesGetIndexTemplate200Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          include_defaults: Schema.String.check(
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
          include_managed_fields: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/_simulate_index/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Simulate an index',
      description:
        'Get the index configuration that would be applied to the specified index from an existing index template.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-simulate-index-template',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    overlapping: Schema.optionalKey(
                      Schema.Array(IndicesSimulateTemplateOverlappingSchema),
                    ),
                    template: IndicesSimulateTemplateTemplateSchema,
                  }),
                ),
              ),
              examples: {
                indicesSimulateIndexTemplateResponseExample1: {
                  description:
                    'A successful response from `POST /_index_template/_simulate_index/my-index-000001`.',
                  value:
                    '{\n  "template" : {\n    "settings" : {\n      "index" : {\n        "number_of_shards" : "2",\n        "number_of_replicas" : "0",\n        "routing" : {\n          "allocation" : {\n            "include" : {\n              "_tier_preference" : "data_content"\n            }\n          }\n        }\n      }\n    },\n    "mappings" : {\n      "properties" : {\n        "@timestamp" : {\n          "type" : "date"\n        }\n      }\n    },\n    "aliases" : { }\n  },\n  "overlapping" : [\n    {\n      "name" : "template_1",\n      "index_patterns" : [\n        "my-index-*"\n      ]\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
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
          cause: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          include_defaults: Schema.String.check(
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
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IndicesTypesIndexTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/_simulate',
    describeRoute({
      tags: ['indices'],
      summary: 'Simulate an index template',
      description:
        'Get the index configuration that would be applied by a particular index template.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-simulate-template',
      responses: { '200': IndicesSimulateTemplate200Response },
    }),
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
          cause: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          include_defaults: Schema.String.check(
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_auto_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          index_patterns: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
            }),
          ),
          composed_of: Schema.optionalKey(
            Schema.Array(TypesNameSchema).annotate({
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Schema.optionalKey(
            IndicesPutIndexTemplateIndexTemplateMappingSchema.annotate({
              description:
                'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
            }),
          ),
          data_stream: Schema.optionalKey(
            IndicesTypesDataStreamVisibilitySchema.annotate({
              description:
                'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional user metadata about the index template.\nMay have any contents.\nThis map is not automatically generated by Elasticsearch.',
            }),
          ),
          ignore_missing_component_templates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/_simulate/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Simulate an index template',
      description:
        'Get the index configuration that would be applied by a particular index template.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'indices-simulate-template-1',
      responses: { '200': IndicesSimulateTemplate200Response },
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
          cause: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          include_defaults: Schema.String.check(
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
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_auto_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          index_patterns: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                'Array of wildcard (`*`) expressions used to match the names of data streams and indices during creation.',
            }),
          ),
          composed_of: Schema.optionalKey(
            Schema.Array(TypesNameSchema).annotate({
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Schema.optionalKey(
            IndicesPutIndexTemplateIndexTemplateMappingSchema.annotate({
              description:
                'Template to be applied.\nIt may optionally include an `aliases`, `mappings`, or `settings` configuration.',
            }),
          ),
          data_stream: Schema.optionalKey(
            IndicesTypesDataStreamVisibilitySchema.annotate({
              description:
                'If this object is included, the template is used to create data streams and their backing indices.\nSupports an empty object.\nData streams require a matching index template with a `data_stream` object.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used to manage index templates externally.\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional user metadata about the index template.\nMay have any contents.\nThis map is not automatically generated by Elasticsearch.',
            }),
          ),
          ignore_missing_component_templates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
