import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  GetRelationalDatabaseSnapshotsRequestSchema,
  GetRelationalDatabaseSnapshotsResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RegionNameSchema,
  RelationalDatabaseSnapshotSchema,
  RelationalDatabaseSnapshotListSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UnauthenticatedExceptionSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetrelationaldatabasesnapshotsModel } from './model'

export const xAmzTargetLightsail20161128Getrelationaldatabasesnapshots = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    GetRelationalDatabaseSnapshotsRequest: GetRelationalDatabaseSnapshotsRequestSchema,
    GetRelationalDatabaseSnapshotsResult: GetRelationalDatabaseSnapshotsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RegionName: RegionNameSchema,
    RelationalDatabaseSnapshot: RelationalDatabaseSnapshotSchema,
    RelationalDatabaseSnapshotList: RelationalDatabaseSnapshotListSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetrelationaldatabasesnapshotsModel.GetRelationalDatabaseSnapshotsHeaders,
      body: 'GetRelationalDatabaseSnapshotsRequest',
      response: {
        200: 'GetRelationalDatabaseSnapshotsResult',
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
          'Returns information about all of your database snapshots in Amazon Lightsail.',
        operationId: 'GetRelationalDatabaseSnapshots',
      },
    },
  )
