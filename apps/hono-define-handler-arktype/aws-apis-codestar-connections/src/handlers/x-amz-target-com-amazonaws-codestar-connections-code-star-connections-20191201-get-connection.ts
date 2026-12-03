import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
