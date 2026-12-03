import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DagWarningCollectionSchema,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const dagWarningsHandler = new Hono().get(
  '/dagWarnings',
  describeRoute({
    operationId: 'get_dag_warnings',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DagWarningCollectionSchema) } },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
    },
    summary: 'List dag warnings',
    tags: ['DagWarning'],
  }),
  validator(
    'query',
    type({
      'dag_id?': 'string',
      'warning_type?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
