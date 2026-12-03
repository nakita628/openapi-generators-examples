import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ 'service.name': v.string(), 'service.environment': v.optional(v.string()) }),
    ),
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
                v.partial(
                  v.looseObject({
                    capture_body: v.pipe(
                      v.picklist(['off', 'errors', 'transactions', 'all']),
                      v.description(
                        'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
                      ),
                      v.metadata({ examples: ['off'] }),
                    ),
                    transaction_max_spans: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description(
                        'The maximum number of spans that are recorded per transaction.',
                      ),
                      v.metadata({ examples: [500] }),
                    ),
                    transaction_sample_rate: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                        v.minValue(0),
                        v.maxValue(1),
                      ),
                      v.description('The agent samples transactions at this rate.'),
                      v.metadata({ examples: [0.3] }),
                    ),
                  }),
                ),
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
      v.looseObject({
        CAPTURE_BODY: v.optional(v.pipe(v.string(), v.metadata({ examples: ['off'] }))),
        service: v.object({
          environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['all'] }))),
          name: v.pipe(v.string(), v.metadata({ examples: ['test-service'] })),
        }),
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
