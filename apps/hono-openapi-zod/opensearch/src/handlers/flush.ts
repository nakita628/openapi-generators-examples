import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { IndicesFlush200Response } from '../components'

export const flushHandler = new Hono()
  .get(
    '/_flush',
    describeRoute({
      operationId: 'indices.flush.0',
      description: 'Performs the flush operation on one or more indexes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesFlush200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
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
    '/_flush',
    describeRoute({
      operationId: 'indices.flush.1',
      description: 'Performs the flush operation on one or more indexes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IndicesFlush200Response },
    }),
    validator(
      'query',
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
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
