import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(WorkflowsSchema) } },
        },
        '400': {
          description: 'Returned if the trigger type is not `WORKFLOW_MANUAL_START`.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the folder is not found, or the user does not\nhave access to the folder.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
      operationId: 'post_workflows_id_start',
      summary: 'Starts workflow based on request body',
      description:
        'Initiates a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console.',
      responses: {
        '204': { description: 'Starts the workflow.' },
        '400': {
          description:
            'Returns an error if some of the parameters are missing or\nnot valid.\n\n* `workflow_is_not_enabled` when the workflow is not enabled.\n* `workflow_not_active_on_provided_folder` when the workflow is not\n  enabled for the specified folder id.\n* `parameters_provided_do_not_match_target_outcome` when the provided\n  parameters do not match the expected parameters.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error if there are insufficient permissions.\n\n* `insufficient_access` when the user does not have access rights to file\n  or folder.\n* `missing_relay_full_access` when the user does not have access to Relay\n  Full.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returns an error if the workflow could not be found,\nor the authenticated user does not have access to the workflow.\n\n* `workflow_not_found` when the workflow is not found.\n* `flow_missing_or_inaccessible` when the flow is not a manual start flow.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Workflows'],
    }),
    validator('param', z.object({ workflow_id: z.string() })),
    validator(
      'json',
      z.object({
        type: z
          .literal('workflow_parameters')
          .meta({
            description: 'The type of the parameters object.',
            examples: ['workflow_parameters'],
          })
          .exactOptional(),
        flow: z
          .object({
            type: z
              .string()
              .meta({ description: 'The type of the flow object.', examples: ['flow'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'The id of the flow.', examples: ['123456789'] })
              .exactOptional(),
          })
          .meta({ description: 'The flow that will be triggered.' }),
        files: z
          .array(
            z
              .object({
                type: z
                  .literal('file')
                  .meta({ description: 'The type of the file object.', examples: ['file'] })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'The id of the file.', examples: ['12345678'] })
                  .exactOptional(),
              })
              .meta({ description: 'A file the workflow should start for.' }),
          )
          .meta({
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          }),
        folder: z
          .object({
            type: z
              .literal('folder')
              .meta({ description: 'The type of the folder object.', examples: ['folder'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ description: 'The id of the folder.', examples: ['87654321'] })
              .exactOptional(),
          })
          .meta({ description: 'The folder object for which the workflow is configured.' }),
        outcomes: z
          .array(OutcomeSchema)
          .meta({ description: 'A configurable outcome the workflow should complete.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
