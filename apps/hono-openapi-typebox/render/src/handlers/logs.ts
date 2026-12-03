import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.String(),
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('forward'), Type.Literal('backward')], {
              default: 'backward',
            }),
          ),
          resource: Type.Optional(Type.Array(Type.String())),
          project: Type.Optional(Type.String()),
          environment: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          instance: Type.Optional(Type.Array(Type.String())),
          host: Type.Optional(Type.Array(Type.String())),
          statusCode: Type.Optional(Type.Array(Type.String())),
          method: Type.Optional(Type.Array(Type.String())),
          task: Type.Optional(Type.Array(Type.String())),
          taskRun: Type.Optional(Type.Array(Type.String())),
          sandbox: Type.Optional(Type.Array(Type.String())),
          build: Type.Optional(Type.Array(Type.String())),
          level: Type.Optional(Type.Array(Type.String())),
          type: Type.Optional(Type.Array(Type.String())),
          text: Type.Optional(Type.Array(Type.String())),
          path: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String({ description: 'A unique ID of the log entry' }),
                      message: Type.String({ description: 'The message of the log entry' }),
                      timestamp: Type.String({
                        format: 'date-time',
                        description: 'The timestamp of the log entry',
                      }),
                      labels: Type.Array(
                        Type.Object(
                          {
                            name: Type.Union(
                              [
                                Type.Literal('resource'),
                                Type.Literal('instance'),
                                Type.Literal('host'),
                                Type.Literal('statusCode'),
                                Type.Literal('method'),
                                Type.Literal('level'),
                                Type.Literal('workflowService'),
                                Type.Literal('workflowVeresion'),
                                Type.Literal('task'),
                                Type.Literal('taskRun'),
                                Type.Literal('sandbox'),
                                Type.Literal('build'),
                                Type.Literal('type'),
                                Type.Literal('text'),
                                Type.Literal('path'),
                                Type.Literal('blocked'),
                              ],
                              { description: 'The name of the log label' },
                            ),
                            value: Type.String({ description: 'The value of the log label' }),
                          },
                          { description: 'A log label' },
                        ),
                      ),
                    },
                    { description: 'A log entry with metadata' },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "Bad request. The error body's optional `code` field identifies\nspecific failures that clients can handle machine-readably.\n\nError codes:\n- `multiple_regions`: the project's or environment's resources\n  are in more than one region; provide `region` to query one\n- `too_many_resources`: the project or environment has more\n  resources than a single query supports; provide `resource`\n  to narrow the query\n",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.String(),
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.String(),
          label: Type.Union([
            Type.Literal('instance'),
            Type.Literal('host'),
            Type.Literal('statusCode'),
            Type.Literal('method'),
            Type.Literal('level'),
            Type.Literal('type'),
          ]),
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ownerId: Type.Optional(Type.String({ description: 'The ID of the owner.' })),
                      endpoint: Type.Optional(
                        Type.String({ description: 'The endpoint to stream logs to.' }),
                      ),
                      preview: Type.Optional(
                        Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesPreview,
                      ),
                    },
                    { description: 'Owner log stream settings' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.Optional(Type.String({ description: 'The endpoint to stream logs to.' })),
          token: Type.Optional(
            Type.String({ description: 'The optional token to authenticate the log stream.' }),
          ),
          preview: Type.Union([Type.Literal('send'), Type.Literal('drop')], {
            description: 'Whether to send logs or drop them.',
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Paths1logs1streams1resource1ResourceIdGetResponses200ContentApplication1jsonSchema,
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.Array(Type.String())),
          logStreamId: Type.Optional(Type.Array(Type.String())),
          resourceId: Type.Optional(Type.Array(Type.String())),
          setting: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('send'), Type.Literal('drop')], {
                description: 'Whether to send logs or drop them.',
              }),
            ),
          ),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      resourceId: Type.Optional(
                        Type.String({ description: 'The ID of the resource.' }),
                      ),
                      endpoint: Type.Optional(
                        Type.String({
                          description:
                            'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
                        }),
                      ),
                      setting: Type.Optional(Paths1logs1streams1resourceGetParameters3SchemaItems),
                    },
                    { description: 'Resource log stream overrides' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ resourceId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ resourceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.Optional(
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
          ),
          token: Type.Optional(
            Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
          ),
          setting: Paths1logs1streams1resourceGetParameters3SchemaItems,
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ resourceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
