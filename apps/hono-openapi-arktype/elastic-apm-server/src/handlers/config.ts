import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const configHandler = new Hono()
  .get(
    '/config/v1/agents',
    describeRoute({
      summary: 'Get agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'getAgentConfig',
      tags: ['agent config'],
      responses: {
        '200': {
          description: 'A successful response.',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
      },
    }),
    validator('query', type({ 'service.name': 'string', 'service.environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config/v1/agents',
    describeRoute({
      summary: 'Get agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'postAgentConfig',
      tags: ['agent config'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'capture_body?': type("'off' | 'errors' | 'transactions' | 'all'").describe(
                    'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
                  ),
                  'transaction_max_spans?': type('number.integer >= 0').describe(
                    'The maximum number of spans that are recorded per transaction.',
                  ),
                  'transaction_sample_rate?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .atLeast(0)
                    .atMost(1)
                    .describe('The agent samples transactions at this rate.'),
                  '+': 'delete',
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'APM Server is configured to fetch agent configuration from Elasticsearch but the configuration is invalid.',
        },
        '503': { description: 'APM Server is starting up or Elasticsearch is unreachable.' },
      },
    }),
    validator(
      'json',
      type({
        'CAPTURE_BODY?': 'string',
        service: type({ 'environment?': 'string', name: 'string' }),
        '+': 'delete',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/v1/rum/agents',
    describeRoute({
      summary: 'Get RUM agent configuration changes',
      description:
        'To configure authenticated access to the APM server, the instructions at [APM API key](https://www.elastic.co/guide/en/observability/current/api-key.html) or [APM Secret Token](https://www.elastic.co/guide/en/observability/current/secret-token.html) must be followed to configure the correct permissions for APM access.\n',
      operationId: 'getRumAgentConfig',
      tags: ['agent config'],
      responses: { '200': { description: 'Successful response.' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
