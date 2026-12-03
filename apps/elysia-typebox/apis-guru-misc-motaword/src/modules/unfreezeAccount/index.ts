import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { UnfreezeAccountModel } from './model'

export const unfreezeAccount = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/unfreeze-account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperationStatus', 304: t.Void(), 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Defreeze your account',
      description: 'Reactive your account to start receiving notifications.',
      operationId: 'unfreezeAccount',
    },
  })
  .post('/:userId/unfreeze-account', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnfreezeAccountModel.unfreezeUserAccountParams,
    response: { 200: 'OperationStatus', 304: t.Void(), 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Unfreeze requester account for project notifications',
      operationId: 'unfreezeUserAccount',
    },
  })
