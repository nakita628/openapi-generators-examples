import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesVersionNumberSchema,
  TypesNameSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  ClusterGetComponentTemplate200Response,
  ClusterPutComponentTemplate200Response,
} from '../components'

export const componentTemplateHandler = new Hono()
  .get(
    '/_component_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Get component templates',
      description:
        'Get information about component templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'cluster-get-component-template-1',
      responses: { '200': ClusterGetComponentTemplate200Response },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator(
      'query',
      v.object({
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        settings_filter: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_component_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Create or update a component template',
      description:
        "Component templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nAn index template can be composed of multiple component templates.\nTo use a component template, specify it in an index template’s `composed_of` list.\nComponent templates are only applied to new data streams and indices as part of a matching index template.\n\nSettings and mappings specified directly in the index template or the create index request override any settings or mappings specified in a component template.\n\nComponent templates are only used during index creation.\nFor data streams, this includes data stream creation and the creation of a stream’s backing indices.\nChanges to component templates do not affect existing indices, including a stream’s backing indices.\n\nYou can use C-style `/* *\\/` block comments in component templates.\nYou can include comments anywhere in the request body except before the opening curly bracket.\n\n**Applying component templates**\n\nYou cannot directly apply a component template to a data stream or index.\nTo be applied, a component template must be included in an index template's `composed_of` list.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n",
      operationId: 'cluster-put-component-template',
      responses: { '200': ClusterPutComponentTemplate200Response },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator(
      'query',
      v.object({
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cause: v.optional(v.string(), 'api'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    validator(
      'json',
      v.object({
        template: v.pipe(
          IndicesPutIndexTemplateIndexTemplateMappingSchema,
          v.description(
            'The template to be applied which includes mappings, settings, or aliases configuration.',
          ),
        ),
        version: v.optional(
          v.pipe(
            TypesVersionNumberSchema,
            v.description(
              "Version number used to manage component templates externally.\nThis number isn't automatically generated or incremented by Elasticsearch.\nTo unset a version, replace the template without specifying a version.",
            ),
          ),
        ),
        _meta: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'Optional user metadata about the component template.\nIt may have any contents. This map is not automatically generated by Elasticsearch.\nThis information is stored in the cluster state, so keeping it short is preferable.\nTo unset `_meta`, replace the template without specifying this information.',
            ),
          ),
        ),
        deprecated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_component_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Create or update a component template',
      description:
        "Component templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\nAn index template can be composed of multiple component templates.\nTo use a component template, specify it in an index template’s `composed_of` list.\nComponent templates are only applied to new data streams and indices as part of a matching index template.\n\nSettings and mappings specified directly in the index template or the create index request override any settings or mappings specified in a component template.\n\nComponent templates are only used during index creation.\nFor data streams, this includes data stream creation and the creation of a stream’s backing indices.\nChanges to component templates do not affect existing indices, including a stream’s backing indices.\n\nYou can use C-style `/* *\\/` block comments in component templates.\nYou can include comments anywhere in the request body except before the opening curly bracket.\n\n**Applying component templates**\n\nYou cannot directly apply a component template to a data stream or index.\nTo be applied, a component template must be included in an index template's `composed_of` list.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n",
      operationId: 'cluster-put-component-template-1',
      responses: { '200': ClusterPutComponentTemplate200Response },
    }),
    validator('param', v.object({ name: TypesNameSchema })),
    validator(
      'query',
      v.object({
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cause: v.optional(v.string(), 'api'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    validator(
      'json',
      v.object({
        template: v.pipe(
          IndicesPutIndexTemplateIndexTemplateMappingSchema,
          v.description(
            'The template to be applied which includes mappings, settings, or aliases configuration.',
          ),
        ),
        version: v.optional(
          v.pipe(
            TypesVersionNumberSchema,
            v.description(
              "Version number used to manage component templates externally.\nThis number isn't automatically generated or incremented by Elasticsearch.\nTo unset a version, replace the template without specifying a version.",
            ),
          ),
        ),
        _meta: v.optional(
          v.pipe(
            TypesMetadataSchema,
            v.description(
              'Optional user metadata about the component template.\nIt may have any contents. This map is not automatically generated by Elasticsearch.\nThis information is stored in the cluster state, so keeping it short is preferable.\nTo unset `_meta`, replace the template without specifying this information.',
            ),
          ),
        ),
        deprecated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_component_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Delete component templates',
      description:
        'Component templates are building blocks for constructing index templates that specify index mappings, settings, and aliases.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'cluster-delete-component-template',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/_component_template/:name',
    describeRoute({
      tags: ['indices'],
      summary: 'Check component templates',
      description:
        'Returns information about whether a particular component template exists.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage_index_templates`\n',
      operationId: 'cluster-exists-component-template',
      responses: { '200': { description: '', content: { 'application/json': {} } } },
    }),
    validator(
      'param',
      v.object({
        name: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_component_template',
    describeRoute({
      tags: ['indices'],
      summary: 'Get component templates',
      description:
        'Get information about component templates.\n\n## Required authorization\n\n* Cluster privileges: `manage_index_templates`\n',
      operationId: 'cluster-get-component-template',
      responses: { '200': ClusterGetComponentTemplate200Response },
    }),
    validator(
      'query',
      v.object({
        flat_settings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        settings_filter: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        include_defaults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
