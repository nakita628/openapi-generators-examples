import { Elysia } from 'elysia'
import { ThreadPoolInfoSchema } from '../../components/schemas'
import { UtilityModel } from './model'

export const utility = new Elysia()
  .model({ ThreadPoolInfo: ThreadPoolInfoSchema })
  .get('/utility/v1/health/heartbeat', () => { throw new Error('Not implemented') }, {
    response: { 200: UtilityModel.getUtilityV1HealthHeartbeatResponse200 },
    detail: { tags: ['Health'], operationId: 'getUtilityV1HealthHeartbeat' },
  })
  .get('/utility/v1/health/threadinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ThreadPoolInfo' },
    detail: { tags: ['Health'], operationId: 'getUtilityV1HealthThreadinfo' },
  })
