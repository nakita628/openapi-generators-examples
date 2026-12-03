import { Elysia } from 'elysia'
import {
  ErrorSchema,
  HealthCheckSchema,
  HealthCheckMeasureSchema,
  ReadySchema,
} from '../../components/schemas'
import { ReadyModel } from './model'

export const ready = new Elysia()
  .model({
    Error: ErrorSchema,
    HealthCheck: HealthCheckSchema,
    HealthCheckMeasure: HealthCheckMeasureSchema,
    Ready: ReadySchema,
  })
  .get('/ready', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReadyModel.GetReadyHeaders,
    response: { 200: 'Ready', 503: 'Ready', default: 'Error' },
    detail: {
      tags: ['Ready', 'System information endpoints'],
      summary: 'Get the readiness of an instance at startup',
      description:
        'Returns the readiness of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` can withhold `checks`\nfrom callers without operator permissions.\nThey never change the status code.\n',
      operationId: 'GetReady',
    },
  })
