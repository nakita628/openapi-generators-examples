import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetMetricsSummaryResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
} from '../components'

export const metricsHandler = new Hono().get(
  '/metrics',
  describeRoute({
    operationId: 'GetMetricsSummary',
    responses: {
      '200': GetMetricsSummaryResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    tags: ['Metrics'],
  }),
  validator('query', z.object({ format: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
