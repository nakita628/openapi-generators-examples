import { Elysia } from 'elysia'
import {
  DescribeLocationFsxOpenZfsRequestSchema,
  DescribeLocationFsxOpenZfsResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SecurityGroupArnListSchema,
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
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationfsxopenzfsModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationfsxopenzfs = new Elysia()
  .model({
    DescribeLocationFsxOpenZfsRequest: DescribeLocationFsxOpenZfsRequestSchema,
    DescribeLocationFsxOpenZfsResponse: DescribeLocationFsxOpenZfsResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SecurityGroupArnList: Ec2SecurityGroupArnListSchema,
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
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationfsxopenzfsModel.DescribeLocationFsxOpenZfsHeaders,
    body: 'DescribeLocationFsxOpenZfsRequest',
    response: {
      200: 'DescribeLocationFsxOpenZfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "<p>Provides details about how an DataSync location for an Amazon FSx for OpenZFS file system is configured.</p> <note> <p>Response elements related to <code>SMB</code> aren't supported with the <code>DescribeLocationFsxOpenZfs</code> operation.</p> </note>",
      operationId: 'DescribeLocationFsxOpenZfs',
    },
  })
