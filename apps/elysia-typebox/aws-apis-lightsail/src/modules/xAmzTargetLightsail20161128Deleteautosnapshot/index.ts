import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AutoSnapshotDateSchema,
  DeleteAutoSnapshotRequestSchema,
  DeleteAutoSnapshotResultSchema,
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
import { XAmzTargetLightsail20161128DeleteautosnapshotModel } from './model'

export const xAmzTargetLightsail20161128Deleteautosnapshot = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AutoSnapshotDate: AutoSnapshotDateSchema,
    DeleteAutoSnapshotRequest: DeleteAutoSnapshotRequestSchema,
    DeleteAutoSnapshotResult: DeleteAutoSnapshotResultSchema,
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
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeleteautosnapshotModel.DeleteAutoSnapshotHeaders,
    body: 'DeleteAutoSnapshotRequest',
    response: {
      200: 'DeleteAutoSnapshotResult',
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
        'Deletes an automatic snapshot of an instance or disk. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
      operationId: 'DeleteAutoSnapshot',
    },
  })
