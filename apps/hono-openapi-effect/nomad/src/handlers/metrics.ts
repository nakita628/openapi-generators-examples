import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
