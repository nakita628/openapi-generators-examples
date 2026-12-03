import { Elysia } from 'elysia'
import {
  CreateLocationEfsRequestSchema,
  CreateLocationEfsResponseSchema,
  Ec2ConfigSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  Ec2SubnetArnSchema,
  EfsAccessPointArnSchema,
  EfsFilesystemArnSchema,
  EfsInTransitEncryptionSchema,
  EfsSubdirectorySchema,
  IamRoleArnSchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationefsModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationefs = new Elysia()
  .model({
    CreateLocationEfsRequest: CreateLocationEfsRequestSchema,
    CreateLocationEfsResponse: CreateLocationEfsResponseSchema,
    Ec2Config: Ec2ConfigSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    Ec2SubnetArn: Ec2SubnetArnSchema,
    EfsAccessPointArn: EfsAccessPointArnSchema,
    EfsFilesystemArn: EfsFilesystemArnSchema,
    EfsInTransitEncryption: EfsInTransitEncryptionSchema,
    EfsSubdirectory: EfsSubdirectorySchema,
    IamRoleArn: IamRoleArnSchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationEfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocationefsModel.CreateLocationEfsHeaders,
    body: 'CreateLocationEfsRequest',
    response: {
      200: 'CreateLocationEfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Creates an endpoint for an Amazon EFS file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-efs-location.html">Creating a location for Amazon EFS</a>.',
      operationId: 'CreateLocationEfs',
    },
  })
