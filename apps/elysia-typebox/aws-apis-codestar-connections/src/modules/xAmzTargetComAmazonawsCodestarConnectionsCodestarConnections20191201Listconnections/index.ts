import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ConnectionSchema,
  ConnectionArnSchema,
  ConnectionListSchema,
  ConnectionNameSchema,
  ConnectionStatusSchema,
  HostArnSchema,
  ListConnectionsInputSchema,
  ListConnectionsOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ProviderTypeSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListconnectionsModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Listconnections =
  new Elysia()
    .model({
      AccountId: AccountIdSchema,
      Connection: ConnectionSchema,
      ConnectionArn: ConnectionArnSchema,
      ConnectionList: ConnectionListSchema,
      ConnectionName: ConnectionNameSchema,
      ConnectionStatus: ConnectionStatusSchema,
      HostArn: HostArnSchema,
      ListConnectionsInput: ListConnectionsInputSchema,
      ListConnectionsOutput: ListConnectionsOutputSchema,
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
      ProviderType: ProviderTypeSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListconnectionsModel.ListConnectionsQuery,
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListconnectionsModel.ListConnectionsHeaders,
        body: 'ListConnectionsInput',
        response: { 200: 'ListConnectionsOutput' },
        detail: {
          tags: [],
          description: 'Lists the connections associated with your account.',
          operationId: 'ListConnections',
        },
      },
    )
