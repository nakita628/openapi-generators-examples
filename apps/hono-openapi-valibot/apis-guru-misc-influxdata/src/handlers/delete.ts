import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeletePredicateRequestSchema, ErrorSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  describeRoute({
    operationId: 'PostDelete',
    responses: {
      '204': { description: 'delete has been accepted' },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Invalid request.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'no token was sent or does not have sufficient permissions.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'the bucket or organization is not found.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'internal server error',
      },
    },
    summary: 'Delete time series data from InfluxDB',
    tags: ['Delete'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        org: v.pipe(v.string(), v.description('Only points from this organization are deleted.')),
        bucket: v.pipe(v.string(), v.description('Only points from this bucket are deleted.')),
        orgID: v.string(),
        bucketID: v.pipe(v.string(), v.description('Only points from this bucket ID are deleted.')),
      }),
    ),
  ),
  validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  validator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
