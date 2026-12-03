import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  AvailabilityZoneSchema,
  AvailabilityZoneListSchema,
  GetRegionsRequestSchema,
  GetRegionsResultSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RegionSchema,
  RegionListSchema,
  RegionNameSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetregionsModel } from './model'

export const xAmzTargetLightsail20161128Getregions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    AvailabilityZone: AvailabilityZoneSchema,
    AvailabilityZoneList: AvailabilityZoneListSchema,
    GetRegionsRequest: GetRegionsRequestSchema,
    GetRegionsResult: GetRegionsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    Region: RegionSchema,
    RegionList: RegionListSchema,
    RegionName: RegionNameSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetRegions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetregionsModel.GetRegionsHeaders,
    body: 'GetRegionsRequest',
    response: {
      200: 'GetRegionsResult',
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
        'Returns a list of all valid regions for Amazon Lightsail. Use the <code>include availability zones</code> parameter to also return the Availability Zones in a region.',
      operationId: 'GetRegions',
    },
  })
