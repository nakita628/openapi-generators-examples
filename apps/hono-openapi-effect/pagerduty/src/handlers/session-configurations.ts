import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const sessionConfigurationsHandler = new Hono()
  .get(
    '/session_configurations',
    describeRoute({
      operationId: 'getSessionConfigurations',
      summary: "Get an account's session configurations",
      description:
        'Retrieves session configurations for a PagerDuty account. Returns an array containing\nthe requested configurations. If a specific type is requested, the array contains one item.\nIf no type is specified, the array contains all available configurations (mobile and web).\nIf no configurations exist, a 404 Not Found error will be returned.\n\nA Session Configuration needs to be created before it can be retrieved and used.\n\nScoped OAuth requires: `session_configurations.read`\n',
      tags: ['Session Configurations'],
      responses: {
        '200': {
          description: 'Session Configurations retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    session_configurations: Schema.Array(
                      Schema.Struct({
                        type: Schema.Literals(['mobile', 'web']).annotate({
                          description: 'The session configuration type (mobile or web)',
                          jsonSchemaExamples: ['web'],
                        }),
                        absolute_session_ttl: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(600),
                          Schema.isLessThanOrEqualTo(18144000),
                        ).annotate({
                          description: 'Absolute session time to live in seconds',
                          jsonSchemaExamples: [3600],
                        }),
                        idle_session_ttl: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(60),
                          Schema.isLessThanOrEqualTo(86400),
                        ).annotate({
                          description: 'Idle session time to live in seconds',
                          jsonSchemaExamples: [1800],
                        }),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Session Configurations Example',
                  value: {
                    session_configurations: [
                      { type: 'web', absolute_session_ttl: 3600, idle_session_ttl: 600 },
                      { type: 'mobile', absolute_session_ttl: 7200, idle_session_ttl: 1200 },
                    ],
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
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['mobile', 'web'])) }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/session_configurations',
    describeRoute({
      summary: "Configure an account's session configurations",
      operationId: 'updateSessionConfigurations',
      description:
        'Creates or updates session configurations for a PagerDuty Account. The configurations will take effect immediately for new sessions, while existing sessions for the specified `types` are immediately revoked.\n\nScoped OAuth requires: `session_configurations.write`\n',
      tags: ['Session Configurations'],
      responses: {
        '200': {
          description: 'Session Configurations updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    session_configurations: Schema.Array(
                      Schema.Struct({
                        type: Schema.Literals(['mobile', 'web']).annotate({
                          description: 'The session configuration type (mobile or web)',
                          jsonSchemaExamples: ['web'],
                        }),
                        absolute_session_ttl: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(600),
                          Schema.isLessThanOrEqualTo(18144000),
                        ).annotate({
                          description: 'Absolute session time to live in seconds',
                          jsonSchemaExamples: [3600],
                        }),
                        idle_session_ttl: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(60),
                          Schema.isLessThanOrEqualTo(86400),
                        ).annotate({
                          description: 'Idle session time to live in seconds',
                          jsonSchemaExamples: [1800],
                        }),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Put Session Configurations Example',
                  value: {
                    session_configurations: [
                      { type: 'web', absolute_session_ttl: 3600, idle_session_ttl: 600 },
                      { type: 'mobile', absolute_session_ttl: 7200, idle_session_ttl: 1200 },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['mobile', 'web']) })),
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
          session_configuration: Schema.Struct({
            absolute_session_ttl: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(600),
              Schema.isLessThanOrEqualTo(18144000),
            ).annotate({
              description: 'Absolute session time to live in seconds',
              jsonSchemaExamples: [3600],
            }),
            idle_session_ttl: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(60),
              Schema.isLessThanOrEqualTo(15552000),
            ).annotate({
              description: 'Idle session time to live in seconds',
              jsonSchemaExamples: [600],
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session_configurations',
    describeRoute({
      summary: "Delete an account's session configurations.",
      operationId: 'deleteSessionConfigurations',
      description:
        "Deletes the session configurations for a PagerDuty account that was previously set.\nThe type parameter is required and specifies which configurations to delete.\nA single type ('mobile' or 'web') or comma-separated list may be passed in.\n\nScoped OAuth requires: `session_configurations.write`\n",
      tags: ['Session Configurations'],
      responses: {
        '204': { description: 'Session Configurations deleted successfully' },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['mobile', 'web']) })),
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
    (c) => { throw new Error('Not implemented') },
  )
