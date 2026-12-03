import { Elysia } from 'elysia'
import {
  CreateLocationFsxWindowsRequestSchema,
  CreateLocationFsxWindowsResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  FsxFilesystemArnSchema,
  FsxWindowsSubdirectorySchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  SmbDomainSchema,
  SmbPasswordSchema,
  SmbUserSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationfsxwindowsModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationfsxwindows = new Elysia()
  .model({
    CreateLocationFsxWindowsRequest: CreateLocationFsxWindowsRequestSchema,
    CreateLocationFsxWindowsResponse: CreateLocationFsxWindowsResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    FsxFilesystemArn: FsxFilesystemArnSchema,
    FsxWindowsSubdirectory: FsxWindowsSubdirectorySchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    SmbDomain: SmbDomainSchema,
    SmbPassword: SmbPasswordSchema,
    SmbUser: SmbUserSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationFsxWindows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocationfsxwindowsModel.CreateLocationFsxWindowsHeaders,
    body: 'CreateLocationFsxWindowsRequest',
    response: {
      200: 'CreateLocationFsxWindowsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Creates an endpoint for an Amazon FSx for Windows File Server file system.',
      operationId: 'CreateLocationFsxWindows',
    },
  })
