import { Elysia } from 'elysia'
import { RegistrationModel } from './model'

export const registration = new Elysia()
  .get('/registration', ({ query }) => { throw new Error('Not implemented') }, {
    query: RegistrationModel.getRegistrationQuery,
    response: { 200: RegistrationModel.getRegistrationResponse200 },
    detail: {
      tags: [],
      description:
        'Returns the method to get the validation code or the link to register after invitation',
      operationId: 'getRegistration',
      security: [{ gma_auth: ['owner'] }],
    },
  })
  .post('/registration', ({ body }) => { throw new Error('Not implemented') }, {
    body: RegistrationModel.postRegistrationBody,
    response: { 201: RegistrationModel.postRegistrationResponse201 },
    detail: {
      tags: [],
      description: 'complete the invitation',
      operationId: 'postRegistration',
      security: [{ gma_auth: ['owner'] }],
    },
  })
