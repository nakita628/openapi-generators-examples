import { Elysia, t } from 'elysia'
import { ValidateEntityModel } from './model'

export const validateEntity = new Elysia().post('/validate-entity', ({ body }) => { throw new Error('Not implemented') }, {
  body: ValidateEntityModel.ValidateEntityBody,
  response: { 200: t.Void(), 400: ValidateEntityModel.ValidateEntityResponse400 },
  detail: {
    tags: ['Entity'],
    description: 'Validate that a passed in entity has no errors in schema.',
    operationId: 'ValidateEntity',
    security: [{}, { JWT: [] }],
  },
})
