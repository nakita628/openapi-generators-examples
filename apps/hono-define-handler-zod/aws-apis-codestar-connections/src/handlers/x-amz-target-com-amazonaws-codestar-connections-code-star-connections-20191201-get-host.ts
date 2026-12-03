import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
