import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  AppCategorySchema,
  BlueprintSchema,
  BlueprintListSchema,
  BlueprintTypeSchema,
  GetBlueprintsRequestSchema,
  GetBlueprintsResultSchema,
  InstancePlatformSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ResourceNameSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetblueprintsModel } from './model'

export const xAmzTargetLightsail20161128Getblueprints = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    AppCategory: AppCategorySchema,
    Blueprint: BlueprintSchema,
    BlueprintList: BlueprintListSchema,
    BlueprintType: BlueprintTypeSchema,
    GetBlueprintsRequest: GetBlueprintsRequestSchema,
    GetBlueprintsResult: GetBlueprintsResultSchema,
    InstancePlatform: InstancePlatformSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ResourceName: ResourceNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetBlueprints', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetblueprintsModel.GetBlueprintsHeaders,
    body: 'GetBlueprintsRequest',
    response: {
      200: 'GetBlueprintsResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'OperationFailureException',
      484: 'AccessDeniedException',
      485: 'AccountSetupInProgressException',
      486: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the list of available instance images, or <i>blueprints</i>. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose.</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>',
      operationId: 'GetBlueprints',
    },
  })
