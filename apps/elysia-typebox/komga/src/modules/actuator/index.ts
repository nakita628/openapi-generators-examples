import { Elysia } from 'elysia'
import { ActuatorModel } from './model'

export const actuator = new Elysia().get('/actuator/info', () => { throw new Error('Not implemented') }, {
  response: { 200: ActuatorModel.getActuatorInfoResponse200 },
  detail: {
    tags: ['Management'],
    summary: 'Get server information',
    description: 'Required role: **ADMIN**',
    operationId: 'getActuatorInfo',
  },
})
