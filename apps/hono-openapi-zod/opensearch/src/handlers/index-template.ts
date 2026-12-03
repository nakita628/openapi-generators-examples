import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIndicesSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonVersionNumberSchema,
  IndicesCommonIndexTemplateSchema,
  IndicesCommonIndexTemplateDataStreamConfigurationSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesDeleteIndexTemplate200Response,
  IndicesExistsIndexTemplate200Response,
  IndicesGetIndexTemplate200Response,
  IndicesPutIndexTemplate200Response,
  IndicesSimulateIndexTemplate200Response,
  IndicesSimulateTemplate200Response,
} from '../components'

export const indexTemplateHandler = new Hono()
  .get(
    '/_index_template',
    describeRoute({
      operationId: 'indices.get_index_template.0',
      description: 'Returns an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/' },
      responses: { '200': IndicesGetIndexTemplate200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/_simulate',
    describeRoute({
      operationId: 'indices.simulate_template.0',
      description: 'Simulate resolving the given template name or body.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesSimulateTemplate200Response },
    }),
    validator(
      'query',
      z.object({
        cause: z
          .string()
          .default('false')
          .meta({
            description:
              'User defined reason for dry-run creating the new template for simulation purposes.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', IndicesCommonIndexTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/_simulate_index/:name',
    describeRoute({
      operationId: 'indices.simulate_index_template.0',
      description:
        'Simulate matching the given index name against the index templates in the system.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesSimulateIndexTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          allow_auto_create: z
            .boolean()
            .meta({
              description:
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indexes can be automatically created using that template even if auto-creation of indexes is disabled using `actions.auto_create_index`.\nIf set to `false`, then indexes or data streams matching the template must always be explicitly created, and may never be automatically created.',
            })
            .exactOptional(),
          index_patterns: CommonIndicesSchema.exactOptional(),
          composed_of: z
            .array(CommonNameSchema)
            .meta({
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            })
            .exactOptional(),
          template: IndicesPutIndexTemplateIndexTemplateMappingSchema.exactOptional(),
          data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
          priority: z
            .int()
            .meta({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
            })
            .exactOptional(),
          version: CommonVersionNumberSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
        })
        .meta({
          description:
            'New index template definition, which will be included in the simulation, as if it already exists in the system',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/_simulate/:name',
    describeRoute({
      operationId: 'indices.simulate_template.1',
      description: 'Simulate resolving the given template name or body.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesSimulateTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cause: z
          .string()
          .default('false')
          .meta({
            description:
              'User defined reason for dry-run creating the new template for simulation purposes.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator('json', IndicesCommonIndexTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_index_template/:name',
    describeRoute({
      operationId: 'indices.get_index_template.1',
      description: 'Returns an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/' },
      responses: { '200': IndicesGetIndexTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_index_template/:name',
    describeRoute({
      operationId: 'indices.put_index_template.1',
      description: 'Creates or updates an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/' },
      responses: { '200': IndicesPutIndexTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cause: z
          .string()
          .default('false')
          .meta({ description: 'User defined reason for creating/updating the index template.' })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          index_patterns: CommonIndicesSchema.exactOptional(),
          composed_of: z
            .array(CommonNameSchema)
            .meta({
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            })
            .exactOptional(),
          template: IndicesPutIndexTemplateIndexTemplateMappingSchema.exactOptional(),
          data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
          priority: z
            .int()
            .meta({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
            })
            .exactOptional(),
          version: CommonVersionNumberSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
        })
        .meta({ description: 'The template definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_index_template/:name',
    describeRoute({
      operationId: 'indices.put_index_template.0',
      description: 'Creates or updates an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/' },
      responses: { '200': IndicesPutIndexTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cause: z
          .string()
          .default('false')
          .meta({ description: 'User defined reason for creating/updating the index template.' })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          index_patterns: CommonIndicesSchema.exactOptional(),
          composed_of: z
            .array(CommonNameSchema)
            .meta({
              description:
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
            })
            .exactOptional(),
          template: IndicesPutIndexTemplateIndexTemplateMappingSchema.exactOptional(),
          data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
          priority: z
            .int()
            .meta({
              description:
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
            })
            .exactOptional(),
          version: CommonVersionNumberSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
        })
        .meta({ description: 'The template definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_index_template/:name',
    describeRoute({
      operationId: 'indices.delete_index_template.0',
      description: 'Deletes an index template.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/#delete-a-template',
      },
      responses: { '200': IndicesDeleteIndexTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/_index_template/:name',
    describeRoute({
      operationId: 'indices.exists_index_template.0',
      description: 'Returns information about whether a particular index template exists.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/' },
      responses: { '200': IndicesExistsIndexTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return settings in flat format.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
