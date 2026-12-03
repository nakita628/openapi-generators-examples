import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { MakeProofreaderModel } from './model'

export const makeProofreader = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/make-proofreader', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperationStatus', 304: t.Void(), 400: 'Error' },
    detail: { tags: ['User'], operationId: 'makeProofreader' },
  })
  .post('/:userId/make-proofreader', ({ params }) => { throw new Error('Not implemented') }, {
    params: MakeProofreaderModel.makeUserProofreaderParams,
    response: { 200: 'OperationStatus', 304: t.Void(), 400: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'makeUserProofreader',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
