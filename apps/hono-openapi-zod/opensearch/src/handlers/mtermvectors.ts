import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonFieldSchema,
  CommonIdSchema,
  CoreMtermvectorsOperationSchema,
  Mtermvectors200Response,
} from '../components'

export const mtermvectorsHandler = new Hono()
  .get(
    '/_mtermvectors',
    describeRoute({
      operationId: 'mtermvectors.0',
      description: 'Returns multiple termvectors in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Mtermvectors200Response },
    }),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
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
          docs: z
            .array(CoreMtermvectorsOperationSchema)
            .meta({ description: 'Array of existing or artificial documents.' })
            .exactOptional(),
          ids: z
            .array(CommonIdSchema)
            .meta({
              description:
                "Simplified syntax to specify documents by their ID if they're in the same index.",
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_mtermvectors',
    describeRoute({
      operationId: 'mtermvectors.1',
      description: 'Returns multiple termvectors in one request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': Mtermvectors200Response },
    }),
    validator(
      'query',
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        version_type: z
          .union([
            z
              .literal('external')
              .meta({
                description: 'The version number must be greater than the current version.',
              }),
            z
              .literal('external_gte')
              .meta({
                description:
                  'The version number must be greater than or equal to the current version.',
              }),
            z
              .literal('internal')
              .meta({ description: 'The version number is managed internally by OpenSearch.' }),
          ])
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
          docs: z
            .array(CoreMtermvectorsOperationSchema)
            .meta({ description: 'Array of existing or artificial documents.' })
            .exactOptional(),
          ids: z
            .array(CommonIdSchema)
            .meta({
              description:
                "Simplified syntax to specify documents by their ID if they're in the same index.",
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
