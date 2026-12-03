import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  GetProtectionStatusRequestSchema,
  GetProtectionStatusResponseSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  PolicyIdSchema,
  ProtectionDataSchema,
  ResourceNotFoundExceptionSchema,
  SecurityServiceTypeSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetprotectionstatusModel } from './model'

export const xAmzTargetAwsfms20180101Getprotectionstatus = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    GetProtectionStatusRequest: GetProtectionStatusRequestSchema,
    GetProtectionStatusResponse: GetProtectionStatusResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    PolicyId: PolicyIdSchema,
    ProtectionData: ProtectionDataSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityServiceType: SecurityServiceTypeSchema,
    TimeStamp: TimeStampSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetprotectionstatusModel.GetProtectionStatusHeaders,
    body: 'GetProtectionStatusRequest',
    response: {
      200: 'GetProtectionStatusResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        'If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported.',
      operationId: 'GetProtectionStatus',
    },
  })
