import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
  Logs200ResponseResponse,
  LogsValues200ResponseResponse,
} from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    describeRoute({
      summary: 'List logs',
      description:
        'List logs matching the provided filters. Logs are paginated by start and end timestamps.\nThere are more logs to fetch if `hasMore` is true in the response. Provide the `nextStartTime`\nand `nextEndTime` timestamps as the `startTime` and `endTime` query parameters to fetch the next page of logs.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
      operationId: 'list-logs',
      tags: ['Logs'],
      responses: {
        '200': Logs200ResponseResponse,
        '400': {
          description:
            "Bad request. The error body's optional `code` field identifies\nspecific failures that clients can handle machine-readably.\n\nError codes:\n- `multiple_regions`: the project's or environment's resources\n  are in more than one region; provide `region` to query one\n- `too_many_resources`: the project or environment has more\n  resources than a single query supports; provide `resource`\n  to narrow the query\n",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        ownerId: 'string',
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': "'forward' | 'backward'",
        'resource?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'project?': 'string',
        'environment?': 'string',
        'region?': 'string',
        'instance?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'host?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statusCode?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'method?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'task?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'taskRun?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sandbox?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'build?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'level?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'text?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/subscribe',
    describeRoute({
      summary: 'Subscribe to new logs',
      description:
        'Open a websocket connection to subscribe to logs matching the provided filters. Logs are streamed in real-time as they are generated.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
      operationId: 'subscribe-logs',
      tags: ['Logs'],
      responses: {
        '101': {
          description:
            'The connection has been upgraded to a websocket. The server will send log messages as they are generated in the format defined below.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: type('string').describe('A unique ID of the log entry'),
                  message: type('string').describe('The message of the log entry'),
                  timestamp: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The timestamp of the log entry'),
                  labels: type(
                    type({
                      name: type(
                        "'resource' | 'instance' | 'host' | 'statusCode' | 'method' | 'level' | 'workflowService' | 'workflowVeresion' | 'task' | 'taskRun' | 'sandbox' | 'build' | 'type' | 'text' | 'path' | 'blocked'",
                      ).describe('The name of the log label'),
                      value: type('string').describe('The value of the log label'),
                    }).describe('A log label'),
                  ).array(),
                }).describe('A log entry with metadata'),
              ),
            },
          },
        },
        '400': {
          description:
            "Bad request. The error body's optional `code` field identifies\nspecific failures that clients can handle machine-readably.\n\nError codes:\n- `multiple_regions`: the project's or environment's resources\n  are in more than one region; provide `region` to query one\n- `too_many_resources`: the project or environment has more\n  resources than a single query supports; provide `resource`\n  to narrow the query\n",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        ownerId: 'string',
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/values',
    describeRoute({
      summary: 'List log label values',
      description:
        'List all values for a given log label in the logs matching the provided filters.',
      operationId: 'list-logs-values',
      tags: ['Logs'],
      responses: {
        '200': LogsValues200ResponseResponse,
        '400': {
          description:
            "Bad request. The error body's optional `code` field identifies\nspecific failures that clients can handle machine-readably.\n\nError codes:\n- `multiple_regions`: the project's or environment's resources\n  are in more than one region; provide `region` to query one\n- `too_many_resources`: the project or environment has more\n  resources than a single query supports; provide `resource`\n  to narrow the query\n",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        ownerId: 'string',
        label: "'instance' | 'host' | 'statusCode' | 'method' | 'level' | 'type'",
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/streams/owner/:ownerId',
    describeRoute({
      summary: 'Retrieve log stream',
      description: 'Returns log stream information for the specified workspace.',
      operationId: 'get-owner-log-stream',
      tags: ['Logs'],
      responses: {
        '200': {
          description: 'Owner log stream setting',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'ownerId?': type('string').describe('The ID of the owner.'),
                  'endpoint?': type('string').describe('The endpoint to stream logs to.'),
                  'preview?':
                    Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
                }).describe('Owner log stream settings'),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/streams/owner/:ownerId',
    describeRoute({
      summary: 'Update log stream',
      description:
        'Updates log stream information for the specified workspace. All logs for resources owned by this workspace will be sent to this log stream unless overridden by individual resources.',
      operationId: 'update-owner-log-stream',
      tags: ['Logs'],
      responses: {
        '200': { $ref: '#/paths/~1logs~1streams~1owner~1{ownerId}/get/responses/200' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ ownerId: 'string' })),
    validator(
      'json',
      type({
        'endpoint?': type('string').describe('The endpoint to stream logs to.'),
        'token?': type('string').describe('The optional token to authenticate the log stream.'),
        preview: type("'send' | 'drop'").describe('Whether to send logs or drop them.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/streams/owner/:ownerId',
    describeRoute({
      summary: 'Delete log stream',
      description: 'Removes the log stream for the specified workspace.',
      operationId: 'delete-owner-log-stream',
      tags: ['Logs'],
      responses: {
        '204': { description: 'Log stream setting deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ ownerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/streams/resource',
    describeRoute({
      summary: 'List log stream overrides',
      description:
        "Lists log stream overrides for the provided workspace that match the provided filters. These overrides take precedence over the workspace's default log stream.",
      operationId: 'list-resource-log-streams',
      tags: ['Logs'],
      responses: {
        '200': {
          description: 'Resource log stream override',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
                ).array(),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'logStreamId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'resourceId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'setting?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'send' | 'drop'").describe('Whether to send logs or drop them.')).array(),
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/streams/resource/:resourceId',
    describeRoute({
      summary: 'Retrieve log stream override',
      description:
        "Returns log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
      operationId: 'get-resource-log-stream',
      tags: ['Logs'],
      responses: {
        '200': {
          description: 'Resource log stream override',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'resourceId?': type('string').describe('The ID of the resource.'),
                  'endpoint?': type('string').describe(
                    'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
                  ),
                  'setting?': Paths1logs1streams1resourceGetParameters3SchemaItems,
                }).describe('Resource log stream overrides'),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ resourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/streams/resource/:resourceId',
    describeRoute({
      summary: 'Update log stream override',
      description:
        "Updates log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
      operationId: 'update-resource-log-stream',
      tags: ['Logs'],
      responses: {
        '200': { $ref: '#/paths/~1logs~1streams~1resource~1{resourceId}/get/responses/200' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ resourceId: 'string' })),
    validator(
      'json',
      type({
        'endpoint?':
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
        'token?':
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
        setting: Paths1logs1streams1resourceGetParameters3SchemaItems,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/streams/resource/:resourceId',
    describeRoute({
      summary: 'Delete log stream override',
      description:
        "Removes the log stream override for the specified resource. After deletion, the resource will use the workspace's default log stream setting.",
      operationId: 'delete-resource-log-stream',
      tags: ['Logs'],
      responses: {
        '204': { description: 'Log stream setting deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ resourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
