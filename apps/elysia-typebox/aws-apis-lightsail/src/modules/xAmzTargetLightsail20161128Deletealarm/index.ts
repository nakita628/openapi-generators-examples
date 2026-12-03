import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteAlarmRequestSchema,
  DeleteAlarmResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationFailureExceptionSchema,
  OperationListSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128DeletealarmModel } from './model'

export const xAmzTargetLightsail20161128Deletealarm = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteAlarmRequest: DeleteAlarmRequestSchema,
    DeleteAlarmResult: DeleteAlarmResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    OperationList: OperationListSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteAlarm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeletealarmModel.DeleteAlarmHeaders,
    body: 'DeleteAlarmRequest',
    response: {
      200: 'DeleteAlarmResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'OperationFailureException',
      483: 'UnauthenticatedException',
      484: 'AccessDeniedException',
      485: 'NotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an alarm.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
      operationId: 'DeleteAlarm',
    },
  })
