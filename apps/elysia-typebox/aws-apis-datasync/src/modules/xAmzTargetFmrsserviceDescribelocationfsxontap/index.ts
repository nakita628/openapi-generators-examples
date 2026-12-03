import { Elysia } from 'elysia'
import {
  DescribeLocationFsxOntapRequestSchema,
  DescribeLocationFsxOntapResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
  FsxFilesystemArnSchema,
  FsxProtocolSchema,
  FsxProtocolNfsSchema,
  FsxProtocolSmbSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  NfsMountOptionsSchema,
  NfsVersionSchema,
  SmbDomainSchema,
  SmbMountOptionsSchema,
  SmbPasswordSchema,
  SmbUserSchema,
  SmbVersionSchema,
  StorageVirtualMachineArnSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationfsxontapModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationfsxontap = new Elysia()
  .model({
    DescribeLocationFsxOntapRequest: DescribeLocationFsxOntapRequestSchema,
    DescribeLocationFsxOntapResponse: DescribeLocationFsxOntapResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
    FsxFilesystemArn: FsxFilesystemArnSchema,
    FsxProtocol: FsxProtocolSchema,
    FsxProtocolNfs: FsxProtocolNfsSchema,
    FsxProtocolSmb: FsxProtocolSmbSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    NfsMountOptions: NfsMountOptionsSchema,
    NfsVersion: NfsVersionSchema,
    SmbDomain: SmbDomainSchema,
    SmbMountOptions: SmbMountOptionsSchema,
    SmbPassword: SmbPasswordSchema,
    SmbUser: SmbUserSchema,
    SmbVersion: SmbVersionSchema,
    StorageVirtualMachineArn: StorageVirtualMachineArnSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationFsxOntap', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationfsxontapModel.DescribeLocationFsxOntapHeaders,
    body: 'DescribeLocationFsxOntapRequest',
    response: {
      200: 'DescribeLocationFsxOntapResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "<p>Provides details about how an DataSync location for an Amazon FSx for NetApp ONTAP file system is configured.</p> <note> <p>If your location uses SMB, the <code>DescribeLocationFsxOntap</code> operation doesn't actually return a <code>Password</code>.</p> </note>",
      operationId: 'DescribeLocationFsxOntap',
    },
  })
