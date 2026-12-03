import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'service.name': Type.String(),
          'service.environment': Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    capture_body: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('off'),
                          Type.Literal('errors'),
                          Type.Literal('transactions'),
                          Type.Literal('all'),
                        ],
                        {
                          description:
                            'For transactions that are HTTP requests, the agent can optionally capture the request body (for example, POST variables). For transactions that are initiated by receiving a message from a message broker, the agent can capture the textual message body.\n',
                          examples: ['off'],
                        },
                      ),
                    ),
                    transaction_max_spans: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description:
                          'The maximum number of spans that are recorded per transaction.',
                        examples: [500],
                      }),
                    ),
                    transaction_sample_rate: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        maximum: 1,
                        description: 'The agent samples transactions at this rate.',
                        examples: [0.3],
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
      toStandardSchemaV1(
        Type.Object({
          CAPTURE_BODY: Type.Optional(Type.String({ examples: ['off'] })),
          service: Type.Object({
            environment: Type.Optional(Type.String({ examples: ['all'] })),
            name: Type.String({ examples: ['test-service'] }),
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
