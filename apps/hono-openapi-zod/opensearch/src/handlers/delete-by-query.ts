import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { CommonTaskIdSchema, DeleteByQueryRethrottle200Response } from '../components'

export const deleteByQueryHandler = new Hono().post(
  '/_delete_by_query/:task_id/_rethrottle',
  describeRoute({
    operationId: 'delete_by_query_rethrottle.0',
    description:
      'Changes the number of requests per second for a particular Delete By Query operation.',
    externalDocs: { url: 'https://opensearch.org/docs/latest' },
    responses: { '200': DeleteByQueryRethrottle200Response },
  }),
  validator('param', z.object({ task_id: CommonTaskIdSchema })),
  validator(
    'query',
    z.object({
      requests_per_second: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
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
  (c) => { throw new Error('Not implemented') },
)
