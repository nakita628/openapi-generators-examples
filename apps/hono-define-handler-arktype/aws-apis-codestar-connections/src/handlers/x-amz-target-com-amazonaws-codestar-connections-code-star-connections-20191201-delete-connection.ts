import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
