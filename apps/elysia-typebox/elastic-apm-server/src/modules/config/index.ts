import { Elysia, t } from 'elysia'
import { ConfigModel } from './model'

export const config = new Elysia()
  .get('/config/v1/agents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.getAgentConfigQuery,
    response: { 200: ConfigModel.getAgentConfigResponse200 },
    detail: {
      tags: ['agent config'],
      summary: 'Get agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'getAgentConfig',
    },
  })
  .post('/config/v1/agents', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConfigModel.postAgentConfigBody,
    response: { 200: ConfigModel.postAgentConfigResponse200, 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['agent config'],
      summary: 'Get agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'postAgentConfig',
    },
  })
  .get('/config/v1/rum/agents', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['agent config'],
      summary: 'Get RUM agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'getRumAgentConfig',
    },
  })
