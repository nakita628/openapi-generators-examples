import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(WorkflowsSchema) } },
          description: 'Returns the workflow.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if the trigger type is not `WORKFLOW_MANUAL_START`.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the folder is not found, or the user does not\nhave access to the folder.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List workflows',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      z.object({
        folder_id: z.string(),
        trigger_type: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
        marker: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `workflow_is_not_enabled` when the workflow is not enabled\n* `workflow_not_active_on_provided_folder` when the workflow is not\n  enabled for the specified folder id\n* `parameters_provided_do_not_match_target_outcome` when the provided\n  parameters do not match the expected parameters',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if there are insufficient permissions.\n\n* `insufficient_access` when the user does not have access rights to file\n  or folder\n* `missing_relay_full_access` when the user does not have access to Relay\n  Full',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returns an error if the workflow could not be found,\nor the authenticated user does not have access to the workflow.\n\n* `workflow_not_found` when the workflow is not found\n* `flow_missing_or_inaccessible` when the flow is not a manual start flow',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Starts workflow based on request body',
      tags: ['Workflows'],
    }),
    validator('param', z.object({ workflow_id: z.string() })),
    validator(
      'json',
      z.object({
        files: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The id of the file', examples: ['12345678'] })
                  .exactOptional(),
                type: z
                  .literal('file')
                  .meta({ description: 'The type of the file object', examples: ['file'] })
                  .exactOptional(),
              })
              .meta({ description: 'A file the workflow should start for' }),
          )
          .meta({
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          }),
        flow: z
          .object({
            id: z
              .string()
              .meta({ description: 'The id of the flow', examples: ['123456789'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type of the flow object', examples: ['flow'] })
              .exactOptional(),
          })
          .meta({ description: 'The flow that will be triggered' }),
        folder: z
          .object({
            id: z
              .string()
              .meta({ description: 'The id of the folder', examples: ['87654321'] })
              .exactOptional(),
            type: z
              .literal('folder')
              .meta({ description: 'The type of the folder object', examples: ['folder'] })
              .exactOptional(),
          })
          .meta({ description: 'The folder object for which the workflow is configured.' }),
        outcomes: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The id of the outcome', examples: ['890375782'] })
                  .exactOptional(),
                parameter: z
                  .string()
                  .meta({
                    description:
                      'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                    examples: ['placeholder'],
                  })
                  .exactOptional(),
                type: z
                  .literal('outcome')
                  .meta({ description: 'The type of the outcome object', examples: ['outcome'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
              }),
          )
          .meta({ description: 'A list of outcomes required to be configured at start time.' })
          .exactOptional(),
        type: z
          .literal('workflow_parameters')
          .meta({
            description: 'The type of the parameters object',
            examples: ['workflow_parameters'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
