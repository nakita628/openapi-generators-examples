import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonNameSchema,
  CommonRoutingSchema,
  CommonQueryDslQueryContainerSchema,
  IndicesUpdateAliasesActionSchema,
  IndicesPutAlias200Response,
  IndicesUpdateAliases200Response,
} from '../components'

export const aliasesHandler = new Hono()
  .post(
    '/_aliases',
    describeRoute({
      operationId: 'indices.update_aliases.0',
      description: 'Updates index aliases.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/index-apis/alias/' },
      responses: { '200': IndicesUpdateAliases200Response },
    }),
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
    validator(
      'json',
      z
        .object({
          actions: z
            .array(IndicesUpdateAliasesActionSchema)
            .meta({ description: 'Actions to perform.' })
            .exactOptional(),
        })
        .meta({ description: 'The definition of `actions` to perform' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_aliases/:name',
    describeRoute({
      operationId: 'indices.put_alias.4',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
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
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_aliases/:name',
    describeRoute({
      operationId: 'indices.put_alias.3',
      description: 'Creates or updates an alias.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/update-alias/',
      },
      responses: { '200': IndicesPutAlias200Response },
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
    validator(
      'json',
      z
        .object({
          alias: z.string().exactOptional(),
          filter: CommonQueryDslQueryContainerSchema.exactOptional(),
          index: z.string().exactOptional(),
          index_routing: CommonRoutingSchema.exactOptional(),
          is_write_index: z
            .boolean()
            .meta({
              description:
                "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
            })
            .exactOptional(),
          routing: CommonRoutingSchema.exactOptional(),
          search_routing: CommonRoutingSchema.exactOptional(),
          is_hidden: z
            .boolean()
            .default(false)
            .meta({ description: 'If `true`, the alias will be hidden`.' })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the alias, such as `routing` or `filter`' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
