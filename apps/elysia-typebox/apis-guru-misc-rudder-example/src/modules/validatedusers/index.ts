import { Elysia } from 'elysia'
import { ValidatedUserSchema } from '../../components/schemas'
import { ValidatedusersModel } from './model'

export const validatedusers = new Elysia()
  .model({ ValidatedUser: ValidatedUserSchema })
  .post('/validatedUsers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ValidatedusersModel.saveWorkflowUserBody,
    response: { 200: ValidatedusersModel.saveWorkflowUserResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'Update validated user list',
      description: 'Add and remove user from validated users',
      operationId: 'saveWorkflowUser',
    },
  })
  .delete('/validatedUsers/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: ValidatedusersModel.removeValidatedUserParams,
    response: { 200: ValidatedusersModel.removeValidatedUserResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'Remove an user from validated user list',
      description: 'The user is again subject to workflow validation',
      operationId: 'removeValidatedUser',
    },
  })
