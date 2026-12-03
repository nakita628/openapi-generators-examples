import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { UserdataModel } from './model'

export const userdata = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/userdata/validate', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserdataModel.validateUserdataQuery,
    response: { 204: t.Void(), 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Userdata'],
      summary: 'Validate user data',
      description: 'Validates user data (Userdata)',
      operationId: 'validateUserdata',
    },
  })
