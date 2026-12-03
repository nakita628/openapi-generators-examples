import { Elysia } from 'elysia'
import { VmmPingResponseSchema } from '../../components/schemas'
import { VmmPingModel } from './model'

export const vmmPing = new Elysia()
  .model({ VmmPingResponse: VmmPingResponseSchema })
  .get('/vmm.ping', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VmmPingResponse' },
    detail: {
      tags: [],
      summary: 'Ping the VMM to check for API server availability',
      operationId: 'getVmm.ping',
    },
  })
