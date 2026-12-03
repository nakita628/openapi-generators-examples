import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
} from '../components'

export const updateByQueryHandler = new Hono().post(
  '/_update_by_query/:task_id/_rethrottle',
  describeRoute({
    tags: ['document'],
    summary: 'Throttle an update by query operation',
    description:
      'Change the number of requests per second for a particular update by query operation.\nRethrottling that speeds up the query takes effect immediately but rethrotting that slows down the query takes effect after completing the current batch to prevent scroll timeouts.\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
    operationId: 'update-by-query-rethrottle',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                nodes: z.record(
                  z.string(),
                  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
                ),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('param', z.object({ task_id: TypesIdSchema })),
  validator(
    'query',
    z.object({
      requests_per_second: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
