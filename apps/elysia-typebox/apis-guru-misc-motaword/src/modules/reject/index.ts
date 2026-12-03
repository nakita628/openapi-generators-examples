import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { RejectModel } from './model'

export const reject = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/:userId/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: RejectModel.rejectVendorApplicationParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'rejectVendorApplication',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
