import { Elysia, t } from 'elysia'
import {
  HealthControllerCheck200ResponseSchema,
  HealthControllerCheck200ResponseInfoValueSchema,
  HealthControllerCheck503ResponseSchema,
} from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({
    HealthControllerCheck200Response: HealthControllerCheck200ResponseSchema,
    HealthControllerCheck200ResponseInfoValue: HealthControllerCheck200ResponseInfoValueSchema,
    HealthControllerCheck503Response: HealthControllerCheck503ResponseSchema,
  })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Health'], operationId: 'HealthController_live' },
  })
  .get('/health/ready', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthControllerCheck200Response', 503: 'HealthControllerCheck503Response' },
    detail: { tags: ['Health'], operationId: 'HealthController_check', security: [{ bearer: [] }] },
  })
