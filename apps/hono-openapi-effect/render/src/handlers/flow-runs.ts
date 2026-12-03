import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FlowRunWithCursorSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          flowId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'pending',
                    'running',
                    'succeeded',
                    'failed',
                    'canceled',
                    'paused',
                    'suspended',
                    'sleeping',
                  ]).annotate({ description: 'The status of a flow run.' }),
                ),
              ),
            ),
          ),
          ownerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.annotate({
                      jsonSchemaExamples: ['frn-d0hp8fs9c44c73a6f1qg'],
                    }),
                    flowId: Schema.String.annotate({
                      jsonSchemaExamples: ['flw-d0hp8fs9c44c73a6f1qg'],
                    }),
                    status: Schema.suspend(() => Paths1flowRunsGetParameters4SchemaItems),
                    startedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    completedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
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
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description:
              'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
            jsonSchemaExamples: ['my-workflow-slug/my-flow'],
          }),
          input: Schema.Union([
            Schema.Array(Schema.Unknown).annotate({
              description: 'Positional arguments passed to the flow function',
            }),
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Named parameters passed to the flow function as keyword arguments',
            }),
          ]).annotate({
            description:
              'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
          }),
          idempotencyKey: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.annotate({
                      jsonSchemaExamples: ['frn-d0hp8fs9c44c73a6f1qg'],
                    }),
                    flowId: Schema.String.annotate({
                      jsonSchemaExamples: ['flw-d0hp8fs9c44c73a6f1qg'],
                    }),
                    status: Schema.suspend(() => Paths1flowRunsGetParameters4SchemaItems),
                    startedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    completedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    input: Schema.suspend(
                      () =>
                        Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
                    ),
                    results: Schema.Array(Schema.Unknown),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Error message if the flow run failed.',
                      }),
                    ),
                    errorDetails: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.Literals([
                          'flow_determinism_error',
                          'flow_step_limit_exceeded',
                          'flow_payload_too_large',
                          'flow_history_too_large',
                        ]),
                        message: Schema.String,
                        seq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        subKey: Schema.optionalKey(Schema.String),
                        flowAttempt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        kind: Schema.optionalKey(
                          Schema.Literals(['input_hash', 'type', 'unknown_type']),
                        ),
                        expected: Schema.optionalKey(Schema.String),
                        actual: Schema.optionalKey(Schema.String),
                        limit: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                        value: Schema.optionalKey(
                          Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                        ),
                      }),
                    ),
                    attempts: Schema.Array(
                      Schema.Struct({
                        attempt: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The 0-indexed attempt number.',
                        }),
                        status: Schema.suspend(() => Paths1flowRunsGetParameters4SchemaItems),
                        startedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        completedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        error: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Error message if the attempt failed.',
                          }),
                        ),
                      }),
                    ).annotate({
                      description:
                        "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowRunId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ flowRunId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    flowRunId: Schema.String.annotate({
                      jsonSchemaExamples: ['frn-d0hp8fs9c44c73a6f1qg'],
                    }),
                    channelName: Schema.String.annotate({ jsonSchemaExamples: ['approval'] }),
                    id: Schema.String.annotate({
                      description: 'The ID of the delivered signal.',
                      jsonSchemaExamples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelName: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9 ._-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    steps: Schema.Array(
                      Schema.Struct({
                        seq: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({
                          description:
                            "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
                        }),
                        stepKey: Schema.String.annotate({
                          description: "The SDK's key for the step.",
                        }),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
                          }),
                        ),
                        type: Schema.suspend(
                          () =>
                            Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
                        ),
                        status: Schema.suspend(
                          () =>
                            Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                        ),
                        startedAt: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        completedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        wakeAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'For sleep steps, when the sleep ends.' }),
                        ),
                        childTaskRunId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'For detached steps, the ID of the task run the step started.',
                            jsonSchemaExamples: ['trn-d0hp8fs9c44c73a6f1qg'],
                          }),
                        ),
                      }),
                    ),
                    cursor: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
                      }),
                    ),
                    hasMore: Schema.Boolean.annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    failedAttempts: Schema.optionalKey(
                      Schema.Array(
                        Schema.suspend(
                          () =>
                            Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
                        ),
                      ),
                    ),
                    seq: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0),
                    ).annotate({
                      description:
                        "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
                    }),
                    stepKey: Schema.String.annotate({ description: "The SDK's key for the step." }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
                      }),
                    ),
                    type: Schema.Literals(['inline', 'detached', 'sleep']).annotate({
                      description:
                        "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
                    }),
                    status: Schema.Literals(['running', 'succeeded', 'failed']).annotate({
                      description:
                        '`running` until the step records an outcome, then `succeeded` or `failed`.',
                    }),
                    startedAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    completedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    wakeAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'For sleep steps, when the sleep ends.' }),
                    ),
                    childTaskRunId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'For detached steps, the ID of the task run the step started.',
                        jsonSchemaExamples: ['trn-d0hp8fs9c44c73a6f1qg'],
                      }),
                    ),
                    input: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          "The step's input. For detached steps, the input of the child task run.",
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.NullOr(Schema.Unknown).annotate({
                        description:
                          "The step's result. Present only when the step succeeded; null when the step returned no value.",
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Error message if the step failed.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepSeq: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepKey: Schema.optionalKey(Schema.String),
          includeAttempts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      attempt: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                          Schema.isLessThanOrEqualToBigInt(4294967295n),
                        ),
                      flowAttempt: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                          Schema.isLessThanOrEqualToBigInt(4294967295n),
                        ),
                      startedAt: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      completedAt: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      retryAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    }).fields,
                    ...Schema.Struct({ error: Schema.String }).fields,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attempt: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(4294967295n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
