import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ 'service.name': z.string(), 'service.environment': z.string().exactOptional() }),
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
                z.looseObject({
                  capture_body: z
                    .enum(['off', 'errors', 'transactions', 'all'])
                    .meta({
                      description:
                        'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
                      examples: ['off'],
                    })
                    .exactOptional(),
                  transaction_max_spans: z
                    .int()
                    .min(0)
                    .meta({
                      description: 'The maximum number of spans that are recorded per transaction.',
                      examples: [500],
                    })
                    .exactOptional(),
                  transaction_sample_rate: z
                    .float32()
                    .min(0)
                    .max(1)
                    .meta({
                      description: 'The agent samples transactions at this rate.',
                      examples: [0.3],
                    })
                    .exactOptional(),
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
      z.looseObject({
        CAPTURE_BODY: z
          .string()
          .meta({ examples: ['off'] })
          .exactOptional(),
        service: z.object({
          environment: z
            .string()
            .meta({ examples: ['all'] })
            .exactOptional(),
          name: z.string().meta({ examples: ['test-service'] }),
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
