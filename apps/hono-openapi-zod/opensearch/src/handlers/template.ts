import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonNameSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  CommonMappingTypeMappingSchema,
  IndicesCommonAliasSchema,
  IndicesDeleteTemplate200Response,
  IndicesExistsTemplate200Response,
  IndicesGetTemplate200Response,
  IndicesPutTemplate200Response,
} from '../components'

export const templateHandler = new Hono()
  .get(
    '/_template',
    describeRoute({
      operationId: 'indices.get_template.0',
      description: 'Returns an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesGetTemplate200Response },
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
  .get(
    '/_template/:name',
    describeRoute({
      operationId: 'indices.get_template.1',
      description: 'Returns an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesGetTemplate200Response },
    }),
    validator(
      'param',
      z.object({
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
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
    '/_template/:name',
    describeRoute({
      operationId: 'indices.put_template.1',
      description: 'Creates or updates an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/' },
      responses: { '200': IndicesPutTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({ description: 'Aliases for the index.' })
            .exactOptional(),
          index_patterns: CommonStringOrStringArraySchema.meta({
            description:
              'Array of wildcard expressions used to match the names\nof indexes during creation.',
          }).exactOptional(),
          mappings: CommonMappingTypeMappingSchema.exactOptional(),
          order: z
            .int32()
            .meta({
              description:
                "Order in which OpenSearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
            })
            .exactOptional(),
          settings: z
            .any()
            .meta({ description: 'Configuration options for the index.' })
            .exactOptional(),
          version: CommonVersionNumberSchema.exactOptional(),
        })
        .meta({ description: 'The template definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_template/:name',
    describeRoute({
      operationId: 'indices.put_template.0',
      description: 'Creates or updates an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/index-templates/' },
      responses: { '200': IndicesPutTemplate200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
          aliases: z
            .record(z.string(), IndicesCommonAliasSchema)
            .meta({ description: 'Aliases for the index.' })
            .exactOptional(),
          index_patterns: CommonStringOrStringArraySchema.meta({
            description:
              'Array of wildcard expressions used to match the names\nof indexes during creation.',
          }).exactOptional(),
          mappings: CommonMappingTypeMappingSchema.exactOptional(),
          order: z
            .int32()
            .meta({
              description:
                "Order in which OpenSearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
            })
            .exactOptional(),
          settings: z
            .any()
            .meta({ description: 'Configuration options for the index.' })
            .exactOptional(),
          version: CommonVersionNumberSchema.exactOptional(),
        })
        .meta({ description: 'The template definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_template/:name',
    describeRoute({
      operationId: 'indices.delete_template.0',
      description: 'Deletes an index template.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesDeleteTemplate200Response },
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
    '/_template/:name',
    describeRoute({
      operationId: 'indices.exists_template.0',
      description: 'Returns information about whether a particular index template exists.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesExistsTemplate200Response },
    }),
    validator(
      'param',
      z.object({
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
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
