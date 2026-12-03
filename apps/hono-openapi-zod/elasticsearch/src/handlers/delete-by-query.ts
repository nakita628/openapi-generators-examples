import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TypesTaskIdSchema, TasksTypesTaskListResponseBaseSchema } from '../components'

export const deleteByQueryHandler = new Hono().post(
  '/_delete_by_query/:task_id/_rethrottle',
  describeRoute({
    tags: ['document'],
    summary: 'Throttle a delete by query operation',
    description:
      'Change the number of requests per second for a particular delete by query operation.\nRethrottling that speeds up the query takes effect immediately but rethrotting that slows down the query takes effect after completing the current batch to prevent scroll timeouts.\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
    operationId: 'delete-by-query-rethrottle',
    responses: {
      '200': {
        description: '',
        content: { 'application/json': { schema: resolver(TasksTypesTaskListResponseBaseSchema) } },
      },
    },
  }),
  validator('param', z.object({ task_id: TypesTaskIdSchema })),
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
