import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AttachedDiskSchema,
  AttachedDiskListSchema,
  AutoSnapshotDetailsSchema,
  AutoSnapshotDetailsListSchema,
  AutoSnapshotStatusSchema,
  GetAutoSnapshotsRequestSchema,
  GetAutoSnapshotsResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetautosnapshotsModel } from './model'

export const xAmzTargetLightsail20161128Getautosnapshots = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttachedDisk: AttachedDiskSchema,
    AttachedDiskList: AttachedDiskListSchema,
    AutoSnapshotDetails: AutoSnapshotDetailsSchema,
    AutoSnapshotDetailsList: AutoSnapshotDetailsListSchema,
    AutoSnapshotStatus: AutoSnapshotStatusSchema,
    GetAutoSnapshotsRequest: GetAutoSnapshotsRequestSchema,
    GetAutoSnapshotsResult: GetAutoSnapshotsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetautosnapshotsModel.GetAutoSnapshotsHeaders,
    body: 'GetAutoSnapshotsRequest',
    response: {
      200: 'GetAutoSnapshotsResult',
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
        'Returns the available automatic snapshots for an instance or disk. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
      operationId: 'GetAutoSnapshots',
    },
  })
