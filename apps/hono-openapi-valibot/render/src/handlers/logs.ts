import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ownerId: v.string(),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
          ),
        ),
        direction: v.optional(v.picklist(['forward', 'backward']), 'backward'),
        resource: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        project: v.optional(v.string()),
        environment: v.optional(v.string()),
        region: v.optional(v.string()),
        instance: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        statusCode: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        method: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        task: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        taskRun: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sandbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        build: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
                v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('A unique ID of the log entry')),
                    message: v.pipe(v.string(), v.description('The message of the log entry')),
                    timestamp: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The timestamp of the log entry'),
                    ),
                    labels: v.array(
                      v.pipe(
                        v.object({
                          name: v.pipe(
                            v.picklist([
                              'resource',
                              'instance',
                              'host',
                              'statusCode',
                              'method',
                              'level',
                              'workflowService',
                              'workflowVeresion',
                              'task',
                              'taskRun',
                              'sandbox',
                              'build',
                              'type',
                              'text',
                              'path',
                              'blocked',
                            ]),
                            v.description('The name of the log label'),
                          ),
                          value: v.pipe(v.string(), v.description('The value of the log label')),
                        }),
                        v.description('A log label'),
                      ),
                    ),
                  }),
                  v.description('A log entry with metadata'),
                ),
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
      v.object({
        ownerId: v.string(),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
      v.object({
        ownerId: v.string(),
        label: v.picklist(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:15:30Z'] }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2021-06-17T08:30:30Z'] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
                v.pipe(
                  v.partial(
                    v.object({
                      ownerId: v.pipe(v.string(), v.description('The ID of the owner.')),
                      endpoint: v.pipe(
                        v.string(),
                        v.description('The endpoint to stream logs to.'),
                      ),
                      preview: v.lazy(
                        () =>
                          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
                      ),
                    }),
                  ),
                  v.description('Owner log stream settings'),
                ),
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
    validator('param', v.object({ ownerId: v.string() })),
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
    validator('param', v.object({ ownerId: v.string() })),
    validator(
      'json',
      v.object({
        endpoint: v.optional(v.pipe(v.string(), v.description('The endpoint to stream logs to.'))),
        token: v.optional(
          v.pipe(v.string(), v.description('The optional token to authenticate the log stream.')),
        ),
        preview: v.pipe(
          v.picklist(['send', 'drop']),
          v.description('Whether to send logs or drop them.'),
        ),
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
    validator('param', v.object({ ownerId: v.string() })),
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
                v.array(
                  Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
                ),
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
      v.object({
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        logStreamId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        setting: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist(['send', 'drop']),
                v.description('Whether to send logs or drop them.'),
              ),
            ),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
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
                v.pipe(
                  v.partial(
                    v.object({
                      resourceId: v.pipe(v.string(), v.description('The ID of the resource.')),
                      endpoint: v.pipe(
                        v.string(),
                        v.description(
                          'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
                        ),
                      ),
                      setting: v.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
                    }),
                  ),
                  v.description('Resource log stream overrides'),
                ),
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
    validator('param', v.object({ resourceId: v.string() })),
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
    validator('param', v.object({ resourceId: v.string() })),
    validator(
      'json',
      v.object({
        endpoint: v.optional(
          v.lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
          ),
        ),
        token: v.optional(
          v.lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
          ),
        ),
        setting: v.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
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
    validator('param', v.object({ resourceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
