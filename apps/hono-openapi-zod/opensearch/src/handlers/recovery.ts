import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { IndicesRecovery200Response } from '../components'

export const recoveryHandler = new Hono().get(
  '/_recovery',
  describeRoute({
    operationId: 'indices.recovery.0',
    description: 'Returns information about ongoing index shard recoveries.',
    externalDocs: { url: 'https://opensearch.org/docs/latest' },
    responses: { '200': IndicesRecovery200Response },
  }),
  validator(
    'query',
    z.object({
      active_only: z.stringbool().default(false).exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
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
