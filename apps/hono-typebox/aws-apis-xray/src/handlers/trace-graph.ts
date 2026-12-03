import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TraceIdSchema } from '../components'

export const traceGraphHandler = new Hono().post(
  '/TraceGraph',
  tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      TraceIds: Type.Array(TraceIdSchema, {
        description: 'Trace IDs of requests for which to generate a service graph.',
      }),
      NextToken: Type.Optional(Type.String({ description: 'Pagination token.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
