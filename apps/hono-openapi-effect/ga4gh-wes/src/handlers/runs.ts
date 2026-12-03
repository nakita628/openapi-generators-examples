import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  RunIdSchema,
  RunStatusSchema,
  RunLogSchema,
  TaskListResponseSchema,
  TaskLogSchema,
  RunListResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const runsHandler = new Hono()
  .get(
    '/runs',
    describeRoute({
      tags: ['Workflow Runs'],
      summary: 'ListRuns',
      description:
        'This list should be provided in a stable ordering. (The actual ordering is implementation dependent.) When paging through the list, the client should not make assumptions about live updates, but should assume the contents of the list reflect the workflow list at the moment that the first page is requested.  To monitor a specific workflow run, use GetRunStatus or GetRunLog.',
      operationId: 'ListRuns',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RunListResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The request is malformed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'The request is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The requester is not authorized to perform this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'An unexpected error occurred.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: false,
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs',
    describeRoute({
      tags: ['Workflow Runs'],
      summary: 'RunWorkflow',
      description:
        'This endpoint creates a new workflow run and returns a `RunId` to monitor its progress.\nThe `workflow_attachment` array may be used to upload files that are required to execute the workflow, including the primary workflow, tools imported by the workflow, other files referenced by the workflow, or files which are part of the input.  The implementation should stage these files to a temporary directory and execute the workflow from there. These parts must have a Content-Disposition header with a "filename" provided for each part.  Filenames may include subdirectories, but must not include references to parent directories with \'..\' -- implementations should guard against maliciously constructed filenames.\nThe `workflow_url` is either an absolute URL to a workflow file that is accessible by the WES endpoint, or a relative URL corresponding to one of the files attached using `workflow_attachment`.\nThe `workflow_params` JSON object specifies input parameters, such as input files.  The exact format of the JSON object depends on the conventions of the workflow language being used.  Input files should either be absolute URLs, or relative URLs corresponding to files uploaded using `workflow_attachment`.  The WES endpoint must understand and be able to access URLs supplied in the input.  This is implementation specific.\nThe `workflow_type` is the type of workflow language and must be "CWL" or "WDL" currently (or another alternative supported by this WES instance).\nThe `workflow_type_version` is the version of the workflow language submitted and must be one supported by this WES instance.\nThe `workflow_engine` is the engine that supports the workflow_type and must be supported by this WES instance.\nThe `workflow_engine_version` is the version of workflow engine and must be supported by this WES instance.\nSee the `RunRequest` schema documentation for complete field descriptions.',
      operationId: 'RunWorkflow',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunIdSchema)) },
          },
        },
        '400': {
          description: 'The request is malformed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'The request is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The requester is not authorized to perform this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'An unexpected error occurred.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: false,
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_params: Schema.optionalKey(
            Schema.String.annotate({
              description: 'JSON-encoded workflow parameters (see RunRequest for details)',
            }),
          ),
          workflow_type: Schema.String.annotate({
            description:
              'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
          }),
          workflow_type_version: Schema.String.annotate({
            description:
              'The workflow descriptor type version, must be one supported by this WES instance',
          }),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description: 'JSON-encoded object containing key-value tags for the workflow run',
            }),
          ),
          workflow_engine: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
            }),
          ),
          workflow_engine_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The workflow engine version, must be one supported by this WES instance.',
            }),
          ),
          workflow_engine_parameters: Schema.optionalKey(
            Schema.String.annotate({ description: 'JSON-encoded engine-specific parameters' }),
          ),
          workflow_url: Schema.String.annotate({
            description:
              'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
          }),
          workflow_attachment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ).annotate({
              description:
                'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id',
    describeRoute({
      tags: ['Workflow Runs'],
      summary: 'GetRunLog',
      description:
        'This endpoint provides detailed information about a given workflow run. The returned result has information about the outputs produced by this workflow (if available), a log object which allows the stderr and stdout to be retrieved, a log array so stderr/stdout for individual tasks can be retrieved, and the overall state of the workflow run (e.g. RUNNING, see the State section).',
      operationId: 'GetRunLog',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunLogSchema)) },
          },
        },
        '401': {
          description: 'The request is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The requester is not authorized to perform this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'The requested workflow run not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'An unexpected error occurred.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: false,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/status',
    describeRoute({
      tags: ['Workflow Runs'],
      summary: 'GetRunStatus',
      description:
        'This provides an abbreviated (and likely fast depending on implementation) status of the running workflow, returning a simple result with the  overall state of the workflow run (e.g. RUNNING, see the State section).',
      operationId: 'GetRunStatus',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunStatusSchema)) },
          },
        },
        '401': {
          description: 'The request is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The requester is not authorized to perform this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: "The requested workflow run wasn't found.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'An unexpected error occurred.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: false,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks',
    describeRoute({
      tags: ['Workflow Runs'],
      summary: 'ListTasks',
      description:
        'This endpoint provides a paginated list of tasks that were executed as part of a given workflow run. Task ordering should be the same as what would be returned in a `RunLog` response body.',
      operationId: 'ListTasks',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TaskListResponseSchema)),
            },
          },
        },
        '401': {
          description: 'The request is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The requester is not authorized to perform this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: "The requested workflow run wasn't found.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'An unexpected error occurred.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: false,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks/:task_id',
    describeRoute({
      tags: ['Workflow Runs'],
      summary: 'GetTask',
      description:
        'This endpoint provides a mechanism to retrieve information on a specific task, if it exists',
      operationId: 'GetTask',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskLogSchema)) },
          },
        },
        '401': {
          description: 'The request is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The requester is not authorized to perform this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: "The requested task wasn't found.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'An unexpected error occurred.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String, task_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs/:run_id/cancel',
    describeRoute({
      tags: ['Workflow Runs'],
      summary: 'CancelRun',
      description: 'Cancel a running workflow.',
      operationId: 'CancelRun',
      responses: {
        '200': {
          description: '',
          headers: {},
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunIdSchema)) },
          },
        },
        '401': {
          description: 'The request is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'The requester is not authorized to perform this action.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: "The requested workflow run wasn't found.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'An unexpected error occurred.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
      deprecated: false,
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
