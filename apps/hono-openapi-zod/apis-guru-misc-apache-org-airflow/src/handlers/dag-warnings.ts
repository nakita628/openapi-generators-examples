import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      dag_id: z.string().exactOptional(),
      warning_type: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
