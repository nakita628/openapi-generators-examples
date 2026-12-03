import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
