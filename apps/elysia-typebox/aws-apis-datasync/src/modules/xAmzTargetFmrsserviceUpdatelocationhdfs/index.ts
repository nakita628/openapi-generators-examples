import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  HdfsAuthenticationTypeSchema,
  HdfsBlockSizeSchema,
  HdfsDataTransferProtectionSchema,
  HdfsNameNodeSchema,
  HdfsNameNodeListSchema,
  HdfsReplicationFactorSchema,
  HdfsRpcProtectionSchema,
  HdfsServerHostnameSchema,
  HdfsServerPortSchema,
  HdfsSubdirectorySchema,
  HdfsUserSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  KerberosKeytabFileSchema,
  KerberosKrb5ConfFileSchema,
  KerberosPrincipalSchema,
  KmsKeyProviderUriSchema,
  LocationArnSchema,
  QopConfigurationSchema,
  UpdateLocationHdfsRequestSchema,
  UpdateLocationHdfsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceUpdatelocationhdfsModel } from './model'

export const xAmzTargetFmrsserviceUpdatelocationhdfs = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    HdfsAuthenticationType: HdfsAuthenticationTypeSchema,
    HdfsBlockSize: HdfsBlockSizeSchema,
    HdfsDataTransferProtection: HdfsDataTransferProtectionSchema,
    HdfsNameNode: HdfsNameNodeSchema,
    HdfsNameNodeList: HdfsNameNodeListSchema,
    HdfsReplicationFactor: HdfsReplicationFactorSchema,
    HdfsRpcProtection: HdfsRpcProtectionSchema,
    HdfsServerHostname: HdfsServerHostnameSchema,
    HdfsServerPort: HdfsServerPortSchema,
    HdfsSubdirectory: HdfsSubdirectorySchema,
    HdfsUser: HdfsUserSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KerberosKeytabFile: KerberosKeytabFileSchema,
    KerberosKrb5ConfFile: KerberosKrb5ConfFileSchema,
    KerberosPrincipal: KerberosPrincipalSchema,
    KmsKeyProviderUri: KmsKeyProviderUriSchema,
    LocationArn: LocationArnSchema,
    QopConfiguration: QopConfigurationSchema,
    UpdateLocationHdfsRequest: UpdateLocationHdfsRequestSchema,
    UpdateLocationHdfsResponse: UpdateLocationHdfsResponseSchema,
  })
  .post('/#X-Amz-Target=FmrsService.UpdateLocationHdfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceUpdatelocationhdfsModel.UpdateLocationHdfsHeaders,
    body: 'UpdateLocationHdfsRequest',
    response: {
      200: 'UpdateLocationHdfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Updates some parameters of a previously created location for a Hadoop Distributed File System cluster.',
      operationId: 'UpdateLocationHdfs',
    },
  })
