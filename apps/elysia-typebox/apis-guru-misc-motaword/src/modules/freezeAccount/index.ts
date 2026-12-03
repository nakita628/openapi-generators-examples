import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { FreezeAccountModel } from './model'

export const freezeAccount = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/freeze-account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperationStatus', 304: t.Void(), 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Freeze account',
      description:
        'Freeze your account temporarily, especially to stop receiving project notifications.',
      operationId: 'freezeAccount',
    },
  })
  .post('/:userId/freeze-account', ({ params }) => { throw new Error('Not implemented') }, {
    params: FreezeAccountModel.freezeUserAccountParams,
    response: { 200: 'OperationStatus', 304: t.Void(), 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Freeze requester account for project notifications',
      operationId: 'freezeUserAccount',
    },
  })
