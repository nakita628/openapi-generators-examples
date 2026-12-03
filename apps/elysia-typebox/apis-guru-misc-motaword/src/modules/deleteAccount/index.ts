import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { DeleteAccountModel } from './model'

export const deleteAccount = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .delete('/delete-account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Delete your account',
      description:
        'Delete your MotaWord account. Be careful; once deleted, you will not have access to MotaWord via API or your dashboards.',
      operationId: 'deleteAccount',
    },
  })
  .delete('/:userId/delete-account', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeleteAccountModel.deleteUserAccountParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Delete requester account',
      operationId: 'deleteUserAccount',
    },
  })
