import { Elysia } from 'elysia'
import {
  DeleteHostInputSchema,
  DeleteHostOutputSchema,
  HostArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeletehostModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Deletehost =
  new Elysia()
    .model({
      DeleteHostInput: DeleteHostInputSchema,
      DeleteHostOutput: DeleteHostOutputSchema,
      HostArn: HostArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201DeletehostModel.DeleteHostHeaders,
        body: 'DeleteHostInput',
        response: {
          200: 'DeleteHostOutput',
          480: 'ResourceNotFoundException',
          481: 'ResourceUnavailableException',
        },
        detail: {
          tags: [],
          description:
            '<p>The host to be deleted. Before you delete a host, all connections associated to the host must be deleted.</p> <note> <p>A host cannot be deleted if it is in the VPC_CONFIG_INITIALIZING or VPC_CONFIG_DELETING state.</p> </note>',
          operationId: 'DeleteHost',
        },
      },
    )
