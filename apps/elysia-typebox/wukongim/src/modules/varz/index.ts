import { Elysia } from 'elysia'
import { SystemSettingsResponseSchema, VarzResponseSchema } from '../../components/schemas'
import { VarzModel } from './model'

export const varz = new Elysia()
  .model({ SystemSettingsResponse: SystemSettingsResponseSchema, VarzResponse: VarzResponseSchema })
  .get('/varz', ({ query }) => { throw new Error('Not implemented') }, {
    query: VarzModel.getVarzQuery,
    response: { 200: 'VarzResponse' },
    detail: {
      tags: ['Monitoring'],
      summary: 'Get System Variables',
      description: 'Get system variables and metrics',
      operationId: 'getVarz',
    },
  })
  .get('/varz/setting', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemSettingsResponse' },
    detail: {
      tags: ['Monitoring'],
      summary: 'Get System Settings',
      description: 'Get system configuration settings',
      operationId: 'getVarzSetting',
    },
  })
