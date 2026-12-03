import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDataStreamNameSchema,
  CommonIndexNameSchema,
  IndicesCreateDataStream200Response,
  IndicesDataStreamsStats200Response,
  IndicesDeleteDataStream200Response,
  IndicesGetDataStream200Response,
} from '../components'

export const dataStreamHandler = new Hono()
  .get(
    '/_data_stream',
    describeRoute({
      operationId: 'indices.get_data_stream.0',
      description: 'Returns data streams.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/data-streams/' },
      responses: { '200': IndicesGetDataStream200Response },
    }),
    validator(
      'query',
      z.object({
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
    '/_data_stream/_stats',
    describeRoute({
      operationId: 'indices.data_streams_stats.0',
      description: 'Provides statistics on operations happening in a data stream.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/data-streams/' },
      responses: { '200': IndicesDataStreamsStats200Response },
    }),
    validator(
      'query',
      z.object({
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
    '/_data_stream/:name',
    describeRoute({
      operationId: 'indices.get_data_stream.1',
      description: 'Returns data streams.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/data-streams/' },
      responses: { '200': IndicesGetDataStream200Response },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          CommonDataStreamNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonDataStreamNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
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
    '/_data_stream/:name',
    describeRoute({
      operationId: 'indices.create_data_stream.0',
      description: 'Creates or updates a data stream.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/data-streams/' },
      responses: { '200': IndicesCreateDataStream200Response },
    }),
    validator('param', z.object({ name: CommonDataStreamNameSchema })),
    validator(
      'query',
      z.object({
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
    validator('json', z.object({}).meta({ description: 'The data stream definition' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_data_stream/:name',
    describeRoute({
      operationId: 'indices.delete_data_stream.0',
      description: 'Deletes a data stream.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/data-streams/' },
      responses: { '200': IndicesDeleteDataStream200Response },
    }),
    validator(
      'param',
      z.object({
        name: z.union([
          CommonDataStreamNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonDataStreamNameSchema),
          ),
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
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
    '/_data_stream/:name/_stats',
    describeRoute({
      operationId: 'indices.data_streams_stats.1',
      description: 'Provides statistics on operations happening in a data stream.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/data-streams/' },
      responses: { '200': IndicesDataStreamsStats200Response },
    }),
    validator(
      'param',
      z.object({
        name: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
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
