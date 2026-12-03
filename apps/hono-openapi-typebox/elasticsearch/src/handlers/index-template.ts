import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesVersionNumberSchema,
  TypesNameSchema,
  TypesIndicesSchema,
  TypesNamesSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesTypesDataStreamVisibilitySchema,
  IndicesTypesIndexTemplateSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
  IndicesGetIndexTemplate200Response,
  IndicesPutIndexTemplate200Response,
  IndicesSimulateTemplate200Response,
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
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          local: Type.Optional(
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
          flat_settings: Type.Optional(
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
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          include_defaults: Type.Optional(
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
          include_managed_fields: Type.Optional(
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
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          create: Type.Optional(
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
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          cause: Type.Optional(Type.String({ default: 'api' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          index_patterns: Type.Optional(TypesIndicesSchema),
          composed_of: Type.Optional(
            Type.Array(TypesNameSchema, {
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Type.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
          data_stream: Type.Optional(IndicesTypesDataStreamVisibilitySchema),
          priority: Type.Optional(
            Type.Number({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Type.Optional(TypesVersionNumberSchema),
          _meta: Type.Optional(TypesMetadataSchema),
          allow_auto_create: Type.Optional(
            Type.Boolean({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          ignore_missing_component_templates: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Type.Optional(
            Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          create: Type.Optional(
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
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          cause: Type.Optional(Type.String({ default: 'api' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          index_patterns: Type.Optional(TypesIndicesSchema),
          composed_of: Type.Optional(
            Type.Array(TypesNameSchema, {
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Type.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
          data_stream: Type.Optional(IndicesTypesDataStreamVisibilitySchema),
          priority: Type.Optional(
            Type.Number({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Type.Optional(TypesVersionNumberSchema),
          _meta: Type.Optional(TypesMetadataSchema),
          allow_auto_create: Type.Optional(
            Type.Boolean({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          ignore_missing_component_templates: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Type.Optional(
            Type.Boolean({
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
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNamesSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          local: Type.Optional(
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
          flat_settings: Type.Optional(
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
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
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
      toStandardSchemaV1(
        Type.Object({
          local: Type.Optional(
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
          flat_settings: Type.Optional(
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
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          include_defaults: Type.Optional(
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
          include_managed_fields: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    overlapping: Type.Optional(
                      Type.Array(IndicesSimulateTemplateOverlappingSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          create: Type.Optional(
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
          cause: Type.Optional(Type.String({ default: 'false' })),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          include_defaults: Type.Optional(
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
    validator('json', toStandardSchemaV1(IndicesTypesIndexTemplateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          create: Type.Optional(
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
          cause: Type.Optional(Type.String({ default: 'false' })),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          include_defaults: Type.Optional(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_auto_create: Type.Optional(
            Type.Boolean({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          index_patterns: Type.Optional(TypesIndicesSchema),
          composed_of: Type.Optional(
            Type.Array(TypesNameSchema, {
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Type.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
          data_stream: Type.Optional(IndicesTypesDataStreamVisibilitySchema),
          priority: Type.Optional(
            Type.Number({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Type.Optional(TypesVersionNumberSchema),
          _meta: Type.Optional(TypesMetadataSchema),
          ignore_missing_component_templates: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Type.Optional(
            Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ name: TypesNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          create: Type.Optional(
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
          cause: Type.Optional(Type.String({ default: 'false' })),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          include_defaults: Type.Optional(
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          allow_auto_create: Type.Optional(
            Type.Boolean({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indices can be automatically created using that template even if auto-creation of indices is disabled via `actions.auto_create_index`.\nIf set to `false`, then indices or data streams matching the template must always be explicitly created, and may never be automatically created.',
            }),
          ),
          index_patterns: Type.Optional(TypesIndicesSchema),
          composed_of: Type.Optional(
            Type.Array(TypesNameSchema, {
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            }),
          ),
          template: Type.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
          data_stream: Type.Optional(IndicesTypesDataStreamVisibilitySchema),
          priority: Type.Optional(
            Type.Number({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by Elasticsearch.',
            }),
          ),
          version: Type.Optional(TypesVersionNumberSchema),
          _meta: Type.Optional(TypesMetadataSchema),
          ignore_missing_component_templates: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The configuration option ignore_missing_component_templates can be used when an index template\nreferences a component template that might not exist',
            }),
          ),
          deprecated: Type.Optional(
            Type.Boolean({
              description:
                'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
