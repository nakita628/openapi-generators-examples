import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const CancelExecutionRequestSchema = Type.Object(
  {},
  { ref: 'CancelExecutionRequest', description: 'Request for the CancelExecution method.' },
)

export type CancelExecutionRequest = Static<typeof CancelExecutionRequestSchema>

export const PositionSchema = Type.Object(
  {
    column: Type.Optional(
      Type.String({
        description:
          'The source code column position (of the line) the current instruction was generated from.',
      }),
    ),
    length: Type.Optional(
      Type.String({
        description: 'The number of bytes of source code making up this stack trace element.',
      }),
    ),
    line: Type.Optional(
      Type.String({
        description: 'The source code line number the current instruction was generated from.',
      }),
    ),
  },
  {
    ref: 'Position',
    description:
      'Position contains source position information about the stack trace element such as line number, column number and length of the code block in bytes.',
  },
)

export type Position = Static<typeof PositionSchema>

export const StackTraceElementSchema = Type.Object(
  {
    position: Type.Optional(PositionSchema),
    routine: Type.Optional(Type.String({ description: 'The routine where the error occurred.' })),
    step: Type.Optional(Type.String({ description: 'The step the error occurred at.' })),
  },
  {
    ref: 'StackTraceElement',
    description: 'A single stack element (frame) where an error occurred.',
  },
)

export type StackTraceElement = Static<typeof StackTraceElementSchema>

export const StackTraceSchema = Type.Object(
  {
    elements: Type.Optional(
      Type.Array(StackTraceElementSchema, { description: 'An array of stack elements.' }),
    ),
  },
  {
    ref: 'StackTrace',
    description: 'A collection of stack elements (frames) where an error occurred.',
  },
)

export type StackTrace = Static<typeof StackTraceSchema>

export const ErrorSchema = Type.Object(
  {
    context: Type.Optional(Type.String({ description: 'Human-readable stack trace string.' })),
    payload: Type.Optional(
      Type.String({ description: 'Error message and data returned represented as a JSON string.' }),
    ),
    stackTrace: Type.Optional(StackTraceSchema),
  },
  { ref: 'Error', description: 'Error describes why the execution was abnormally terminated.' },
)

export type Error = Static<typeof ErrorSchema>

export const StepSchema = Type.Object(
  {
    routine: Type.Optional(Type.String({ description: 'Name of a routine within the workflow.' })),
    step: Type.Optional(Type.String({ description: 'Name of a step within the routine.' })),
  },
  { ref: 'Step', description: 'Represents a step of the workflow this execution is running.' },
)

export type Step = Static<typeof StepSchema>

export const StatusSchema = Type.Object(
  {
    currentSteps: Type.Optional(
      Type.Array(StepSchema, {
        description:
          'A list of currently executing or last executed step names for the workflow execution currently running. If the workflow has succeeded or failed, this is the last attempted or executed step. Presently, if the current step is inside a subworkflow, the list only includes that step. In the future, the list will contain items for each step in the call stack, starting with the outermost step in the `main` subworkflow, and ending with the most deeply nested step.',
      }),
    ),
  },
  { ref: 'Status', description: 'Represents the current status of this execution.' },
)

export type Status = Static<typeof StatusSchema>

export const ExecutionSchema = Type.Object(
  {
    argument: Type.Optional(
      Type.String({
        description:
          'Input parameters of the execution represented as a JSON string. The size limit is 32KB. *Note*: If you are using the REST API directly to run your workflow, you must escape any JSON string value of `argument`. Example: `\'{"argument":"{\\"firstName\\":\\"FIRST\\",\\"lastName\\":\\"LAST\\"}"}\'`',
      }),
    ),
    callLogLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CALL_LOG_LEVEL_UNSPECIFIED'),
          Type.Literal('LOG_ALL_CALLS'),
          Type.Literal('LOG_ERRORS_ONLY'),
        ],
        { description: 'The call logging level associated to this execution.' },
      ),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. Marks the end of execution, successful or not.',
        readOnly: true,
      }),
    ),
    error: Type.Optional(ErrorSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the execution. Format: projects/{project}/locations/{location}/workflows/{workflow}/executions/{execution}',
        readOnly: true,
      }),
    ),
    result: Type.Optional(
      Type.String({
        description:
          "Output only. Output of the execution represented as a JSON string. The value can only be present if the execution's state is `SUCCEEDED`.",
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. Marks the beginning of execution.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Output only. Current state of the execution.', readOnly: true },
      ),
    ),
    status: Type.Optional(StatusSchema),
    workflowRevisionId: Type.Optional(
      Type.String({
        description: 'Output only. Revision of the workflow this execution is using.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Execution',
    description:
      'A running instance of a [Workflow](/workflows/docs/reference/rest/v1beta/projects.locations.workflows).',
  },
)

export type Execution = Static<typeof ExecutionSchema>

export const ListExecutionsResponseSchema = Type.Object(
  {
    executions: Type.Optional(
      Type.Array(ExecutionSchema, { description: 'The executions which match the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { ref: 'ListExecutionsResponse', description: 'Response for the ListExecutions method.' },
)

export type ListExecutionsResponse = Static<typeof ListExecutionsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
