import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  DescribeLocationHdfsRequestSchema,
  DescribeLocationHdfsResponseSchema,
  HdfsAuthenticationTypeSchema,
  HdfsBlockSizeSchema,
  HdfsDataTransferProtectionSchema,
  HdfsNameNodeSchema,
  HdfsNameNodeListSchema,
  HdfsReplicationFactorSchema,
  HdfsRpcProtectionSchema,
  HdfsServerHostnameSchema,
  HdfsServerPortSchema,
  HdfsUserSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  KerberosPrincipalSchema,
  KmsKeyProviderUriSchema,
  LocationArnSchema,
  LocationUriSchema,
  QopConfigurationSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationhdfsModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationhdfs = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    DescribeLocationHdfsRequest: DescribeLocationHdfsRequestSchema,
    DescribeLocationHdfsResponse: DescribeLocationHdfsResponseSchema,
    HdfsAuthenticationType: HdfsAuthenticationTypeSchema,
    HdfsBlockSize: HdfsBlockSizeSchema,
    HdfsDataTransferProtection: HdfsDataTransferProtectionSchema,
    HdfsNameNode: HdfsNameNodeSchema,
    HdfsNameNodeList: HdfsNameNodeListSchema,
    HdfsReplicationFactor: HdfsReplicationFactorSchema,
    HdfsRpcProtection: HdfsRpcProtectionSchema,
    HdfsServerHostname: HdfsServerHostnameSchema,
    HdfsServerPort: HdfsServerPortSchema,
    HdfsUser: HdfsUserSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    KerberosPrincipal: KerberosPrincipalSchema,
    KmsKeyProviderUri: KmsKeyProviderUriSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    QopConfiguration: QopConfigurationSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationHdfs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribelocationhdfsModel.DescribeLocationHdfsHeaders,
    body: 'DescribeLocationHdfsRequest',
    response: {
      200: 'DescribeLocationHdfsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Returns metadata, such as the authentication information about the Hadoop Distributed File System (HDFS) location. ',
      operationId: 'DescribeLocationHdfs',
    },
  })
