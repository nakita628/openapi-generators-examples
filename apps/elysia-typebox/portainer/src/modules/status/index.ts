import { Elysia } from 'elysia'
import { SystemStatusSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ SystemStatus: SystemStatusSchema })
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemStatus' },
    detail: {
      tags: ['status'],
      summary: 'Check Portainer status',
      description:
        'Deprecated: use the `/system/status` endpoint instead.\nRetrieve Portainer status\n**Access policy**: public',
      operationId: 'StatusInspect',
    },
  })
