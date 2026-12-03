import { t } from 'elysia'

export const CancelExecutionRequestSchema = t.Object(
  {},
  { description: 'Request for the CancelExecution method.' },
)

export const PositionSchema = t.Object(
  {
    column: t.Optional(
      t.String({
        description:
          'The source code column position (of the line) the current instruction was generated from.',
      }),
    ),
    length: t.Optional(
      t.String({
        description: 'The number of bytes of source code making up this stack trace element.',
      }),
    ),
    line: t.Optional(
      t.String({
        description: 'The source code line number the current instruction was generated from.',
      }),
    ),
  },
  {
    description:
      'Position contains source position information about the stack trace element such as line number, column number and length of the code block in bytes.',
  },
)

export const StackTraceElementSchema = t.Object(
  {
    position: t.Optional(PositionSchema),
    routine: t.Optional(t.String({ description: 'The routine where the error occurred.' })),
    step: t.Optional(t.String({ description: 'The step the error occurred at.' })),
  },
  { description: 'A single stack element (frame) where an error occurred.' },
)

export const StackTraceSchema = t.Object(
  {
    elements: t.Optional(
      t.Array(StackTraceElementSchema, { description: 'An array of stack elements.' }),
    ),
  },
  { description: 'A collection of stack elements (frames) where an error occurred.' },
)

export const ErrorSchema = t.Object(
  {
    context: t.Optional(t.String({ description: 'Human-readable stack trace string.' })),
    payload: t.Optional(
      t.String({ description: 'Error message and data returned represented as a JSON string.' }),
    ),
    stackTrace: t.Optional(StackTraceSchema),
  },
  { description: 'Error describes why the execution was abnormally terminated.' },
)

export const StepSchema = t.Object(
  {
    routine: t.Optional(t.String({ description: 'Name of a routine within the workflow.' })),
    step: t.Optional(t.String({ description: 'Name of a step within the routine.' })),
  },
  { description: 'Represents a step of the workflow this execution is running.' },
)

export const StatusSchema = t.Object(
  {
    currentSteps: t.Optional(
      t.Array(StepSchema, {
        description:
          'A list of currently executing or last executed step names for the workflow execution currently running. If the workflow has succeeded or failed, this is the last attempted or executed step. Presently, if the current step is inside a subworkflow, the list only includes that step. In the future, the list will contain items for each step in the call stack, starting with the outermost step in the `main` subworkflow, and ending with the most deeply nested step.',
      }),
    ),
  },
  { description: 'Represents the current status of this execution.' },
)

export const ExecutionSchema = t.Object(
  {
    argument: t.Optional(
      t.String({
        description:
          'Input parameters of the execution represented as a JSON string. The size limit is 32KB. *Note*: If you are using the REST API directly to run your workflow, you must escape any JSON string value of `argument`. Example: `\'{"argument":"{\\"firstName\\":\\"FIRST\\",\\"lastName\\":\\"LAST\\"}"}\'`',
      }),
    ),
    callLogLevel: t.Optional(
      t.UnionEnum(['CALL_LOG_LEVEL_UNSPECIFIED', 'LOG_ALL_CALLS', 'LOG_ERRORS_ONLY'], {
        description: 'The call logging level associated to this execution.',
        default: undefined,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Marks the end of execution, successful or not.',
        readOnly: true,
      }),
    ),
    error: t.ReadonlyOptional(ErrorSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the execution. Format: projects/{project}/locations/{location}/workflows/{workflow}/executions/{execution}',
        readOnly: true,
      }),
    ),
    result: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Output of the execution represented as a JSON string. The value can only be present if the execution's state is `SUCCEEDED`.",
        readOnly: true,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Marks the beginning of execution.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'SUCCEEDED', 'FAILED', 'CANCELLED'], {
        description: 'Output only. Current state of the execution.',
        readOnly: true,
        default: undefined,
      }),
    ),
    status: t.ReadonlyOptional(StatusSchema),
    workflowRevisionId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Revision of the workflow this execution is using.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A running instance of a [Workflow](/workflows/docs/reference/rest/v1beta/projects.locations.workflows).',
  },
)

export const ListExecutionsResponseSchema = t.Object(
  {
    executions: t.Optional(
      t.Array(ExecutionSchema, { description: 'The executions which match the request.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response for the ListExecutions method.' },
)
