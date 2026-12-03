import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, OutcomeSchema, WorkflowsSchema } from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    describeRoute({
      operationId: 'get_workflows',
      summary: 'List workflows',
      description:
        'Returns list of workflows that act on a given `folder ID`, and\nhave a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in to use this endpoint.',
      responses: {
        '200': {
          description: 'Returns the workflow.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WorkflowsSchema)) },
          },
        },
        '400': {
          description: 'Returned if the trigger type is not `WORKFLOW_MANUAL_START`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the folder is not found, or the user does not\nhave access to the folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'post_workflows_id_start',
      summary: 'Starts workflow based on request body',
      description:
        'Initiates a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console.',
      responses: {
        '204': { description: 'Starts the workflow.' },
        '400': {
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `workflow_is_not_enabled` when the workflow is not enabled.\n* `workflow_not_active_on_provided_folder` when the workflow is not\n  enabled for the specified folder id.\n* `parameters_provided_do_not_match_target_outcome` when the provided\n  parameters do not match the expected parameters.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if there are insufficient permissions.\n\n* `insufficient_access` when the user does not have access rights to file\n  or folder.\n* `missing_relay_full_access` when the user does not have access to Relay\n  Full.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error if the workflow could not be found,\nor the authenticated user does not have access to the workflow.\n\n* `workflow_not_found` when the workflow is not found.\n* `flow_missing_or_inaccessible` when the flow is not a manual start flow.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('workflow_parameters').annotate({
              description: 'The type of the parameters object.',
              jsonSchemaExamples: ['workflow_parameters'],
            }),
          ),
          flow: Schema.Struct({
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The type of the flow object.',
                jsonSchemaExamples: ['flow'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the flow.',
                jsonSchemaExamples: ['123456789'],
              }),
            ),
          }).annotate({ description: 'The flow that will be triggered.' }),
          files: Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('file').annotate({
                  description: 'The type of the file object.',
                  jsonSchemaExamples: ['file'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the file.',
                  jsonSchemaExamples: ['12345678'],
                }),
              ),
            }).annotate({ description: 'A file the workflow should start for.' }),
          ).annotate({
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          }),
          folder: Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('folder').annotate({
                description: 'The type of the folder object.',
                jsonSchemaExamples: ['folder'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the folder.',
                jsonSchemaExamples: ['87654321'],
              }),
            ),
          }).annotate({ description: 'The folder object for which the workflow is configured.' }),
          outcomes: Schema.optionalKey(
            Schema.Array(OutcomeSchema).annotate({
              description: 'A configurable outcome the workflow should complete.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
