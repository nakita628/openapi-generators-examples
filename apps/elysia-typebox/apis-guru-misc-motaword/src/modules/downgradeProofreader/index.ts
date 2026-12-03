import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { DowngradeProofreaderModel } from './model'

export const downgradeProofreader = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/downgrade-proofreader', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperationStatus', 304: t.Void(), 400: 'Error' },
    detail: { tags: ['User'], operationId: 'downgradeProofreader' },
  })
  .post('/:userId/downgrade-proofreader', ({ params }) => { throw new Error('Not implemented') }, {
    params: DowngradeProofreaderModel.downgradeUserProofreaderParams,
    response: { 200: 'OperationStatus', 304: t.Void(), 400: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'downgradeUserProofreader',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
