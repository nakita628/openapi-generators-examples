import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    session_configurations: Type.Array(
                      Type.Object({
                        type: Type.Union([Type.Literal('mobile'), Type.Literal('web')], {
                          description: 'The session configuration type (mobile or web)',
                          examples: ['web'],
                        }),
                        absolute_session_ttl: Type.Integer({
                          minimum: 600,
                          maximum: 18144000,
                          description: 'Absolute session time to live in seconds',
                          examples: [3600],
                        }),
                        idle_session_ttl: Type.Integer({
                          minimum: 60,
                          maximum: 86400,
                          description: 'Idle session time to live in seconds',
                          examples: [1800],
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('mobile'), Type.Literal('web')])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    session_configurations: Type.Array(
                      Type.Object({
                        type: Type.Union([Type.Literal('mobile'), Type.Literal('web')], {
                          description: 'The session configuration type (mobile or web)',
                          examples: ['web'],
                        }),
                        absolute_session_ttl: Type.Integer({
                          minimum: 600,
                          maximum: 18144000,
                          description: 'Absolute session time to live in seconds',
                          examples: [3600],
                        }),
                        idle_session_ttl: Type.Integer({
                          minimum: 60,
                          maximum: 86400,
                          description: 'Idle session time to live in seconds',
                          examples: [1800],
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
      toStandardSchemaV1(
        Type.Object({ type: Type.Union([Type.Literal('mobile'), Type.Literal('web')]) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          session_configuration: Type.Object({
            absolute_session_ttl: Type.Integer({
              minimum: 600,
              maximum: 18144000,
              description: 'Absolute session time to live in seconds',
              examples: [3600],
            }),
            idle_session_ttl: Type.Integer({
              minimum: 60,
              maximum: 15552000,
              description: 'Idle session time to live in seconds',
              examples: [600],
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
      toStandardSchemaV1(
        Type.Object({ type: Type.Union([Type.Literal('mobile'), Type.Literal('web')]) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
