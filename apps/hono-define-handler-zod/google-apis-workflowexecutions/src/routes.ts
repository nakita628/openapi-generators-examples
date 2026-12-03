import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelExecutionRequestSchema = z
  .object({})
  .meta({ description: 'Request for the CancelExecution method.' })

export type CancelExecutionRequest = z.infer<typeof CancelExecutionRequestSchema>

export const PositionSchema = z
  .object({
    column: z
      .string()
      .meta({
        description:
          'The source code column position (of the line) the current instruction was generated from.',
      })
      .exactOptional(),
    length: z
      .string()
      .meta({
        description: 'The number of bytes of source code making up this stack trace element.',
      })
      .exactOptional(),
    line: z
      .string()
      .meta({
        description: 'The source code line number the current instruction was generated from.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Position contains source position information about the stack trace element such as line number, column number and length of the code block in bytes.',
  })

export type Position = z.infer<typeof PositionSchema>

export const StackTraceElementSchema = z
  .object({
    position: PositionSchema.meta({
      description: 'The source position information of the stack trace element.',
    }).exactOptional(),
    routine: z
      .string()
      .meta({ description: 'The routine where the error occurred.' })
      .exactOptional(),
    step: z.string().meta({ description: 'The step the error occurred at.' }).exactOptional(),
  })
  .meta({ description: 'A single stack element (frame) where an error occurred.' })

export type StackTraceElement = z.infer<typeof StackTraceElementSchema>

export const StackTraceSchema = z
  .object({
    elements: z
      .array(StackTraceElementSchema)
      .meta({ description: 'An array of stack elements.' })
      .exactOptional(),
  })
  .meta({ description: 'A collection of stack elements (frames) where an error occurred.' })

export type StackTrace = z.infer<typeof StackTraceSchema>

export const ErrorSchema = z
  .object({
    context: z.string().meta({ description: 'Human-readable stack trace string.' }).exactOptional(),
    payload: z
      .string()
      .meta({ description: 'Error message and data returned represented as a JSON string.' })
      .exactOptional(),
    stackTrace: StackTraceSchema.meta({
      description: 'Stack trace with detailed information of where error was generated.',
    }).exactOptional(),
  })
  .meta({ description: 'Error describes why the execution was abnormally terminated.' })

export type Error = z.infer<typeof ErrorSchema>

export const StepSchema = z
  .object({
    routine: z
      .string()
      .meta({ description: 'Name of a routine within the workflow.' })
      .exactOptional(),
    step: z.string().meta({ description: 'Name of a step within the routine.' }).exactOptional(),
  })
  .meta({ description: 'Represents a step of the workflow this execution is running.' })

export type Step = z.infer<typeof StepSchema>

export const StatusSchema = z
  .object({
    currentSteps: z
      .array(StepSchema)
      .meta({
        description:
          'A list of currently executing or last executed step names for the workflow execution currently running. If the workflow has succeeded or failed, this is the last attempted or executed step. Presently, if the current step is inside a subworkflow, the list only includes that step. In the future, the list will contain items for each step in the call stack, starting with the outermost step in the `main` subworkflow, and ending with the most deeply nested step.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the current status of this execution.' })

export type Status = z.infer<typeof StatusSchema>

export const ExecutionSchema = z
  .object({
    argument: z
      .string()
      .meta({
        description:
          'Input parameters of the execution represented as a JSON string. The size limit is 32KB. *Note*: If you are using the REST API directly to run your workflow, you must escape any JSON string value of `argument`. Example: `\'{"argument":"{\\"firstName\\":\\"FIRST\\",\\"lastName\\":\\"LAST\\"}"}\'`',
      })
      .exactOptional(),
    callLogLevel: z
      .enum(['CALL_LOG_LEVEL_UNSPECIFIED', 'LOG_ALL_CALLS', 'LOG_ERRORS_ONLY'])
      .meta({ description: 'The call logging level associated to this execution.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. Marks the end of execution, successful or not.',
        readOnly: true,
      })
      .exactOptional(),
    error: ErrorSchema.meta({
      description:
        "Output only. The error which caused the execution to finish prematurely. The value is only present if the execution's state is `FAILED` or `CANCELLED`.",
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the execution. Format: projects/{project}/locations/{location}/workflows/{workflow}/executions/{execution}',
        readOnly: true,
      })
      .exactOptional(),
    result: z
      .string()
      .meta({
        description:
          "Output only. Output of the execution represented as a JSON string. The value can only be present if the execution's state is `SUCCEEDED`.",
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Marks the beginning of execution.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
      .meta({ description: 'Output only. Current state of the execution.', readOnly: true })
      .exactOptional(),
    status: StatusSchema.meta({
      description:
        'Output only. Status tracks the current steps and progress data of this execution.',
      readOnly: true,
    }).exactOptional(),
    workflowRevisionId: z
      .string()
      .meta({
        description: 'Output only. Revision of the workflow this execution is using.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A running instance of a [Workflow](/workflows/docs/reference/rest/v1beta/projects.locations.workflows).',
  })

export type Execution = z.infer<typeof ExecutionSchema>

export const ListExecutionsResponseSchema = z
  .object({
    executions: z
      .array(ExecutionSchema)
      .meta({ description: 'The executions which match the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the ListExecutions method.' })

export type ListExecutionsResponse = z.infer<typeof ListExecutionsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: ExecutionSchema,
})

export const postV1betaNameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelExecutionRequestSchema,
  response: ExecutionSchema,
})

export const getV1betaParentExecutionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: ListExecutionsResponseSchema,
})

export const postV1betaParentExecutionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExecutionSchema,
  response: ExecutionSchema,
})
