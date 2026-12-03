import { Elysia } from 'elysia'
import {
  CreateLocationFsxOpenZfsRequestSchema,
  CreateLocationFsxOpenZfsResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  FsxFilesystemArnSchema,
  FsxOpenZfsSubdirectorySchema,
  FsxProtocolSchema,
  FsxProtocolNfsSchema,
  FsxProtocolSmbSchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  NfsMountOptionsSchema,
  NfsVersionSchema,
  SmbDomainSchema,
  SmbMountOptionsSchema,
  SmbPasswordSchema,
  SmbUserSchema,
  SmbVersionSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationfsxopenzfsModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationfsxopenzfs = new Elysia()
  .model({
    CreateLocationFsxOpenZfsRequest: CreateLocationFsxOpenZfsRequestSchema,
    CreateLocationFsxOpenZfsResponse: CreateLocationFsxOpenZfsResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    FsxFilesystemArn: FsxFilesystemArnSchema,
    FsxOpenZfsSubdirectory: FsxOpenZfsSubdirectorySchema,
    FsxProtocol: FsxProtocolSchema,
    FsxProtocolNfs: FsxProtocolNfsSchema,
    FsxProtocolSmb: FsxProtocolSmbSchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    NfsMountOptions: NfsMountOptionsSchema,
    NfsVersion: NfsVersionSchema,
    SmbDomain: SmbDomainSchema,
    SmbMountOptions: SmbMountOptionsSchema,
    SmbPassword: SmbPasswordSchema,
    SmbUser: SmbUserSchema,
    SmbVersion: SmbVersionSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationFsxOpenZfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocationfsxopenzfsModel.CreateLocationFsxOpenZfsHeaders,
    body: 'CreateLocationFsxOpenZfsRequest',
    response: {
      200: 'CreateLocationFsxOpenZfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an endpoint for an Amazon FSx for OpenZFS file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-openzfs-location.html">Creating a location for FSx for OpenZFS</a>.</p> <note> <p>Request parameters related to <code>SMB</code> aren\'t supported with the <code>CreateLocationFsxOpenZfs</code> operation.</p> </note>',
      operationId: 'CreateLocationFsxOpenZfs',
    },
  })
