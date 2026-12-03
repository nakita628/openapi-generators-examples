import { Elysia } from 'elysia'
import { SystemModel } from './model'

export const system = new Elysia().get('/system', () => { throw new Error('Not implemented') }, {
  response: { 200: SystemModel.getSystemResponse200 },
  detail: {
    tags: ['System'],
    summary: 'Get system information',
    description: 'Get system information about Orthanc',
    operationId: 'getSystem',
  },
})
