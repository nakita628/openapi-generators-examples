import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        flat_settings: v.optional(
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
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
      v.object({
        cause: v.pipe(
          v.optional(v.string(), 'false'),
          v.description(
            'User defined reason for dry-run creating the new template for simulation purposes.',
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
    validator('param', v.object({ name: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            allow_auto_create: v.pipe(
              v.boolean(),
              v.description(
                'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indexes can be automatically created using that template even if auto-creation of indexes is disabled using `actions.auto_create_index`.\nIf set to `false`, then indexes or data streams matching the template must always be explicitly created, and may never be automatically created.',
              ),
            ),
            index_patterns: CommonIndicesSchema,
            composed_of: v.pipe(
              v.array(CommonNameSchema),
              v.description(
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
              ),
            ),
            template: IndicesPutIndexTemplateIndexTemplateMappingSchema,
            data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema,
            priority: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
              ),
            ),
            version: CommonVersionNumberSchema,
            _meta: CommonMetadataSchema,
          }),
        ),
        v.description(
          'New index template definition, which will be included in the simulation, as if it already exists in the system',
        ),
      ),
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
    validator('param', v.object({ name: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cause: v.pipe(
          v.optional(v.string(), 'false'),
          v.description(
            'User defined reason for dry-run creating the new template for simulation purposes.',
          ),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
    validator('param', v.object({ name: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        flat_settings: v.optional(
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
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
    validator('param', v.object({ name: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cause: v.pipe(
          v.optional(v.string(), 'false'),
          v.description('User defined reason for creating/updating the index template.'),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            index_patterns: CommonIndicesSchema,
            composed_of: v.pipe(
              v.array(CommonNameSchema),
              v.description(
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
              ),
            ),
            template: IndicesPutIndexTemplateIndexTemplateMappingSchema,
            data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema,
            priority: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
              ),
            ),
            version: CommonVersionNumberSchema,
            _meta: CommonMetadataSchema,
          }),
        ),
        v.description('The template definition'),
      ),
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
    validator('param', v.object({ name: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cause: v.pipe(
          v.optional(v.string(), 'false'),
          v.description('User defined reason for creating/updating the index template.'),
        ),
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            index_patterns: CommonIndicesSchema,
            composed_of: v.pipe(
              v.array(CommonNameSchema),
              v.description(
                'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
              ),
            ),
            template: IndicesPutIndexTemplateIndexTemplateMappingSchema,
            data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema,
            priority: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
              ),
            ),
            version: CommonVersionNumberSchema,
            _meta: CommonMetadataSchema,
          }),
        ),
        v.description('The template definition'),
      ),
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
    validator('param', v.object({ name: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
    validator('param', v.object({ name: CommonNameSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        flat_settings: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Return settings in flat format.'),
        ),
        local: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Return local information, do not retrieve the state from cluster-manager node.',
          ),
        ),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
