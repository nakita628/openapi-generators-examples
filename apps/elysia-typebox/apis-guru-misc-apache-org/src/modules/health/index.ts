import { Elysia } from 'elysia'
import {
  HealthInfoSchema,
  HealthStatusSchema,
  MetadatabaseStatusSchema,
  SchedulerStatusSchema,
} from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({
    HealthInfo: HealthInfoSchema,
    HealthStatus: HealthStatusSchema,
    MetadatabaseStatus: MetadatabaseStatusSchema,
    SchedulerStatus: SchedulerStatusSchema,
  })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthInfo' },
    detail: {
      tags: ['Monitoring'],
      summary: 'Get instance status',
      description:
        "Get the status of Airflow's metadatabase and scheduler. It includes info about\nmetadatabase and last heartbeat of scheduler.\n",
      operationId: 'get_health',
    },
  })
