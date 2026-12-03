import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonUuidSchema,
  DanglingIndicesDeleteDanglingIndex202Response,
  DanglingIndicesImportDanglingIndex202Response,
  DanglingIndicesListDanglingIndices200Response,
} from '../components'

export const danglingHandler = new Hono()
  .get(
    '/_dangling',
    describeRoute({
      operationId: 'dangling_indices.list_dangling_indices.0',
      description: 'Returns all dangling indexes.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/dangling-index/',
      },
      responses: { '200': DanglingIndicesListDanglingIndices200Response },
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
  .post(
    '/_dangling/:index_uuid',
    describeRoute({
      operationId: 'dangling_indices.import_dangling_index.0',
      description: 'Imports the specified dangling index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/dangling-index/',
      },
      responses: { '202': DanglingIndicesImportDanglingIndex202Response },
    }),
    validator('param', z.object({ index_uuid: CommonUuidSchema })),
    validator(
      'query',
      z.object({
        accept_data_loss: z.stringbool(),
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
  .delete(
    '/_dangling/:index_uuid',
    describeRoute({
      operationId: 'dangling_indices.delete_dangling_index.0',
      description: 'Deletes the specified dangling index.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/index-apis/dangling-index/',
      },
      responses: { '202': DanglingIndicesDeleteDanglingIndex202Response },
    }),
    validator('param', z.object({ index_uuid: CommonUuidSchema })),
    validator(
      'query',
      z.object({
        accept_data_loss: z.stringbool(),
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
