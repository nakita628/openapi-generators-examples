import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
