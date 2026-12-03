import { Elysia } from 'elysia'
import { OperationSchema } from '../../components/schemas'
import { OperationModel } from './model'

export const operation = new Elysia()
  .model({ Operation: OperationSchema })
  .get('/operation/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OperationModel.getOperationParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['operation'],
      summary: 'Retrieve Operation details',
      operationId: 'get-operation',
    },
  })
