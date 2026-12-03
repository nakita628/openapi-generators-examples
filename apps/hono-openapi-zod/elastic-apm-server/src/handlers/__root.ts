import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { _200ServerInfoResponse } from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      summary: 'Get general server information',
      description:
        'This lightweight endpoint is useful as a server up/down health check.\nTo configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'getServerHealth',
      tags: ['server info'],
      responses: { '200': _200ServerInfoResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      summary: 'Get general server information',
      operationId: 'postServerHealth',
      tags: ['server info'],
      responses: { '200': _200ServerInfoResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
