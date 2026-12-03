import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FlowRunWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _409ConflictResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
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

export const flowRunsHandler = new Hono()
  .get(
    '/flow-runs',
    describeRoute({
      summary: 'List flow runs',
      description:
        'List flow runs that match the provided filters. If no filters are provided, all flow runs accessible by the authenticated user are returned.',
      tags: ['Workflow Flows'],
      operationId: 'listFlowRuns',
      responses: {
        '200': {
          description: 'List of flow runs',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FlowRunWithCursorSchema))),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          flowId: Type.Optional(Type.Array(Type.String())),
          status: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('pending'),
                  Type.Literal('running'),
                  Type.Literal('succeeded'),
                  Type.Literal('failed'),
                  Type.Literal('canceled'),
                  Type.Literal('paused'),
                  Type.Literal('suspended'),
                  Type.Literal('sleeping'),
                ],
                { description: 'The status of a flow run.' },
              ),
            ),
          ),
          ownerId: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs',
    describeRoute({
      summary: 'Start flow run',
      description:
        'Starts a run of the workflow flow with the provided slug, passing the provided input data.',
      tags: ['Workflow Flows'],
      operationId: 'startFlowRun',
      responses: {
        '202': {
          description: 'Flow run started',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
                    flowId: Type.String({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
                    status: Paths1flowRunsGetParameters4SchemaItems,
                    startedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          flow: Type.String({
            pattern: '\\S',
            description:
              'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            examples: ['my-workflow-slug/my-flow'],
          }),
          input: Type.Union(
            [
              Type.Array(Type.Any(), {
                description: 'Positional arguments passed to the flow function',
              }),
              Type.Record(Type.String(), Type.Any(), {
                description: 'Named parameters passed to the flow function as keyword arguments',
              }),
            ],
            {
              description:
                'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
            },
          ),
          idempotencyKey: Type.Optional(
            Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId',
    describeRoute({
      summary: 'Retrieve flow run',
      description: 'Retrieve the flow run with the provided ID, including its input and results.',
      tags: ['Workflow Flows'],
      operationId: 'getFlowRun',
      responses: {
        '200': {
          description: 'Flow run details',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
                    flowId: Type.String({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
                    status: Paths1flowRunsGetParameters4SchemaItems,
                    startedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    input:
                      Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
                    results: Type.Array(Type.Any()),
                    error: Type.Optional(
                      Type.String({ description: 'Error message if the flow run failed.' }),
                    ),
                    errorDetails: Type.Optional(
                      Type.Object({
                        code: Type.Union([
                          Type.Literal('flow_determinism_error'),
                          Type.Literal('flow_step_limit_exceeded'),
                          Type.Literal('flow_payload_too_large'),
                          Type.Literal('flow_history_too_large'),
                        ]),
                        message: Type.String(),
                        seq: Type.Optional(Type.Integer()),
                        subKey: Type.Optional(Type.String()),
                        flowAttempt: Type.Optional(Type.Integer()),
                        kind: Type.Optional(
                          Type.Union([
                            Type.Literal('input_hash'),
                            Type.Literal('type'),
                            Type.Literal('unknown_type'),
                          ]),
                        ),
                        expected: Type.Optional(Type.String()),
                        actual: Type.Optional(Type.String()),
                        limit: Type.Optional(Type.Integer()),
                        value: Type.Optional(Type.Integer()),
                      }),
                    ),
                    attempts: Type.Array(
                      Type.Object({
                        attempt: Type.Integer({ description: 'The 0-indexed attempt number.' }),
                        status: Paths1flowRunsGetParameters4SchemaItems,
                        startedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        error: Type.Optional(
                          Type.String({ description: 'Error message if the attempt failed.' }),
                        ),
                      }),
                      {
                        description:
                          "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
                      },
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowRunId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flow-runs/:flowRunId',
    describeRoute({
      summary: 'Cancel flow run',
      description: 'Cancel a running flow run with the provided ID.',
      tags: ['Workflow Flows'],
      operationId: 'cancelFlowRun',
      responses: {
        '204': { description: 'Flow run canceled' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ flowRunId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flow-runs/:flowRunId/signals/:channelName',
    describeRoute({
      summary: 'Deliver flow run signal',
      description:
        "Deliver a signal to an active flow run on the provided channel. The flow receives the signal's payload when it waits on that channel. Returns 404 if the flow run doesn't exist, and 409 if it has already finished.",
      tags: ['Workflow Flows'],
      operationId: 'deliverFlowRunSignal',
      responses: {
        '201': {
          description: 'Signal delivered',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    flowRunId: Type.String({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
                    channelName: Type.String({ examples: ['approval'] }),
                    id: Type.String({
                      description: 'The ID of the delivered signal.',
                      examples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channelName: Type.String({ pattern: '^[A-Za-z0-9 ._-]+$', minLength: 1, maxLength: 128 }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          payload: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flow-runs/:flowRunId/steps',
    describeRoute({
      summary: 'List flow run steps',
      description:
        'List the steps a flow run has recorded, in the order the flow started them. A page can hold fewer than `limit` steps and still have more after it, so page until `hasMore` is false.',
      tags: ['Workflow Flows'],
      operationId: 'listFlowRunSteps',
      responses: {
        '200': {
          description: 'Page of flow run steps',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    steps: Type.Array(
                      Type.Object({
                        seq: Type.Integer({
                          minimum: 0,
                          description:
                            "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
                        }),
                        stepKey: Type.String({ description: "The SDK's key for the step." }),
                        name: Type.Optional(
                          Type.String({
                            description:
                              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
                          }),
                        ),
                        type: Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
                        status:
                          Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                        startedAt: Type.String({ format: 'date-time' }),
                        completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        wakeAt: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description: 'For sleep steps, when the sleep ends.',
                          }),
                        ),
                        childTaskRunId: Type.Optional(
                          Type.String({
                            description:
                              'For detached steps, the ID of the task run the step started.',
                            examples: ['trn-d0hp8fs9c44c73a6f1qg'],
                          }),
                        ),
                      }),
                    ),
                    cursor: Type.Optional(
                      Type.String({
                        description:
                          'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
                      }),
                    ),
                    hasMore: Type.Boolean({
                      description: 'Whether another page of steps follows this one.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    '/flow-runs/:flowRunId/steps/:stepSeq',
    describeRoute({
      summary: 'Retrieve flow run step',
      description:
        'Retrieve a single step of a flow run, including its input, result and error. A sequence number can cover more than one step, so pass the `stepKey` the step listing reported to address one of those.',
      tags: ['Workflow Flows'],
      operationId: 'getFlowRunStep',
      responses: {
        '200': {
          description: 'Flow run step details',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    failedAttempts: Type.Optional(
                      Type.Array(
                        Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
                      ),
                    ),
                    seq: Type.Integer({
                      minimum: 0,
                      description:
                        "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
                    }),
                    stepKey: Type.String({ description: "The SDK's key for the step." }),
                    name: Type.Optional(
                      Type.String({
                        description:
                          "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
                      }),
                    ),
                    type: Type.Union(
                      [Type.Literal('inline'), Type.Literal('detached'), Type.Literal('sleep')],
                      {
                        description:
                          "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
                      },
                    ),
                    status: Type.Union(
                      [Type.Literal('running'), Type.Literal('succeeded'), Type.Literal('failed')],
                      {
                        description:
                          '`running` until the step records an outcome, then `succeeded` or `failed`.',
                      },
                    ),
                    startedAt: Type.String({ format: 'date-time' }),
                    completedAt: Type.Optional(Type.String({ format: 'date-time' })),
                    wakeAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'For sleep steps, when the sleep ends.',
                      }),
                    ),
                    childTaskRunId: Type.Optional(
                      Type.String({
                        description: 'For detached steps, the ID of the task run the step started.',
                        examples: ['trn-d0hp8fs9c44c73a6f1qg'],
                      }),
                    ),
                    input: Type.Optional(
                      Type.Any({
                        description:
                          "The step's input. For detached steps, the input of the child task run.",
                      }),
                    ),
                    result: Type.Optional(
                      Type.Union([
                        Type.Any({
                          description:
                            "The step's result. Present only when the step succeeded; null when the step returned no value.",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    error: Type.Optional(
                      Type.String({ description: 'Error message if the step failed.' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stepSeq: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          stepKey: Type.Optional(Type.String()),
          includeAttempts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt',
    describeRoute({
      summary: 'Retrieve recorded failed step attempt',
      tags: ['Workflow Flows'],
      operationId: 'getFlowRunStepAttempt',
      responses: {
        '200': {
          description: 'Flow run step details',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      attempt: Type.Integer({ minimum: 0, maximum: 4294967295 }),
                      flowAttempt: Type.Integer({ minimum: 0, maximum: 4294967295 }),
                      startedAt: Type.String({ format: 'date-time' }),
                      completedAt: Type.String({ format: 'date-time' }),
                      retryAt: Type.Optional(Type.String({ format: 'date-time' })),
                    }),
                    Type.Object({ error: Type.String() }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          attempt: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 4294967295,
              () => 'must be <= 4294967295',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
