import { Elysia } from 'elysia'
import {
  ConnectionArnSchema,
  DeleteConnectionInputSchema,
  DeleteConnectionOutputSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeleteconnectionModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Deleteconnection =
  new Elysia()
    .model({
      ConnectionArn: ConnectionArnSchema,
      DeleteConnectionInput: DeleteConnectionInputSchema,
      DeleteConnectionOutput: DeleteConnectionOutputSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeleteconnectionModel.DeleteConnectionHeaders,
        body: 'DeleteConnectionInput',
        response: { 200: 'DeleteConnectionOutput', 480: 'ResourceNotFoundException' },
        detail: {
          tags: [],
          description: 'The connection to be deleted.',
          operationId: 'DeleteConnection',
        },
      },
    )
