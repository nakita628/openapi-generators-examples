import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PutSystemGCResponseResponse,
  PutSystemReconcileSummariesResponseResponse,
} from '../components'

export const systemHandler = new Hono()
  .put(
    '/system/gc',
    describeRoute({
      operationId: 'PutSystemGC',
      responses: {
        '200': PutSystemGCResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['System'],
    }),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system/reconcile/summaries',
    describeRoute({
      operationId: 'PutSystemReconcileSummaries',
      responses: {
        '200': PutSystemReconcileSummariesResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['System'],
    }),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
