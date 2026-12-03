import { Elysia } from 'elysia'
import {
  CreateLocationFsxOntapRequestSchema,
  CreateLocationFsxOntapResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  FsxOntapSubdirectorySchema,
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
  StorageVirtualMachineArnSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationfsxontapModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationfsxontap = new Elysia()
  .model({
    CreateLocationFsxOntapRequest: CreateLocationFsxOntapRequestSchema,
    CreateLocationFsxOntapResponse: CreateLocationFsxOntapResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    FsxOntapSubdirectory: FsxOntapSubdirectorySchema,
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
    StorageVirtualMachineArn: StorageVirtualMachineArnSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationFsxOntap', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocationfsxontapModel.CreateLocationFsxOntapHeaders,
    body: 'CreateLocationFsxOntapRequest',
    response: {
      200: 'CreateLocationFsxOntapResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Creates an endpoint for an Amazon FSx for NetApp ONTAP file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html">Creating a location for FSx for ONTAP</a>.',
      operationId: 'CreateLocationFsxOntap',
    },
  })
