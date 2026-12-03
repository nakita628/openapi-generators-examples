import { Elysia } from 'elysia'
import {
  ErrorSchema,
  HealthCheckListingSchema,
  HealthCheckResultSchema,
  HealthCheckResultEntrySchema,
} from '../../components/schemas'
import { HealthCheckModel } from './model'

export const healthCheck = new Elysia()
  .model({
    Error: ErrorSchema,
    HealthCheckListing: HealthCheckListingSchema,
    HealthCheckResult: HealthCheckResultSchema,
    HealthCheckResultEntry: HealthCheckResultEntrySchema,
  })
  .get('/health-check', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: HealthCheckModel.List_all_HealthCheckHeaders,
    response: {
      200: HealthCheckModel.List_all_HealthCheckResponse200,
      400: HealthCheckModel.List_all_HealthCheckResponse400,
    },
    detail: {
      tags: ['health-check'],
      description: 'Basic health check for uptime and instance health monitoring.',
      operationId: 'List_all_HealthCheck',
    },
  })
