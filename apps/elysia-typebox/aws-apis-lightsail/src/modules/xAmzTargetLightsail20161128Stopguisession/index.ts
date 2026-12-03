import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationListSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  StopGUISessionRequestSchema,
  StopGUISessionResultSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128StopguisessionModel } from './model'

export const xAmzTargetLightsail20161128Stopguisession = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationList: OperationListSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    StopGUISessionRequest: StopGUISessionRequestSchema,
    StopGUISessionResult: StopGUISessionResultSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.StopGUISession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128StopguisessionModel.StopGUISessionHeaders,
    body: 'StopGUISessionRequest',
    response: {
      200: 'StopGUISessionResult',
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'ServiceException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        'Terminates a web-based NICE DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost.',
      operationId: 'StopGUISession',
    },
  })
