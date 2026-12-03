import { Elysia } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia()
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: { 200: StatusModel.getStatusResponse200 },
    detail: {
      tags: ['public'],
      summary: 'Get Overseerr status',
      description: 'Returns the current Overseerr status in a JSON object.',
      operationId: 'getStatus',
    },
  })
  .get('/status/appdata', () => { throw new Error('Not implemented') }, {
    response: { 200: StatusModel.getStatusAppdataResponse200 },
    detail: {
      tags: ['public'],
      summary: 'Get application data volume status',
      description:
        'For Docker installs, returns whether or not the volume mount was configured properly. Always returns true for non-Docker installs.',
      operationId: 'getStatusAppdata',
    },
  })
