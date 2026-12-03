import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const CancelExecutionRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for the CancelExecution method.',
})

export type CancelExecutionRequest = Schema.Schema.Type<typeof CancelExecutionRequestSchema>

export const PositionSchema = Schema.Struct({
  column: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source code column position (of the line) the current instruction was generated from.',
    }),
  ),
  length: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of bytes of source code making up this stack trace element.',
    }),
  ),
  line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source code line number the current instruction was generated from.',
    }),
  ),
}).annotate({
  description:
    'Position contains source position information about the stack trace element such as line number, column number and length of the code block in bytes.',
})

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const StackTraceElementSchema = Schema.Struct({
  position: Schema.optionalKey(
    PositionSchema.annotate({
      description: 'The source position information of the stack trace element.',
    }),
  ),
  routine: Schema.optionalKey(
    Schema.String.annotate({ description: 'The routine where the error occurred.' }),
  ),
  step: Schema.optionalKey(
    Schema.String.annotate({ description: 'The step the error occurred at.' }),
  ),
}).annotate({ description: 'A single stack element (frame) where an error occurred.' })

export type StackTraceElement = Schema.Schema.Type<typeof StackTraceElementSchema>

export const StackTraceSchema = Schema.Struct({
  elements: Schema.optionalKey(
    Schema.Array(StackTraceElementSchema).annotate({ description: 'An array of stack elements.' }),
  ),
}).annotate({ description: 'A collection of stack elements (frames) where an error occurred.' })

export type StackTrace = Schema.Schema.Type<typeof StackTraceSchema>

export const ErrorSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable stack trace string.' }),
  ),
  payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message and data returned represented as a JSON string.',
    }),
  ),
  stackTrace: Schema.optionalKey(
    StackTraceSchema.annotate({
      description: 'Stack trace with detailed information of where error was generated.',
    }),
  ),
}).annotate({ description: 'Error describes why the execution was abnormally terminated.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const StepSchema = Schema.Struct({
  routine: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a routine within the workflow.' }),
  ),
  step: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of a step within the routine.' }),
  ),
}).annotate({ description: 'Represents a step of the workflow this execution is running.' })

export type Step = Schema.Schema.Type<typeof StepSchema>

export const StatusSchema = Schema.Struct({
  currentSteps: Schema.optionalKey(
    Schema.Array(StepSchema).annotate({
      description:
        'A list of currently executing or last executed step names for the workflow execution currently running. If the workflow has succeeded or failed, this is the last attempted or executed step. Presently, if the current step is inside a subworkflow, the list only includes that step. In the future, the list will contain items for each step in the call stack, starting with the outermost step in the `main` subworkflow, and ending with the most deeply nested step.',
    }),
  ),
}).annotate({ description: 'Represents the current status of this execution.' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const ExecutionSchema = Schema.Struct({
  argument: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input parameters of the execution represented as a JSON string. The size limit is 32KB. *Note*: If you are using the REST API directly to run your workflow, you must escape any JSON string value of `argument`. Example: `\'{"argument":"{\\"firstName\\":\\"FIRST\\",\\"lastName\\":\\"LAST\\"}"}\'`',
    }),
  ),
  callLogLevel: Schema.optionalKey(
    Schema.Literals(['CALL_LOG_LEVEL_UNSPECIFIED', 'LOG_ALL_CALLS', 'LOG_ERRORS_ONLY']).annotate({
      description: 'The call logging level associated to this execution.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Marks the end of execution, successful or not.',
      readOnly: true,
    }),
  ),
  error: Schema.optionalKey(
    ErrorSchema.annotate({
      description:
        "Output only. The error which caused the execution to finish prematurely. The value is only present if the execution's state is `FAILED` or `CANCELLED`.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the execution. Format: projects/{project}/locations/{location}/workflows/{workflow}/executions/{execution}',
      readOnly: true,
    }),
  ),
  result: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Output of the execution represented as a JSON string. The value can only be present if the execution's state is `SUCCEEDED`.",
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Marks the beginning of execution.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'SUCCEEDED', 'FAILED', 'CANCELLED']).annotate({
      description: 'Output only. Current state of the execution.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'Output only. Status tracks the current steps and progress data of this execution.',
      readOnly: true,
    }),
  ),
  workflowRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Revision of the workflow this execution is using.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A running instance of a [Workflow](/workflows/docs/reference/rest/v1beta/projects.locations.workflows).',
})

export type Execution = Schema.Schema.Type<typeof ExecutionSchema>

export const ListExecutionsResponseSchema = Schema.Struct({
  executions: Schema.optionalKey(
    Schema.Array(ExecutionSchema).annotate({
      description: 'The executions which match the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response for the ListExecutions method.' })

export type ListExecutionsResponse = Schema.Schema.Type<typeof ListExecutionsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExecutionSchema),
})

export const postV1betaNameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(ExecutionSchema),
})

export const getV1betaParentExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListExecutionsResponseSchema),
})

export const postV1betaParentExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExecutionSchema),
  response: Schema.toStandardSchemaV1(ExecutionSchema),
})
