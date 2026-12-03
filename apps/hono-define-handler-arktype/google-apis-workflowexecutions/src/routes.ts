import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancelExecutionRequestSchema = type({}).describe(
  'Request for the CancelExecution method.',
)

export type CancelExecutionRequest = typeof CancelExecutionRequestSchema.infer

export const PositionSchema = type({
  'column?': type('string').describe(
    'The source code column position (of the line) the current instruction was generated from.',
  ),
  'length?': type('string').describe(
    'The number of bytes of source code making up this stack trace element.',
  ),
  'line?': type('string').describe(
    'The source code line number the current instruction was generated from.',
  ),
}).describe(
  'Position contains source position information about the stack trace element such as line number, column number and length of the code block in bytes.',
)

export type Position = typeof PositionSchema.infer

export const StackTraceElementSchema = type({
  'position?': PositionSchema.describe(
    'The source position information of the stack trace element.',
  ),
  'routine?': type('string').describe('The routine where the error occurred.'),
  'step?': type('string').describe('The step the error occurred at.'),
}).describe('A single stack element (frame) where an error occurred.')

export type StackTraceElement = typeof StackTraceElementSchema.infer

export const StackTraceSchema = type({
  'elements?': type(StackTraceElementSchema).array().describe('An array of stack elements.'),
}).describe('A collection of stack elements (frames) where an error occurred.')

export type StackTrace = typeof StackTraceSchema.infer

export const ErrorSchema = type({
  'context?': type('string').describe('Human-readable stack trace string.'),
  'payload?': type('string').describe(
    'Error message and data returned represented as a JSON string.',
  ),
  'stackTrace?': StackTraceSchema.describe(
    'Stack trace with detailed information of where error was generated.',
  ),
}).describe('Error describes why the execution was abnormally terminated.')

export type Error = typeof ErrorSchema.infer

export const StepSchema = type({
  'routine?': type('string').describe('Name of a routine within the workflow.'),
  'step?': type('string').describe('Name of a step within the routine.'),
}).describe('Represents a step of the workflow this execution is running.')

export type Step = typeof StepSchema.infer

export const StatusSchema = type({
  'currentSteps?': type(StepSchema)
    .array()
    .describe(
      'A list of currently executing or last executed step names for the workflow execution currently running. If the workflow has succeeded or failed, this is the last attempted or executed step. Presently, if the current step is inside a subworkflow, the list only includes that step. In the future, the list will contain items for each step in the call stack, starting with the outermost step in the `main` subworkflow, and ending with the most deeply nested step.',
    ),
}).describe('Represents the current status of this execution.')

export type Status = typeof StatusSchema.infer

export const ExecutionSchema = type({
  'argument?': type('string').describe(
    'Input parameters of the execution represented as a JSON string. The size limit is 32KB. *Note*: If you are using the REST API directly to run your workflow, you must escape any JSON string value of `argument`. Example: `\'{"argument":"{\\"firstName\\":\\"FIRST\\",\\"lastName\\":\\"LAST\\"}"}\'`',
  ),
  'callLogLevel?': type(
    "'CALL_LOG_LEVEL_UNSPECIFIED' | 'LOG_ALL_CALLS' | 'LOG_ERRORS_ONLY'",
  ).describe('The call logging level associated to this execution.'),
  'endTime?': type('string').describe(
    'Output only. Marks the end of execution, successful or not.',
  ),
  'error?': ErrorSchema.describe(
    "Output only. The error which caused the execution to finish prematurely. The value is only present if the execution's state is `FAILED` or `CANCELLED`.",
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the execution. Format: projects/{project}/locations/{location}/workflows/{workflow}/executions/{execution}',
  ),
  'result?': type('string').describe(
    "Output only. Output of the execution represented as a JSON string. The value can only be present if the execution's state is `SUCCEEDED`.",
  ),
  'startTime?': type('string').describe('Output only. Marks the beginning of execution.'),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'").describe(
    'Output only. Current state of the execution.',
  ),
  'status?': StatusSchema.describe(
    'Output only. Status tracks the current steps and progress data of this execution.',
  ),
  'workflowRevisionId?': type('string').describe(
    'Output only. Revision of the workflow this execution is using.',
  ),
}).describe(
  'A running instance of a [Workflow](/workflows/docs/reference/rest/v1beta/projects.locations.workflows).',
)

export type Execution = typeof ExecutionSchema.infer

export const ListExecutionsResponseSchema = type({
  'executions?': type(ExecutionSchema).array().describe('The executions which match the request.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
}).describe('Response for the ListExecutions method.')

export type ListExecutionsResponse = typeof ListExecutionsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const getV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'view?': "'EXECUTION_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ExecutionSchema['~standard'] },
})

export const postV1betaNameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelExecutionRequestSchema['~standard'] },
  response: { '~standard': ExecutionSchema['~standard'] },
})

export const getV1betaParentExecutionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'EXECUTION_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ListExecutionsResponseSchema['~standard'] },
})

export const postV1betaParentExecutionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExecutionSchema['~standard'] },
  response: { '~standard': ExecutionSchema['~standard'] },
})
