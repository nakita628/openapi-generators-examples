import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia()
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: RootModel.getServerHealthResponse200 },
    detail: {
      tags: ['server info'],
      summary: 'Get general server information',
      description:
        'This lightweight endpoint is useful as a server up/down health check.\nTo configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'getServerHealth',
    },
  })
  .post('/', () => { throw new Error('Not implemented') }, {
    response: { 200: RootModel.postServerHealthResponse200 },
    detail: {
      tags: ['server info'],
      summary: 'Get general server information',
      operationId: 'postServerHealth',
    },
  })
