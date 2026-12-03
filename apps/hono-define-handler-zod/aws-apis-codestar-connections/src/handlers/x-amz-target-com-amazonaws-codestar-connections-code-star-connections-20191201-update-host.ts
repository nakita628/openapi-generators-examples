import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
