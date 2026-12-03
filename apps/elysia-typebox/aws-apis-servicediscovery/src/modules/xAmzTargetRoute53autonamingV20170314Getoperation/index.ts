import { Elysia } from 'elysia'
import {
  CodeSchema,
  GetOperationRequestSchema,
  GetOperationResponseSchema,
  InvalidInputSchema,
  MessageSchema,
  OperationSchema,
  OperationIdSchema,
  OperationNotFoundSchema,
  OperationStatusSchema,
  OperationTargetsMapSchema,
  OperationTypeSchema,
  ResourceIdSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314GetoperationModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Getoperation = new Elysia()
  .model({
    Code: CodeSchema,
    GetOperationRequest: GetOperationRequestSchema,
    GetOperationResponse: GetOperationResponseSchema,
    InvalidInput: InvalidInputSchema,
    Message: MessageSchema,
    Operation: OperationSchema,
    OperationId: OperationIdSchema,
    OperationNotFound: OperationNotFoundSchema,
    OperationStatus: OperationStatusSchema,
    OperationTargetsMap: OperationTargetsMapSchema,
    OperationType: OperationTypeSchema,
    ResourceId: ResourceIdSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53autonamingV20170314GetoperationModel.GetOperationHeaders,
    body: 'GetOperationRequest',
    response: { 200: 'GetOperationResponse', 480: 'InvalidInput', 481: 'OperationNotFound' },
    detail: {
      tags: [],
      description:
        '<p>Gets information about any operation that returns an operation ID in the response, such as a <code>CreateService</code> request.</p> <note> <p>To get a list of operations that match specified criteria, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a>.</p> </note>',
      operationId: 'GetOperation',
    },
  })
