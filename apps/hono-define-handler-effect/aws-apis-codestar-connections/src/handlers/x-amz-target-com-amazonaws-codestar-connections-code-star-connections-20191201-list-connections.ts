import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
