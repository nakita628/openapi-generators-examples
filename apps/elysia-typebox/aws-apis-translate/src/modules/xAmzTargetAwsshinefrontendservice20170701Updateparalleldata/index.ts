import { Elysia } from 'elysia'
import {
  ClientTokenStringSchema,
  ConcurrentModificationExceptionSchema,
  ConflictExceptionSchema,
  DescriptionSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ParallelDataConfigSchema,
  ParallelDataFormatSchema,
  ParallelDataStatusSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  S3UriSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UpdateParallelDataRequestSchema,
  UpdateParallelDataResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshinefrontendservice20170701UpdateparalleldataModel } from './model'

export const xAmzTargetAwsshinefrontendservice20170701Updateparalleldata = new Elysia()
  .model({
    ClientTokenString: ClientTokenStringSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Description: DescriptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ParallelDataConfig: ParallelDataConfigSchema,
    ParallelDataFormat: ParallelDataFormatSchema,
    ParallelDataStatus: ParallelDataStatusSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Uri: S3UriSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateParallelDataRequest: UpdateParallelDataRequestSchema,
    UpdateParallelDataResponse: UpdateParallelDataResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshinefrontendservice20170701UpdateparalleldataModel.UpdateParallelDataHeaders,
      body: 'UpdateParallelDataRequest',
      response: {
        200: 'UpdateParallelDataResponse',
        480: 'ConcurrentModificationException',
        481: 'InvalidParameterValueException',
        482: 'InvalidRequestException',
        483: 'LimitExceededException',
        484: 'TooManyRequestsException',
        485: 'ConflictException',
        486: 'ResourceNotFoundException',
        487: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Updates a previously created parallel data resource by importing a new input file from Amazon S3.',
        operationId: 'UpdateParallelData',
      },
    },
  )
