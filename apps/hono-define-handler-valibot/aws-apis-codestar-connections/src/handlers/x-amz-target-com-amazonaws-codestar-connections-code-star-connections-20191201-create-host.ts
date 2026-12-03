import { Hono } from 'hono'
import { postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostHandler } from '../routes'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
