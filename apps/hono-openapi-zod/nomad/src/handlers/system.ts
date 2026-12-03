import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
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
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
