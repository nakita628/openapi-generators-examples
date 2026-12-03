import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, WorkflowsSchema } from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    describeRoute({
      description:
        'Returns list of workflows that act on a given `folder ID`, and\nhave a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in to use this endpoint.',
      operationId: 'get_workflows',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WorkflowsSchema)) },
          },
          description: 'Returns the workflow.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'Returned if the trigger type is not `WORKFLOW_MANUAL_START`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returned if the folder is not found, or the user does not\nhave access to the folder.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List workflows',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          trigger_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/start',
    describeRoute({
      description:
        'Initiates a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console.',
      operationId: 'post_workflows_id_start',
      responses: {
        '204': { description: 'Starts the workflow.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `workflow_is_not_enabled` when the workflow is not enabled\n* `workflow_not_active_on_provided_folder` when the workflow is not\n  enabled for the specified folder id\n* `parameters_provided_do_not_match_target_outcome` when the provided\n  parameters do not match the expected parameters',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if there are insufficient permissions.\n\n* `insufficient_access` when the user does not have access rights to file\n  or folder\n* `missing_relay_full_access` when the user does not have access to Relay\n  Full',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the workflow could not be found,\nor the authenticated user does not have access to the workflow.\n\n* `workflow_not_found` when the workflow is not found\n* `flow_missing_or_inaccessible` when the flow is not a manual start flow',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Starts workflow based on request body',
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          files: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the file',
                  jsonSchemaExamples: ['12345678'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('file').annotate({
                  description: 'The type of the file object',
                  jsonSchemaExamples: ['file'],
                }),
              ),
            }).annotate({ description: 'A file the workflow should start for' }),
          ).annotate({
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          }),
          flow: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the flow',
                jsonSchemaExamples: ['123456789'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The type of the flow object',
                jsonSchemaExamples: ['flow'],
              }),
            ),
          }).annotate({ description: 'The flow that will be triggered' }),
          folder: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the folder',
                jsonSchemaExamples: ['87654321'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('folder').annotate({
                description: 'The type of the folder object',
                jsonSchemaExamples: ['folder'],
              }),
            ),
          }).annotate({ description: 'The folder object for which the workflow is configured.' }),
          outcomes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The id of the outcome',
                    jsonSchemaExamples: ['890375782'],
                  }),
                ),
                parameter: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                    jsonSchemaExamples: ['placeholder'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('outcome').annotate({
                    description: 'The type of the outcome object',
                    jsonSchemaExamples: ['outcome'],
                  }),
                ),
              }).annotate({
                description:
                  'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
              }),
            ).annotate({
              description: 'A list of outcomes required to be configured at start time.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('workflow_parameters').annotate({
              description: 'The type of the parameters object',
              jsonSchemaExamples: ['workflow_parameters'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
