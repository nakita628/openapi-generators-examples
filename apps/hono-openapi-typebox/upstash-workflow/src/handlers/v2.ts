import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  DLQBulkActionCreatedSchema,
  DLQMultipleIdsRequestSchema,
  DLQMultipleWorkflowResponseSchema,
  FlowControlKeySchema,
  SigningKeysSchema,
  WorkflowDLQMessageSchema,
  WaiterSchema,
  NotifyResponseSchema,
  WorkflowRunSchema,
  BulkActionSchema,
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

export const v2Handler = new Hono()
  .post(
    '/v2/trigger/:workflowUrl',
    describeRoute({
      tags: ['Runs'],
      summary: 'Trigger Workflow Run',
      description: 'Start a new workflow run.',
      responses: {
        '200': {
          description: 'Workflow triggered successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    workflowRunId: Type.Optional(
                      Type.String({ description: 'The ID of the triggered workflow run.' }),
                    ),
                    workflowCreatedAt: Type.Optional(
                      Type.Number({
                        description: 'The timestamp when the workflow run was created.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workflowUrl: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-workflow-runid': Type.Optional(Type.String()),
          'upstash-forward-*': Type.Optional(Type.String()),
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(
            Type.String({ examples: ['50s', '1d10h30m', '10h', '1d'] }),
          ),
          'upstash-not-before': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
          'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch/trigger',
    describeRoute({
      tags: ['Runs'],
      summary: 'Batch Trigger Workflow Runs',
      description: 'Start multiple workflow runs in a single request.',
      responses: {
        '201': {
          description: 'Workflow runs triggered successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      workflowRunId: Type.Optional(
                        Type.String({ description: 'The ID of the triggered workflow run.' }),
                      ),
                      workflowCreatedAt: Type.Optional(
                        Type.Integer({
                          description:
                            'The unix timestamp in milliseconds when the workflow run was created.',
                        }),
                      ),
                      deduplicated: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            destination: Type.String({ description: 'The URL of the workflow to trigger.' }),
            body: Type.Optional(
              Type.String({
                description:
                  'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
              }),
            ),
            headers: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description:
                  'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs/:workflowRunId',
    describeRoute({
      tags: ['Runs'],
      summary: 'Cancel Workflow Run',
      description: 'Cancel an ongoing workflow run.',
      responses: {
        '200': { description: 'Workflow run cancelled successfully' },
        '404': { description: 'A workflow run is not found with the given id.' },
        '500': { description: 'An unexpected error occured.' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workflowRunId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs',
    describeRoute({
      summary: 'Bulk Cancel Workflow Runs',
      description: 'Cancel all matching workflow runs.',
      tags: ['Runs'],
      responses: {
        '200': {
          description: 'Workflow runs cancelled, or the bulk action is created when `async=true`.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    cancelled: Type.Optional(
                      Type.Integer({
                        description:
                          'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
                      }),
                    ),
                    actionId: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '412': {
          description:
            'Too many bulk actions are in progress. Up to 1000 bulk actions can be in progress at the same time.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': {
          description:
            'The bulk action did not finish within one minute. It keeps running in the background and can be tracked via `GET /v2/workflows/bulkActions`.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workflowRunIds: Type.Optional(Type.Array(Type.String())),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowUrlExactMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
          label: Type.Optional(Type.Array(Type.String())),
          host: Type.Optional(Type.Array(Type.String())),
          path: Type.Optional(Type.Array(Type.String())),
          async: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .post(
    '/v2/messages/:messageId/retry',
    describeRoute({
      tags: ['Runs'],
      summary: 'Retry a Step Now',
      description: 'Execute a workflow step that is waiting for its next retry immediately',
      responses: {
        '200': { description: 'The step is scheduled for immediate execution.' },
        '400': {
          description: 'The message id is invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Step not found, or the step is not waiting for a retry.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ messageId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions',
    describeRoute({
      summary: 'List Bulk Actions',
      description: 'List all created bulk actions',
      tags: ['Bulk Actions'],
      responses: {
        '200': {
          description: 'List of bulk actions',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    bulkActions: Type.Optional(Type.Array(BulkActionSchema)),
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid `count`, `cursor` or `state`',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('FINISHED')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions/:actionId',
    describeRoute({
      summary: 'Get a Bulk Action',
      description: 'Retrieve the details and progress of a bulk action',
      tags: ['Bulk Actions'],
      responses: {
        '200': {
          description: 'Bulk action details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkActionSchema)) },
          },
        },
        '404': {
          description: 'Bulk action not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ actionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/logs',
    describeRoute({
      tags: ['Logs'],
      summary: 'List Workflow Run Logs',
      description:
        'List and filter workflow runs with their state, completed and in-progress steps, and step details.',
      responses: {
        '200': {
          description: 'Workflow logs retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'Pagination cursor for the next page. Empty if no more results.',
                      }),
                    ),
                    runs: Type.Optional(
                      Type.Array(WorkflowRunSchema, {
                        description: 'Array of complete workflow runs with all steps and metadata.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad Request - Invalid parameters (e.g., invalid cursor, state, or groupBy value)',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': {
          description: 'Too Many Requests - Rate limit exceeded',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          workflowUrl: Type.Optional(Type.String()),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowRuns: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          trimBody: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.String()),
          callerIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/dlq',
    describeRoute({
      tags: ['DLQ'],
      summary: 'List Failed Workflow Runs',
      description:
        'List and paginate through all failed workflow runs currently in the DLQ.\n\nFailed workflows end up in the DLQ after exhausting all retry attempts. You can filter,\npaginate, and inspect these failures to understand what went wrong and decide whether to\nresume, restart, or delete them.\n',
      responses: {
        '200': {
          description: 'List of failed workflow runs',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'Pagination cursor for the next page. Empty if no more results.',
                      }),
                    ),
                    messages: Type.Optional(
                      Type.Array(WorkflowDLQMessageSchema, {
                        description: 'Array of failed workflow messages.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          failureFunctionState: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Delete Sync Bulk',
      description:
        'Delete multiple failed workflow runs from the DLQ.\n\nWhen a workflow run fails, it is moved to the DLQ. You can manually remove a failed workflow run from the DLQ using this endpoint. This is useful for cleaning up failed runs that you no longer wish to retry or analyze.\n',
      responses: {
        '200': {
          description: 'Workflows deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    deleted: Type.Optional(
                      Type.Integer({
                        description: 'The number of workflow runs that were deleted.',
                      }),
                    ),
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'Pagination cursor for the next batch, when more results remain.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          failureFunctionState: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/bulk',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Delete Async Bulk',
      description:
        'Create a bulk action that deletes every failed workflow run matching the query filters.',
      responses: {
        '200': {
          description:
            'The background action was created or an identical in-progress action was returned.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DLQBulkActionCreatedSchema)),
            },
          },
        },
        '412': {
          description: 'Too many bulk actions are already in progress.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          failureFunctionState: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/bulk',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Resume Async Bulk',
      description:
        'Create a bulk action that resumes every failed workflow run matching the query filters. Omit all filters to resume the entire Workflow DLQ.',
      responses: {
        '200': {
          description:
            'The background action was created or an identical in-progress action was returned.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DLQBulkActionCreatedSchema)),
            },
          },
        },
        '412': {
          description: 'Too many bulk actions are already in progress.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          failureFunctionState: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/bulk',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Restart Async Bulk',
      description:
        'Create a bulk action that restarts every failed workflow run matching the query filters.',
      responses: {
        '200': {
          description:
            'The background action was created or an identical in-progress action was returned.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DLQBulkActionCreatedSchema)),
            },
          },
        },
        '412': {
          description: 'Too many bulk actions are already in progress.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          failureFunctionState: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/multi',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Delete Multiple IDs',
      description:
        'Delete only the supplied DLQ entries. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters.',
      responses: {
        '200': {
          description: 'The specified DLQ entries were deleted.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    deleted: Type.Integer({ description: 'Number of DLQ entries deleted.' }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The ID list is empty or contains an invalid DLQ ID.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ dlqIds: Type.Optional(Type.Array(Type.String(), { minItems: 1 })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(DLQMultipleIdsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/dlq/:dlqId',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Get Failed Workflow Run',
      description: 'Get details of a specific failed workflow run from the DLQ.\n',
      responses: {
        '200': {
          description: 'Failed workflow run details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WorkflowDLQMessageSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid DLQ ID',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'DLQ message not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/:dlqId',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Delete Single ID',
      description:
        'Delete a specific failed workflow run from the DLQ.\n\nUse this endpoint to remove a workflow from the DLQ after you have addressed the issue\nor determined that the workflow should not be retried.\n',
      responses: {
        '200': { description: 'Workflow deleted successfully' },
        '400': {
          description: 'Bad Request - Invalid DLQ ID',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': { description: 'DLQ message not found' },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/multi',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Resume Multiple IDs',
      description:
        'Resume the supplied failed Workflow runs from their failed steps. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters. Non-Workflow DLQ entries are skipped.',
      responses: {
        '200': {
          description: 'The specified failed Workflow runs were resumed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DLQMultipleWorkflowResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The ID list is empty or contains an invalid DLQ ID.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'A DLQ entry was not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ dlqIds: Type.Optional(Type.Array(Type.String(), { minItems: 1 })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DLQMultipleIdsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/:dlqId',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Resume Single ID',
      description:
        'Resume a failed workflow run from the DLQ at the step where it failed, without re-running completed steps.',
      responses: {
        '200': {
          description: 'Workflow resumed successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    workflowRunId: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
                      }),
                    ),
                    workflowCreatedAt: Type.Optional(
                      Type.Integer({
                        description:
                          'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "Bad Request - Invalid DLQ ID, not a workflow message, or workflow doesn't support resume",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'DLQ message not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Resume Sync Bulk',
      description:
        "When a workflow run fails, it's automatically moved to the DLQ (Dead Letter Queue) where it can be analyzed and resumed. \n  The resume feature allows you to continue a failed workflow run from exactly where it failed, without re-executing successfully completed steps.\n\n  This is particularly useful for long-running workflows where you don't want to lose progress from successful steps when a single step fails.\n\n  When a workflow is resumed, it continues execution from the last failed step. A new workflow run ID is generated,\n  but the workflow maintains the state and results from previously completed steps.\n\n  This request processes one page and returns a cursor for the next page. For all matching runs in a bulk action, use [Async Bulk](/workflow/api-reference/dlq/resume/resume-bulk-action).\n  <Note>\n    You can make changes to the workflow code as long as these changes come after the failed steps. \n    However, making changes before the failed step will break the code and is not allowed.\n\n    For more details, check out [Handle workflow route code changes](/workflow/howto/changes) page.\n  </Note>\n",
      responses: {
        '200': {
          description: 'Workflows resumed successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    workflowRuns: Type.Optional(
                      Type.Array(
                        Type.Object({
                          workflowRunId: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
                            }),
                          ),
                          workflowCreatedAt: Type.Optional(
                            Type.Integer({
                              description:
                                'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
                            }),
                          ),
                        }),
                        { description: 'Array of resumed workflow runs.' },
                      ),
                    ),
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Some DLQ messages were not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          failureFunctionState: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/multi',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Restart Multiple IDs',
      description:
        'Restart the supplied failed Workflow runs from their first steps. Provide at least one `dlqId` in the JSON body or, if the body is empty, in the query string. A JSON body takes precedence over query parameters. Non-Workflow DLQ entries are skipped.',
      responses: {
        '200': {
          description: 'The specified failed Workflow runs were restarted.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DLQMultipleWorkflowResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The ID list is empty or contains an invalid DLQ ID.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'A DLQ entry was not found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ dlqIds: Type.Optional(Type.Array(Type.String(), { minItems: 1 })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DLQMultipleIdsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/:dlqId',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Restart Single ID',
      description:
        'Restart a failed workflow run from the DLQ. The workflow will start from the beginning.\n\nUnlike resume, which continues from where the workflow failed, restart executes the entire workflow\nfrom the first step. A new workflow run ID is generated and all steps will be executed again.\n',
      responses: {
        '200': {
          description: 'Workflow restarted successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    workflowRunId: Type.Optional(
                      Type.String({
                        description:
                          'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
                      }),
                    ),
                    workflowCreatedAt: Type.Optional(
                      Type.Integer({
                        description:
                          'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "Bad Request - Invalid DLQ ID, not a workflow message, or workflow doesn't support restart",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'DLQ message not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Restart Sync Bulk',
      description:
        'Restart multiple failed workflow runs from the DLQ. Each workflow will start from the beginning.\n\nUnlike resume, which continues from where workflows failed, restart executes the entire workflows\nfrom the first step. New workflow run IDs are generated and all steps will be executed again.\n\nA maximum of 50 workflow runs can be restarted per request. If more runs are available, a cursor is returned, which can be used in subsequent requests to continue the operation. When no cursor is returned, all entries have been processed.\nEach restarted workflow run is assigned a new random Run ID.\nFor all matching runs in a bulk action, use [Async Bulk](/workflow/api-reference/dlq/restart/restart-bulk-action).\nTo restart specific entries, use [Multiple IDs](/workflow/api-reference/dlq/restart/restart-list-of-ids).\n',
      responses: {
        '200': {
          description: 'Workflows restarted successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    workflowRuns: Type.Optional(
                      Type.Array(
                        Type.Object({
                          workflowRunId: Type.Optional(
                            Type.String({
                              description:
                                'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
                            }),
                          ),
                          workflowCreatedAt: Type.Optional(
                            Type.Integer({
                              description:
                                'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
                            }),
                          ),
                        }),
                        { description: 'Array of restarted workflow runs.' },
                      ),
                    ),
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Some DLQ messages were not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fromDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          toDate: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          workflowUrl: Type.Optional(Type.Array(Type.String())),
          workflowRunId: Type.Optional(Type.String()),
          workflowCreatedAt: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?\\d+$' }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.Array(Type.String())),
          failureFunctionState: Type.Optional(Type.Array(Type.String())),
          callerIp: Type.Optional(Type.Array(Type.String())),
          flowControlKey: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upstash-retries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'upstash-delay': Type.Optional(Type.String()),
          'upstash-retry-delay': Type.Optional(Type.String()),
          'upstash-flow-control-key': Type.Optional(Type.String()),
          'upstash-flow-control-value': Type.Optional(Type.String()),
          'upstash-label': Type.Optional(Type.String()),
          'upstash-failure-callback': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/callback/:dlqId',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Retry Failure Callback',
      responses: {
        '200': {
          description: 'Failure callback retried successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    workflowRunId: Type.Optional(
                      Type.String({ description: 'The ID of the workflow run.' }),
                    ),
                    workflowCreatedAt: Type.Optional(
                      Type.Integer({
                        description:
                          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "Bad Request. Workflow doesn't have a failed callback, callback is already in-progress, succeeded, or was canceled",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'DLQ message not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/callback/:dlqId',
    describeRoute({
      tags: ['DLQ'],
      summary: 'Cancel In-Progress Failure Callback',
      responses: {
        '302': { description: 'Failure callback canceled successfully' },
        '400': {
          description:
            'Bad Request - No in-progress failure callback to cancel, or callback information is invalid',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Failure callback not found or message not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dlqId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/flowControl',
    describeRoute({
      summary: 'List Flow Control Keys',
      description: 'List all Flow Control keys',
      tags: ['Flow Control'],
      responses: {
        '200': {
          description: 'Flow control keys retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FlowControlKeySchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/flowControl/:flowControlKey',
    describeRoute({
      summary: 'Get Flow Control Key',
      description: 'Get details of a specific Flow Control key',
      tags: ['Flow Control'],
      responses: {
        '200': {
          description: 'Flow control key details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlowControlKeySchema)) },
          },
        },
        '404': {
          description: 'Flow Control key not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    describeRoute({
      summary: 'Pause Flow Control Key',
      description: 'Pauses the delivery of messages associated with a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key has been paused.' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    describeRoute({
      summary: 'Resume Flow Control Key',
      description: 'Resumes the delivery of messages associated with a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key has been resumed.' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    describeRoute({
      summary: 'Pin Configuration for Flow Control Key',
      description: 'Pins a processing configuration for a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key configuration has been pinned.' },
        '400': {
          description:
            'Bad request. Returned when the flow-control key is not provided, or when the parallelism, rate or period values are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parallelism: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rate: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          period: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    describeRoute({
      summary: 'Unpin Configuration for Flow Control Key',
      description: 'Removes the pinned configuration for a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The flow-control key configuration is pinned' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parallelism: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    describeRoute({
      summary: 'Reset Rate for Flow Control Key',
      description: 'Resets the rate configuration state for a specific flow-control key.',
      tags: ['Flow Control'],
      responses: {
        '200': { description: 'The rate state for the flow-control key has been reset.' },
        '400': {
          description: 'Bad request. Returned when the flow-control key is not provided.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal server error. Returned when an unexpected error occurs.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/globalParallelism',
    describeRoute({
      summary: 'Get Global Parallelism',
      description: 'Returns the current global parallelism usage across all flow control keys',
      tags: ['Flow Control'],
      responses: {
        '200': {
          description: 'Global parallelism info retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    parallelismMax: Type.Optional(
                      Type.Integer({ description: 'The configured maximum global parallelism' }),
                    ),
                    parallelismCount: Type.Optional(
                      Type.Integer({
                        description: 'The current number of messages running globally in parallel',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/keys',
    describeRoute({
      summary: 'Get Signing Keys',
      description: 'Retrieve your current and next signing keys',
      tags: ['Signing Keys'],
      responses: {
        '200': {
          description: 'Signing keys retrieved successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SigningKeysSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/keys/rotate',
    describeRoute({
      tags: ['Flow Control'],
      summary: 'Get Flow Control Key',
      description:
        'Get details of a specific Flow Control key.\n\nFlow Control keys are used to manage concurrency and rate limiting for workflow steps.\nThis endpoint returns the current waitlist size for the specified flow control key,\nwhich indicates how many workflow steps are currently waiting due to flow control constraints.\n',
      responses: {
        '200': {
          description: 'Flow control key details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlowControlKeySchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Flow Control key not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowControlKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/keys/rotate',
    describeRoute({
      summary: 'Rotate Signing Keys',
      description: 'Rotate your signing keys',
      tags: ['Signing Keys'],
      responses: {
        '200': {
          description: 'Keys rotated successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SigningKeysSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/notify/:eventId',
    describeRoute({
      tags: ['Notify'],
      summary: 'Notify Event',
      description:
        'Notify an event to all waiters listening for that event ID.\n\nThis endpoint broadcasts an event to all active waiters that are waiting for the specified event.\nEach waiting workflow step receives the event data and continues execution.\n\n**Important:** This is an "unsafe notify" operation - if there are no active waiters when the\nnotification is sent, the event is lost and will not be delivered later. For guaranteed delivery\nwithin a specific workflow run, use the `/v2/notify/{workflowRunId}/{eventId}` endpoint instead.\n',
      responses: {
        '201': {
          description: 'Event notification sent successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(NotifyResponseSchema, {
                    description: 'Array of notification results, one for each notified waiter.',
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid event ID',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': {
          description: 'Rate Limit Exceeded',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/notify/:workflowRunId/:eventId',
    describeRoute({
      tags: ['Notify'],
      summary: 'Notify Workflow Run Event',
      description:
        'Notify an event to a specific workflow run\'s waiters.\n\nThis endpoint sends an event notification to waiters within a specific workflow run.\nUnlike the general notify endpoint, this uses a "safe notify" mechanism that guarantees\ndelivery even if no waiter is currently active.\n\n**Safe Notify Behavior:**\n- If a waiter is currently active, it receives the notification immediately\n- If no waiter is active, the notification is saved in the database\n- When a waiter becomes active later, it will consume the saved notification\n- This ensures events are never lost due to timing issues\n',
      responses: {
        '201': {
          description: 'Event notification sent or saved successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotifyResponseSchema)) },
          },
        },
        '400': {
          description: 'Bad Request - Invalid workflow run ID or event ID',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': {
          description: 'Rate Limit Exceeded',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workflowRunId: Type.String(), eventId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/waiters/:eventId',
    describeRoute({
      tags: ['Notify'],
      summary: 'List Waiters',
      description:
        'List all active waiters for a specific event ID.\n\nReturns information about all workflow runs that are currently waiting for the specified event.\n',
      responses: {
        '200': {
          description: 'List of active waiters',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(WaiterSchema, {
                    description: 'Array of waiters currently listening for this event.',
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request - Invalid event ID',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Internal Server Error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
