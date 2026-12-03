import { Elysia } from 'elysia'
import {
  GetHostInputSchema,
  GetHostOutputSchema,
  HostArnSchema,
  HostNameSchema,
  HostStatusSchema,
  ProviderTypeSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdsSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  TlsCertificateSchema,
  UrlSchema,
  VpcConfigurationSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GethostModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Gethost =
  new Elysia()
    .model({
      GetHostInput: GetHostInputSchema,
      GetHostOutput: GetHostOutputSchema,
      HostArn: HostArnSchema,
      HostName: HostNameSchema,
      HostStatus: HostStatusSchema,
      ProviderType: ProviderTypeSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourceUnavailableException: ResourceUnavailableExceptionSchema,
      SecurityGroupId: SecurityGroupIdSchema,
      SecurityGroupIds: SecurityGroupIdsSchema,
      SubnetId: SubnetIdSchema,
      SubnetIds: SubnetIdsSchema,
      TlsCertificate: TlsCertificateSchema,
      Url: UrlSchema,
      VpcConfiguration: VpcConfigurationSchema,
      VpcId: VpcIdSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201GethostModel.GetHostHeaders,
        body: 'GetHostInput',
        response: {
          200: 'GetHostOutput',
          480: 'ResourceNotFoundException',
          481: 'ResourceUnavailableException',
        },
        detail: {
          tags: [],
          description:
            'Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration.',
          operationId: 'GetHost',
        },
      },
    )
