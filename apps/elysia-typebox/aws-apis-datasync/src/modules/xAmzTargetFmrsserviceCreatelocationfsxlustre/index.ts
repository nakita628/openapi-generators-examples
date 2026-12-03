import { Elysia } from 'elysia'
import {
  CreateLocationFsxLustreRequestSchema,
  CreateLocationFsxLustreResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  FsxFilesystemArnSchema,
  FsxLustreSubdirectorySchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationfsxlustreModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationfsxlustre = new Elysia()
  .model({
    CreateLocationFsxLustreRequest: CreateLocationFsxLustreRequestSchema,
    CreateLocationFsxLustreResponse: CreateLocationFsxLustreResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    FsxFilesystemArn: FsxFilesystemArnSchema,
    FsxLustreSubdirectory: FsxLustreSubdirectorySchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationFsxLustre', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocationfsxlustreModel.CreateLocationFsxLustreHeaders,
    body: 'CreateLocationFsxLustreRequest',
    response: {
      200: 'CreateLocationFsxLustreResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Creates an endpoint for an Amazon FSx for Lustre file system.',
      operationId: 'CreateLocationFsxLustre',
    },
  })
