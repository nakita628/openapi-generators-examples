import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  CommonNameLength127Schema,
  CreateHoursOfOperationResponseSchema,
  DescribeHoursOfOperationResponseSchema,
  DuplicateResourceExceptionSchema,
  Hours24FormatSchema,
  HoursOfOperationSchema,
  HoursOfOperationConfigSchema,
  HoursOfOperationConfigListSchema,
  HoursOfOperationDaysSchema,
  HoursOfOperationDescriptionSchema,
  HoursOfOperationIdSchema,
  HoursOfOperationTimeSliceSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  MinutesLimit60Schema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimeZoneSchema,
} from '../../components/schemas'
import { HoursOfOperationsModel } from './model'

export const hoursOfOperations = new Elysia()
  .model({
    ARN: ARNSchema,
    CommonNameLength127: CommonNameLength127Schema,
    CreateHoursOfOperationResponse: CreateHoursOfOperationResponseSchema,
    DescribeHoursOfOperationResponse: DescribeHoursOfOperationResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    Hours24Format: Hours24FormatSchema,
    HoursOfOperation: HoursOfOperationSchema,
    HoursOfOperationConfig: HoursOfOperationConfigSchema,
    HoursOfOperationConfigList: HoursOfOperationConfigListSchema,
    HoursOfOperationDays: HoursOfOperationDaysSchema,
    HoursOfOperationDescription: HoursOfOperationDescriptionSchema,
    HoursOfOperationId: HoursOfOperationIdSchema,
    HoursOfOperationTimeSlice: HoursOfOperationTimeSliceSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MinutesLimit60: MinutesLimit60Schema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimeZone: TimeZoneSchema,
  })
  .put('/hours-of-operations/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HoursOfOperationsModel.CreateHoursOfOperationParams,
    headers: HoursOfOperationsModel.CreateHoursOfOperationHeaders,
    body: HoursOfOperationsModel.CreateHoursOfOperationBody,
    response: {
      200: 'CreateHoursOfOperationResponse',
      480: 'DuplicateResourceException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'LimitExceededException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates hours of operation. </p>',
      operationId: 'CreateHoursOfOperation',
    },
  })
  .get('/hours-of-operations/:InstanceId/:HoursOfOperationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HoursOfOperationsModel.DescribeHoursOfOperationParams,
    headers: HoursOfOperationsModel.DescribeHoursOfOperationHeaders,
    response: {
      200: 'DescribeHoursOfOperationResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the hours of operation.</p>',
      operationId: 'DescribeHoursOfOperation',
    },
  })
  .post('/hours-of-operations/:InstanceId/:HoursOfOperationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HoursOfOperationsModel.UpdateHoursOfOperationParams,
    headers: HoursOfOperationsModel.UpdateHoursOfOperationHeaders,
    body: HoursOfOperationsModel.UpdateHoursOfOperationBody,
    response: {
      200: t.Void(),
      480: 'DuplicateResourceException',
      481: 'InvalidRequestException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation.</p>',
      operationId: 'UpdateHoursOfOperation',
    },
  })
  .delete('/hours-of-operations/:InstanceId/:HoursOfOperationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HoursOfOperationsModel.DeleteHoursOfOperationParams,
    headers: HoursOfOperationsModel.DeleteHoursOfOperationHeaders,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes an hours of operation.</p>',
      operationId: 'DeleteHoursOfOperation',
    },
  })
