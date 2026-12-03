import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        folder_id: v.string(),
        trigger_type: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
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
    validator('param', v.object({ workflow_id: v.string() })),
    validator(
      'json',
      v.object({
        type: v.optional(
          v.pipe(
            v.literal('workflow_parameters'),
            v.description('The type of the parameters object.'),
            v.metadata({ examples: ['workflow_parameters'] }),
          ),
        ),
        flow: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description('The type of the flow object.'),
                v.metadata({ examples: ['flow'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the flow.'),
                v.metadata({ examples: ['123456789'] }),
              ),
            }),
          ),
          v.description('The flow that will be triggered.'),
        ),
        files: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.literal('file'),
                    v.description('The type of the file object.'),
                    v.metadata({ examples: ['file'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The id of the file.'),
                    v.metadata({ examples: ['12345678'] }),
                  ),
                }),
              ),
              v.description('A file the workflow should start for.'),
            ),
          ),
          v.description(
            "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          ),
        ),
        folder: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('folder'),
                v.description('The type of the folder object.'),
                v.metadata({ examples: ['folder'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the folder.'),
                v.metadata({ examples: ['87654321'] }),
              ),
            }),
          ),
          v.description('The folder object for which the workflow is configured.'),
        ),
        outcomes: v.optional(
          v.pipe(
            v.array(OutcomeSchema),
            v.description('A configurable outcome the workflow should complete.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
