import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  CloudFormationStackRecordSchema,
  CloudFormationStackRecordListSchema,
  CloudFormationStackRecordSourceInfoSchema,
  CloudFormationStackRecordSourceInfoListSchema,
  CloudFormationStackRecordSourceTypeSchema,
  DestinationInfoSchema,
  GetCloudFormationStackRecordsRequestSchema,
  GetCloudFormationStackRecordsResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  RecordStateSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcloudformationstackrecordsModel } from './model'

export const xAmzTargetLightsail20161128Getcloudformationstackrecords = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    CloudFormationStackRecord: CloudFormationStackRecordSchema,
    CloudFormationStackRecordList: CloudFormationStackRecordListSchema,
    CloudFormationStackRecordSourceInfo: CloudFormationStackRecordSourceInfoSchema,
    CloudFormationStackRecordSourceInfoList: CloudFormationStackRecordSourceInfoListSchema,
    CloudFormationStackRecordSourceType: CloudFormationStackRecordSourceTypeSchema,
    DestinationInfo: DestinationInfoSchema,
    GetCloudFormationStackRecordsRequest: GetCloudFormationStackRecordsRequestSchema,
    GetCloudFormationStackRecordsResult: GetCloudFormationStackRecordsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    RecordState: RecordStateSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetcloudformationstackrecordsModel.GetCloudFormationStackRecordsHeaders,
      body: 'GetCloudFormationStackRecordsRequest',
      response: {
        200: 'GetCloudFormationStackRecordsResult',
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
          '<p>Returns the CloudFormation stack record created as a result of the <code>create cloud formation stack</code> operation.</p> <p>An AWS CloudFormation stack is used to create a new Amazon EC2 instance from an exported Lightsail snapshot.</p>',
        operationId: 'GetCloudFormationStackRecords',
      },
    },
  )
