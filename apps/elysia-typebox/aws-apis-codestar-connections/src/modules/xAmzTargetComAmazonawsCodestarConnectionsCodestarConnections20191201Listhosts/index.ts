import { Elysia } from 'elysia'
import {
  HostSchema,
  HostArnSchema,
  HostListSchema,
  HostNameSchema,
  HostStatusSchema,
  HostStatusMessageSchema,
  ListHostsInputSchema,
  ListHostsOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ProviderTypeSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdsSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  TlsCertificateSchema,
  UrlSchema,
  VpcConfigurationSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListhostsModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Listhosts =
  new Elysia()
    .model({
      Host: HostSchema,
      HostArn: HostArnSchema,
      HostList: HostListSchema,
      HostName: HostNameSchema,
      HostStatus: HostStatusSchema,
      HostStatusMessage: HostStatusMessageSchema,
      ListHostsInput: ListHostsInputSchema,
      ListHostsOutput: ListHostsOutputSchema,
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
      ProviderType: ProviderTypeSchema,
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
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListhostsModel.ListHostsQuery,
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListhostsModel.ListHostsHeaders,
        body: 'ListHostsInput',
        response: { 200: 'ListHostsOutput' },
        detail: {
          tags: [],
          description: 'Lists the hosts associated with your account.',
          operationId: 'ListHosts',
        },
      },
    )
