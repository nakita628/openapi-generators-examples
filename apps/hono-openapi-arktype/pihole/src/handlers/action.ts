import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    describeRoute({
      summary: 'Run gravity',
      tags: ['Actions'],
      operationId: 'action_gravity',
      description:
        "Update Pi-hole's adlists by running `pihole -g`. The output of the process is streamed with chunked encoding. Use the optional `color` query parameter to include ANSI color escape codes in the output. Only one run can be in progress at a time, a request while one is running is refused with 409.\n",
      responses: {
        '200': {
          description: 'OK',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'error?': type({
                      'key?': type('string').describe('Machine-readable error type'),
                      'message?': type('string').describe('Human-readable error message'),
                      'hint?': type('string | null').describe('No additional data available'),
                    }),
                  }).describe('Another gravity run is still in progress.\n'),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/restartdns',
    describeRoute({
      summary: 'Restart pihole-FTL',
      tags: ['Actions'],
      operationId: 'action_restartdns',
      description: 'Restarts the pihole-FTL service\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/flush/logs',
    describeRoute({
      summary: 'Flush the DNS logs',
      tags: ['Actions'],
      operationId: 'action_flushlogs',
      description:
        "Flushes the DNS logs. This includes emptying the DNS log file and purging the most recent 24 hours from both the database and FTL's internal memory.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/flush/arp',
    describeRoute({
      summary: 'Flush the network table',
      tags: ['Actions'],
      operationId: 'action_flusharp',
      deprecated: true,
      description:
        "Deprecated! Use '/action/flush/network' instead.\nFlushes the network table. This includes removing both all known devices and their associated addresses.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'status?': type('string').describe('Key indicating the status of the request'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'error?': type({
                    'key?': type('string').describe('Machine-readable error type'),
                    'message?': type('string').describe('Human-readable error message'),
                    'hint?': type('string | null').describe('No additional data available'),
                  }),
                }).describe('The request was valid, but the server is refusing the action.\n'),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/flush/network',
    describeRoute({
      summary: 'Flush the network table',
      tags: ['Actions'],
      operationId: 'action_flushnetwork',
      description:
        'Flushes the network table. This includes removing both all known devices and their associated addresses.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1action1flush1arpPostResponses403ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
