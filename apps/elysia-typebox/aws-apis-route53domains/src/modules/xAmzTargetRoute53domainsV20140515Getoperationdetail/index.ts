import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  ErrorMessageSchema,
  GetOperationDetailRequestSchema,
  GetOperationDetailResponseSchema,
  InvalidInputSchema,
  OperationIdSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  StatusFlagSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515GetoperationdetailModel } from './model'

export const xAmzTargetRoute53domainsV20140515Getoperationdetail = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    ErrorMessage: ErrorMessageSchema,
    GetOperationDetailRequest: GetOperationDetailRequestSchema,
    GetOperationDetailResponse: GetOperationDetailResponseSchema,
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    StatusFlag: StatusFlagSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53domainsV20140515GetoperationdetailModel.GetOperationDetailHeaders,
    body: 'GetOperationDetailRequest',
    response: { 200: 'GetOperationDetailResponse', 480: 'InvalidInput' },
    detail: {
      tags: [],
      description:
        'This operation returns the current status of an operation that is not completed.',
      operationId: 'GetOperationDetail',
    },
  })
