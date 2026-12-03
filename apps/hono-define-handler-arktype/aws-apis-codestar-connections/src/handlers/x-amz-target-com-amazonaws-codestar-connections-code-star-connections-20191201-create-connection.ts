import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
