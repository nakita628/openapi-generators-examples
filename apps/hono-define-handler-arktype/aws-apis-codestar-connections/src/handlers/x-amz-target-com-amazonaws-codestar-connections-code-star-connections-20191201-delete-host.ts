import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
