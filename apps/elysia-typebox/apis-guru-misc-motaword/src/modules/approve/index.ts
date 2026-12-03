import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { ApproveModel } from './model'

export const approve = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/:userId/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApproveModel.approveVendorApplicationParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'approveVendorApplication',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
