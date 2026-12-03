import { Elysia } from 'elysia'
import { ErrorSchema, HealthCheckSchema, HealthCheckMeasureSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({
    Error: ErrorSchema,
    HealthCheck: HealthCheckSchema,
    HealthCheckMeasure: HealthCheckMeasureSchema,
  })
  .get('/health', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: HealthModel.GetHealthHeaders,
    response: { 200: 'HealthCheck', 503: 'HealthCheck', default: 'Error' },
    detail: {
      tags: ['Health', 'System information endpoints'],
      summary: 'Retrieve the health of the instance',
      description:
        "Returns the health of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` reduce the response body\nfor callers without operator permissions.\nThose callers don't receive check messages, measure groups, `version`,\nor `commit`.\nThe status code never changes.\n",
      operationId: 'GetHealth',
    },
  })
