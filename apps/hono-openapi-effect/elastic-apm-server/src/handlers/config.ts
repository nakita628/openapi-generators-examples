import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service.name': Schema.String,
          'service.environment': Schema.optionalKey(Schema.String),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    capture_body: Schema.optionalKey(
                      Schema.Literals(['off', 'errors', 'transactions', 'all']).annotate({
                        description:
                          'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
                        jsonSchemaExamples: ['off'],
                      }),
                    ),
                    transaction_max_spans: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({
                        description:
                          'The maximum number of spans that are recorded per transaction.',
                        jsonSchemaExamples: [500],
                      }),
                    ),
                    transaction_sample_rate: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1),
                      ).annotate({
                        description: 'The agent samples transactions at this rate.',
                        jsonSchemaExamples: [0.3],
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CAPTURE_BODY: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['off'] })),
          service: Schema.Struct({
            environment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['all'] }),
            ),
            name: Schema.String.annotate({ jsonSchemaExamples: ['test-service'] }),
          }),
        }),
      ),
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
