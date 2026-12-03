import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ task_id: TypesTaskIdSchema })),
  validator(
    'query',
    type({
      requests_per_second: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
