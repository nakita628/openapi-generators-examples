import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { CommonNameSchema, IndicesResolveIndex200Response } from '../components'

export const resolveHandler = new Hono().get(
  '/_resolve/index/:name',
  describeRoute({
    operationId: 'indices.resolve_index.0',
    description: 'Returns information about any matching indexes, aliases, and data streams.',
    externalDocs: { url: 'https://opensearch.org/docs/latest' },
    responses: { '200': IndicesResolveIndex200Response },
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
