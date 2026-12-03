import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListHostsInputSchema } from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts'",
      }),
    ),
    sValidator('json', ListHostsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
