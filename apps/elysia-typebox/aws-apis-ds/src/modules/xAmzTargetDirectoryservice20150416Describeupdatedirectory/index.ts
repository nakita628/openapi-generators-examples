import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientExceptionSchema,
  DescribeUpdateDirectoryRequestSchema,
  DescribeUpdateDirectoryResultSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  InitiatedBySchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedDateTimeSchema,
  NextTokenSchema,
  OSUpdateSettingsSchema,
  OSVersionSchema,
  RegionNameSchema,
  ServiceExceptionSchema,
  StartDateTimeSchema,
  UpdateActivitiesSchema,
  UpdateInfoEntrySchema,
  UpdateStatusSchema,
  UpdateStatusReasonSchema,
  UpdateTypeSchema,
  UpdateValueSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribeupdatedirectoryModel } from './model'

export const xAmzTargetDirectoryservice20150416Describeupdatedirectory = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientException: ClientExceptionSchema,
    DescribeUpdateDirectoryRequest: DescribeUpdateDirectoryRequestSchema,
    DescribeUpdateDirectoryResult: DescribeUpdateDirectoryResultSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    InitiatedBy: InitiatedBySchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedDateTime: LastUpdatedDateTimeSchema,
    NextToken: NextTokenSchema,
    OSUpdateSettings: OSUpdateSettingsSchema,
    OSVersion: OSVersionSchema,
    RegionName: RegionNameSchema,
    ServiceException: ServiceExceptionSchema,
    StartDateTime: StartDateTimeSchema,
    UpdateActivities: UpdateActivitiesSchema,
    UpdateInfoEntry: UpdateInfoEntrySchema,
    UpdateStatus: UpdateStatusSchema,
    UpdateStatusReason: UpdateStatusReasonSchema,
    UpdateType: UpdateTypeSchema,
    UpdateValue: UpdateValueSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetDirectoryservice20150416DescribeupdatedirectoryModel.DescribeUpdateDirectoryQuery,
      headers:
        XAmzTargetDirectoryservice20150416DescribeupdatedirectoryModel.DescribeUpdateDirectoryHeaders,
      body: 'DescribeUpdateDirectoryRequest',
      response: {
        200: 'DescribeUpdateDirectoryResult',
        480: 'DirectoryDoesNotExistException',
        481: 'InvalidParameterException',
        482: 'AccessDeniedException',
        483: 'ClientException',
        484: 'ServiceException',
        485: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description: ' Describes the updates of a directory for a particular update type. ',
        operationId: 'DescribeUpdateDirectory',
      },
    },
  )
