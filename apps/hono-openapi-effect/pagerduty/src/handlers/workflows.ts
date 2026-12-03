import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CursorPaginationSchema,
  WorkflowIntegrationSchema,
  WorkflowIntegrationConnectionSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows/integrations',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'listWorkflowIntegrations',
      summary: 'List Workflow Integrations',
      description:
        'List available Workflow Integrations.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
      responses: {
        '200': {
          description: 'A paginated list of Workflow Integrations.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = CursorPaginationSchema
                    const M1 = Schema.Struct({
                      integrations: Schema.Array(WorkflowIntegrationSchema),
                      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      next_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    integrations: [
                      {
                        id: 'http-api',
                        type: 'workflow_integration',
                        domain_name: 'pagerduty.com',
                        package_name: 'http-api',
                        name: 'Web API',
                        description:
                          'Create fast, custom connections to apps without integrations.',
                        icon_svg:
                          '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">\n<path fill-rule="evenodd" clip-rule="evenodd" d="M14 18V20H17C17.8333 20 18.5417 19.7083 19.125 19.125C19.7083 18.5417 20 17.8333 20 17V15C20 14.7167 20.0958 14.4792 20.2875 14.2875C20.4792 14.0958 20.7167 14 21 14H22V10H21C20.7167 10 20.4792 9.90417 20.2875 9.7125C20.0958 9.52083 20 9.28333 20 9V7C20 6.16667 19.7083 5.45833 19.125 4.875C18.5417 4.29167 17.8333 4 17 4H14V6H17C17.2833 6 17.5208 6.09583 17.7125 6.2875C17.9042 6.47917 18 6.71667 18 7V9C18 9.63333 18.1833 10.2083 18.55 10.725C18.9167 11.2417 19.4 11.6083 20 11.825V12.175C19.4 12.3917 18.9167 12.7583 18.55 13.275C18.1833 13.7917 18 14.3667 18 15V17C18 17.2833 17.9042 17.5208 17.7125 17.7125C17.5208 17.9042 17.2833 18 17 18H14ZM4.875 19.125C5.45833 19.7083 6.16667 20 7 20H10V18H7C6.71667 18 6.47917 17.9042 6.2875 17.7125C6.09583 17.5208 6 17.2833 6 17V15C6 14.3667 5.81667 13.7917 5.45 13.275C5.08333 12.7583 4.6 12.3917 4 12.175V11.825C4.6 11.6083 5.08333 11.2417 5.45 10.725C5.81667 10.2083 6 9.63333 6 9V7C6 6.71667 6.09583 6.47917 6.2875 6.2875C6.47917 6.09583 6.71667 6 7 6H10V4H7C6.16667 4 5.45833 4.29167 4.875 4.875C4.29167 5.45833 4 6.16667 4 7V9C4 9.28333 3.90417 9.52083 3.7125 9.7125C3.52083 9.90417 3.28333 10 3 10H2V14H3C3.28333 14 3.52083 14.0958 3.7125 14.2875C3.90417 14.4792 4 14.7167 4 15V17C4 17.8333 4.29167 18.5417 4.875 19.125ZM6.9375 13.5625C7.22917 13.8542 7.58333 14 8 14C8.41667 14 8.77083 13.8542 9.0625 13.5625C9.35417 13.2708 9.5 12.9167 9.5 12.5C9.5 12.0833 9.35417 11.7292 9.0625 11.4375C8.77083 11.1458 8.41667 11 8 11C7.58333 11 7.22917 11.1458 6.9375 11.4375C6.64583 11.7292 6.5 12.0833 6.5 12.5C6.5 12.9167 6.64583 13.2708 6.9375 13.5625ZM10.9375 13.5625C11.2292 13.8542 11.5833 14 12 14C12.4167 14 12.7708 13.8542 13.0625 13.5625C13.3542 13.2708 13.5 12.9167 13.5 12.5C13.5 12.0833 13.3542 11.7292 13.0625 11.4375C12.7708 11.1458 12.4167 11 12 11C11.5833 11 11.2292 11.1458 10.9375 11.4375C10.6458 11.7292 10.5 12.0833 10.5 12.5C10.5 12.9167 10.6458 13.2708 10.9375 13.5625ZM16 14C15.5833 14 15.2292 13.8542 14.9375 13.5625C14.6458 13.2708 14.5 12.9167 14.5 12.5C14.5 12.0833 14.6458 11.7292 14.9375 11.4375C15.2292 11.1458 15.5833 11 16 11C16.4167 11 16.7708 11.1458 17.0625 11.4375C17.3542 11.7292 17.5 12.0833 17.5 12.5C17.5 12.9167 17.3542 13.2708 17.0625 13.5625C16.7708 13.8542 16.4167 14 16 14Z" />\n</svg>\n',
                        tags: ['integration'],
                        search_keywords: ['web', 'api', 'rest', 'http', 'headers'],
                        is_deprecated: false,
                        entitled: true,
                        application: null,
                        configuration_schema: {
                          $schema: 'https://json-schema.org/draft/2020-12/schema',
                          $id: 'https://api.pagerduty.com/workflows/integrations/http-api/schemas/configuration.json',
                          title: 'Web API Integration Configuration',
                          description:
                            'The configuration of a workflow integration connection to Web API',
                          type: 'object',
                          properties: {
                            'Redacted Authentication Headers': {
                              type: 'text',
                              description:
                                'Stores the redacted versions of the sensitive authentication headers',
                              is_hidden: true,
                              advanced: false,
                              metadata: '',
                              default_value: null,
                              restrictions: null,
                              display_order: 2,
                            },
                            'Allowed Hostnames': {
                              type: 'text',
                              description:
                                'Enter the hostnames to allow sending these credentials to, one per line. An asterisk (*) may be used for subdomains. Ex: "example.com", "subdomain.example.com" or "*.example.com"',
                              is_hidden: false,
                              advanced: false,
                              metadata: '{"format":"textarea"}',
                              default_value: null,
                              restrictions: null,
                              display_order: 3,
                              format: 'TEXTAREA',
                            },
                            'Health Check URL': {
                              type: 'text',
                              description: 'Enter a url to monitor the health of this connection.',
                              is_hidden: false,
                              advanced: false,
                              metadata: '',
                              default_value: null,
                              restrictions: null,
                              display_order: 4,
                            },
                            'Health Check Method': {
                              type: 'singleChoice',
                              description:
                                'Select which HTTP method to use for the health check request.',
                              is_hidden: false,
                              advanced: false,
                              metadata: '',
                              default_value: 'HEAD',
                              restrictions: { choices: ['HEAD', 'GET'] },
                              display_order: 5,
                            },
                            'Existing Connection': {
                              type: 'connection',
                              description: 'Existing connection to update, if any',
                              is_hidden: true,
                              advanced: false,
                              metadata: '',
                              default_value: null,
                              restrictions: null,
                              display_order: 6,
                              connection_type_id: 'pagerduty.com:http-api:integration:1',
                            },
                          },
                          required: ['Allowed Hostnames'],
                        },
                        secrets_schema: {
                          $schema: 'https://json-schema.org/draft/2020-12/schema',
                          $id: 'https://api.pagerduty.com/workflows/integrations/http-api/schemas/secrets.json',
                          title: 'Web API Integration Secrets',
                          description:
                            'The secrets of a workflow integration connection to Web API',
                          type: 'object',
                          properties: {
                            'Authentication Headers': {
                              type: 'text',
                              description:
                                'Enter the headers to include in Web API calls made with this connection, one per line. Ex: "Authorization: Bearer XXXX"',
                              is_hidden: false,
                              advanced: false,
                              metadata: '{"format":"textarea"}',
                              default_value: null,
                              restrictions: null,
                              display_order: 1,
                              format: 'TEXTAREA',
                            },
                            required: ['Authentication Headers'],
                          },
                        },
                        html_url: 'https://subdomain.pagerduty.com/workflows/integrations/http-api',
                        self: 'https://api.pagerduty.com/workflows/integrations/http-api',
                        created_at: '2024-06-18T18:41:27.1+00:00',
                        created_by: {
                          id: 'P7F68N8',
                          type: 'user_reference',
                          summary: 'John Smith',
                          html_url: 'https://subdomain.pagerduty.com/users/P7F68N8',
                          self: 'https://api.pagerduty.com/users/P7F68N8',
                        },
                      },
                    ],
                    limit: 10,
                    next_cursor: 'WyJtM2RlbW8ucGQtc3RhZ2luZy5jb206Z2l0aHViOmludGVncmF0aW9uOjMiXQ==',
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          include_deprecated: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:id',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'getWorkflowIntegration',
      summary: 'Get Workflow Integration',
      description:
        'Get details about a Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
      responses: {
        '200': {
          description: 'The Workflow Integration requested.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowIntegrationSchema)),
              examples: { response: { $ref: '#/components/examples/WorkflowIntegrationExample' } },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/connections',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'listWorkflowIntegrationConnections',
      summary: 'List all Workflow Integration Connections',
      description:
        'List all Workflow Integration Connections.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      responses: {
        '200': {
          description: 'A paginated list of Workflow Integration Connections.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = CursorPaginationSchema
                    const M1 = Schema.Struct({
                      connections: Schema.Array(WorkflowIntegrationConnectionSchema),
                      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      next_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    connections: [
                      {
                        id: '5a8e88bb-2acd-4035-8f02-163c10f917b8',
                        type: 'workflow_integration_connection',
                        integration_id: 'http-api',
                        name: 'My Connection',
                        service_url: 'https://webhook.site',
                        external_id: 'My Connection',
                        external_id_label: 'Connection Name',
                        health: {
                          is_healthy: true,
                          last_checked_at: '2024-07-18T21:16:51.511+00:00',
                          health_message: 'Healthy',
                        },
                        configuration: {
                          'Health Check URL': 'https://example.com/health',
                          'Allowed Hostnames': 'webhook.site',
                          'Health Check Method': 'GET',
                          'Redacted Authentication Headers': 'x-api-key: ****',
                        },
                        secrets: null,
                        teams: [],
                        apps: [],
                        html_url:
                          'https://subdomain.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
                        self: 'https://api.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
                        created_at: '2024-06-18T18:41:27.1+00:00',
                        created_by: {
                          id: 'P7F68N8',
                          type: 'user_reference',
                          summary: 'John Smith',
                          html_url: 'https://subdomain.pagerduty.com/users/P7F68N8',
                          self: 'https://api.pagerduty.com/users/P7F68N8',
                        },
                      },
                    ],
                    limit: 10,
                    next_cursor: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PagerDuty'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'listWorkflowIntegrationConnectionsByIntegration',
      summary: 'List Workflow Integration Connections',
      description:
        'List all Workflow Integration Connections for a specific Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      responses: {
        '200': {
          description: 'A paginated list of Workflow Integration Connections.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = CursorPaginationSchema
                    const M1 = Schema.Struct({
                      connections: Schema.Array(WorkflowIntegrationConnectionSchema),
                      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      next_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    connections: [
                      {
                        id: '5a8e88bb-2acd-4035-8f02-163c10f917b8',
                        type: 'workflow_integration_connection',
                        integration_id: 'http-api',
                        name: 'My Connection',
                        service_url: 'https://webhook.site',
                        external_id: 'My Connection',
                        external_id_label: 'Connection Name',
                        is_default: 'true,',
                        health: {
                          is_healthy: true,
                          last_checked_at: '2024-07-18T21:16:51.511+00:00',
                          health_message: 'Healthy',
                        },
                        configuration: {
                          'Health Check URL': 'https://example.com/health',
                          'Allowed Hostnames': 'webhook.site',
                          'Health Check Method': 'GET',
                          'Redacted Authentication Headers': 'x-api-key: ****',
                        },
                        secrets: null,
                        teams: [],
                        html_url:
                          'https://subdomain.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
                        self: 'https://api.pagerduty.com/workflows/integrations/http-api/connections/5a8e88bb-2acd-4035-8f02-163c10f917b8',
                        created_at: '2024-06-18T18:41:27.1+00:00',
                        created_by: {
                          id: 'P7F68N8',
                          type: 'user_reference',
                          summary: 'John Smith',
                          html_url: 'https://subdomain.pagerduty.com/users/P7F68N8',
                          self: 'https://api.pagerduty.com/users/P7F68N8',
                        },
                      },
                    ],
                    limit: 10,
                    next_cursor: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PagerDuty'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/integrations/:integration_id/connections',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'createWorkflowIntegrationConnection',
      summary: 'Create Workflow Integration Connection',
      description:
        'Create a new Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      responses: {
        '201': {
          description: 'The Workflow Integration Connection that was created.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowIntegrationConnectionSchema)),
              examples: {
                response: { $ref: '#/components/examples/WorkflowIntegrationConnectionExample' },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
          ),
          integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({ description: 'The name given to the connection' }),
          service_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'The scopes that this connection has access to',
              }),
            ),
          ),
          is_default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Struct({
              is_healthy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the connection is healthy',
                  readOnly: true,
                }),
              ),
              health_message: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                }),
              ),
              last_checked_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The timestamp of the last health check',
                  readOnly: true,
                }),
              ),
            }).annotate({ readOnly: true }),
          ),
          configuration: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            }),
          ),
          secrets: Schema.Struct({}).annotate({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
          teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the team' }),
                ),
                type: Schema.optionalKey(Schema.Literal('team_reference')),
              }),
            ).annotate({
              description: 'The teams whose managers are allowed to use or edit this connection',
            }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                app_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the app' }),
                ),
                type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
              }),
            ).annotate({ description: 'The app IDs for this connection' }),
          ),
        }).annotate({ description: 'Create a new connection for a Workflow Integration' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections/:id',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'getWorkflowIntegrationConnection',
      summary: 'Get Workflow Integration Connection',
      description:
        'Get details about a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      responses: {
        '200': {
          description: 'The Workflow Integration Connection requested.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowIntegrationConnectionSchema)),
              examples: {
                response: { $ref: '#/components/examples/WorkflowIntegrationConnectionExample' },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workflows/integrations/:integration_id/connections/:id',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'deleteWorkflowIntegrationConnection',
      summary: 'Delete Workflow Integration Connection',
      description:
        'Delete a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      responses: {
        '204': { description: 'The Workflow Integration Connection was deleted successfully.' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    describeRoute({
      tags: ['Workflow Integrations'],
      operationId: 'updateWorkflowIntegrationConnection',
      summary: 'Update Workflow Integration Connection',
      description:
        'Update an existing Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      responses: {
        '200': {
          description: 'The updated Workflow Integration Connection.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowIntegrationConnectionSchema)),
              examples: {
                response: { $ref: '#/components/examples/WorkflowIntegrationConnectionExample' },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
          ),
          integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({ description: 'The name given to the connection' }),
          service_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'The scopes that this connection has access to',
              }),
            ),
          ),
          is_default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Struct({
              is_healthy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the connection is healthy',
                  readOnly: true,
                }),
              ),
              health_message: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                }),
              ),
              last_checked_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The timestamp of the last health check',
                  readOnly: true,
                }),
              ),
            }).annotate({ readOnly: true }),
          ),
          configuration: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            }),
          ),
          secrets: Schema.Struct({}).annotate({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
          teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the team' }),
                ),
                type: Schema.optionalKey(Schema.Literal('team_reference')),
              }),
            ).annotate({
              description: 'The teams whose managers are allowed to use or edit this connection',
            }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                app_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the app' }),
                ),
                type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
              }),
            ).annotate({ description: 'The app IDs for this connection' }),
          ),
        }).annotate({ description: 'Update a connection for a Workflow Integration' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
