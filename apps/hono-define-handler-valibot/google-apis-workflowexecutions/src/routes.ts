import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CancelExecutionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the CancelExecution method.'),
)

export type CancelExecutionRequest = v.InferOutput<typeof CancelExecutionRequestSchema>

export const PositionSchema = v.pipe(
  v.partial(
    v.object({
      column: v.pipe(
        v.string(),
        v.description(
          'The source code column position (of the line) the current instruction was generated from.',
        ),
      ),
      length: v.pipe(
        v.string(),
        v.description('The number of bytes of source code making up this stack trace element.'),
      ),
      line: v.pipe(
        v.string(),
        v.description('The source code line number the current instruction was generated from.'),
      ),
    }),
  ),
  v.description(
    'Position contains source position information about the stack trace element such as line number, column number and length of the code block in bytes.',
  ),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const StackTraceElementSchema = v.pipe(
  v.partial(
    v.object({
      position: v.pipe(
        PositionSchema,
        v.description('The source position information of the stack trace element.'),
      ),
      routine: v.pipe(v.string(), v.description('The routine where the error occurred.')),
      step: v.pipe(v.string(), v.description('The step the error occurred at.')),
    }),
  ),
  v.description('A single stack element (frame) where an error occurred.'),
)

export type StackTraceElement = v.InferOutput<typeof StackTraceElementSchema>

export const StackTraceSchema = v.pipe(
  v.partial(
    v.object({
      elements: v.pipe(
        v.array(StackTraceElementSchema),
        v.description('An array of stack elements.'),
      ),
    }),
  ),
  v.description('A collection of stack elements (frames) where an error occurred.'),
)

export type StackTrace = v.InferOutput<typeof StackTraceSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(v.string(), v.description('Human-readable stack trace string.')),
      payload: v.pipe(
        v.string(),
        v.description('Error message and data returned represented as a JSON string.'),
      ),
      stackTrace: v.pipe(
        StackTraceSchema,
        v.description('Stack trace with detailed information of where error was generated.'),
      ),
    }),
  ),
  v.description('Error describes why the execution was abnormally terminated.'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const StepSchema = v.pipe(
  v.partial(
    v.object({
      routine: v.pipe(v.string(), v.description('Name of a routine within the workflow.')),
      step: v.pipe(v.string(), v.description('Name of a step within the routine.')),
    }),
  ),
  v.description('Represents a step of the workflow this execution is running.'),
)

export type Step = v.InferOutput<typeof StepSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      currentSteps: v.pipe(
        v.array(StepSchema),
        v.description(
          'A list of currently executing or last executed step names for the workflow execution currently running. If the workflow has succeeded or failed, this is the last attempted or executed step. Presently, if the current step is inside a subworkflow, the list only includes that step. In the future, the list will contain items for each step in the call stack, starting with the outermost step in the `main` subworkflow, and ending with the most deeply nested step.',
        ),
      ),
    }),
  ),
  v.description('Represents the current status of this execution.'),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const ExecutionSchema = v.pipe(
  v.partial(
    v.object({
      argument: v.pipe(
        v.string(),
        v.description(
          'Input parameters of the execution represented as a JSON string. The size limit is 32KB. *Note*: If you are using the REST API directly to run your workflow, you must escape any JSON string value of `argument`. Example: `\'{"argument":"{\\"firstName\\":\\"FIRST\\",\\"lastName\\":\\"LAST\\"}"}\'`',
        ),
      ),
      callLogLevel: v.pipe(
        v.picklist(['CALL_LOG_LEVEL_UNSPECIFIED', 'LOG_ALL_CALLS', 'LOG_ERRORS_ONLY']),
        v.description('The call logging level associated to this execution.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. Marks the end of execution, successful or not.'),
        v.metadata({ readOnly: true }),
      ),
      error: v.pipe(
        ErrorSchema,
        v.description(
          "Output only. The error which caused the execution to finish prematurely. The value is only present if the execution's state is `FAILED` or `CANCELLED`.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the execution. Format: projects/{project}/locations/{location}/workflows/{workflow}/executions/{execution}',
        ),
        v.metadata({ readOnly: true }),
      ),
      result: v.pipe(
        v.string(),
        v.description(
          "Output only. Output of the execution represented as a JSON string. The value can only be present if the execution's state is `SUCCEEDED`.",
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. Marks the beginning of execution.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'SUCCEEDED', 'FAILED', 'CANCELLED']),
        v.description('Output only. Current state of the execution.'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        StatusSchema,
        v.description(
          'Output only. Status tracks the current steps and progress data of this execution.',
        ),
        v.metadata({ readOnly: true }),
      ),
      workflowRevisionId: v.pipe(
        v.string(),
        v.description('Output only. Revision of the workflow this execution is using.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A running instance of a [Workflow](/workflows/docs/reference/rest/v1beta/projects.locations.workflows).',
  ),
)

export type Execution = v.InferOutput<typeof ExecutionSchema>

export const ListExecutionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      executions: v.pipe(
        v.array(ExecutionSchema),
        v.description('The executions which match the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response for the ListExecutions method.'),
)

export type ListExecutionsResponse = v.InferOutput<typeof ListExecutionsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ExecutionSchema,
})

export const postV1betaNameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelExecutionRequestSchema,
  response: ExecutionSchema,
})

export const getV1betaParentExecutionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ListExecutionsResponseSchema,
})

export const postV1betaParentExecutionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExecutionSchema,
  response: ExecutionSchema,
})
