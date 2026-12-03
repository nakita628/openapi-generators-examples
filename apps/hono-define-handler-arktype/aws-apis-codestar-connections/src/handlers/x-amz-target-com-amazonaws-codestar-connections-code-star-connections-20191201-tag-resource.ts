import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
