import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddOnTypeSchema,
  DisableAddOnRequestSchema,
  DisableAddOnResultSchema,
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
import { XAmzTargetLightsail20161128DisableaddonModel } from './model'

export const xAmzTargetLightsail20161128Disableaddon = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddOnType: AddOnTypeSchema,
    DisableAddOnRequest: DisableAddOnRequestSchema,
    DisableAddOnResult: DisableAddOnResultSchema,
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
  .post('/#X-Amz-Target=Lightsail_20161128.DisableAddOn', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DisableaddonModel.DisableAddOnHeaders,
    body: 'DisableAddOnRequest',
    response: {
      200: 'DisableAddOnResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'OperationFailureException',
      484: 'AccessDeniedException',
      485: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        'Disables an add-on for an Amazon Lightsail resource. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
      operationId: 'DisableAddOn',
    },
  })
