import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  session_configurations: type(
                    type({
                      type: type("'mobile' | 'web'").describe(
                        'The session configuration type (mobile or web)',
                      ),
                      absolute_session_ttl: type(
                        'number.integer >= 600 & number.integer <= 18144000',
                      ).describe('Absolute session time to live in seconds'),
                      idle_session_ttl: type(
                        'number.integer >= 60 & number.integer <= 86400',
                      ).describe('Idle session time to live in seconds'),
                    }),
                  ).array(),
                }),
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
    validator('query', type({ 'type?': "'mobile' | 'web'" })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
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
                type({
                  session_configurations: type(
                    type({
                      type: type("'mobile' | 'web'").describe(
                        'The session configuration type (mobile or web)',
                      ),
                      absolute_session_ttl: type(
                        'number.integer >= 600 & number.integer <= 18144000',
                      ).describe('Absolute session time to live in seconds'),
                      idle_session_ttl: type(
                        'number.integer >= 60 & number.integer <= 86400',
                      ).describe('Idle session time to live in seconds'),
                    }),
                  ).array(),
                }),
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
    validator('query', type({ type: "'mobile' | 'web'" })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator(
      'json',
      type({
        session_configuration: type({
          absolute_session_ttl: type('number.integer >= 600 & number.integer <= 18144000').describe(
            'Absolute session time to live in seconds',
          ),
          idle_session_ttl: type('number.integer >= 60 & number.integer <= 15552000').describe(
            'Idle session time to live in seconds',
          ),
        }),
      }),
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
    validator('query', type({ type: "'mobile' | 'web'" })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
