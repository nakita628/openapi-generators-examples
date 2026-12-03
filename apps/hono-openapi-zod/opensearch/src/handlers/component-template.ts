import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonVersionNumberSchema,
  IndicesCommonIndexStateSchema,
  ClusterDeleteComponentTemplate200Response,
  ClusterExistsComponentTemplate200Response,
  ClusterGetComponentTemplate200Response,
  ClusterPutComponentTemplate200Response,
} from '../components'

export const componentTemplateHandler = new Hono()
  .get(
    '/_component_template',
    describeRoute({
      operationId: 'cluster.get_component_template.0',
      description: 'Returns one or more component templates.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterGetComponentTemplate200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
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
  .get(
    '/_component_template/:name',
    describeRoute({
      operationId: 'cluster.get_component_template.1',
      description: 'Returns one or more component templates.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterGetComponentTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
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
    '/_component_template/:name',
    describeRoute({
      operationId: 'cluster.put_component_template.1',
      description: 'Creates or updates a component template.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/#use-component-templates-to-create-an-index-template',
      },
      responses: { '200': ClusterPutComponentTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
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
    validator(
      'json',
      z
        .object({
          allow_auto_create: z
            .boolean()
            .meta({
              description:
                'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            })
            .exactOptional(),
          template: IndicesCommonIndexStateSchema,
          version: CommonVersionNumberSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
        })
        .meta({ description: 'The template definition.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_component_template/:name',
    describeRoute({
      operationId: 'cluster.put_component_template.0',
      description: 'Creates or updates a component template.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/#use-component-templates-to-create-an-index-template',
      },
      responses: { '200': ClusterPutComponentTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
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
    validator(
      'json',
      z
        .object({
          allow_auto_create: z
            .boolean()
            .meta({
              description:
                'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            })
            .exactOptional(),
          template: IndicesCommonIndexStateSchema,
          version: CommonVersionNumberSchema.exactOptional(),
          _meta: CommonMetadataSchema.exactOptional(),
        })
        .meta({ description: 'The template definition.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_component_template/:name',
    describeRoute({
      operationId: 'cluster.delete_component_template.0',
      description: 'Deletes a component template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterDeleteComponentTemplate200Response },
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
    '/_component_template/:name',
    describeRoute({
      operationId: 'cluster.exists_component_template.0',
      description: 'Returns information about whether a particular component template exist.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ClusterExistsComponentTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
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
