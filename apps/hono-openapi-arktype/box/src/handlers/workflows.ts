import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        folder_id: 'string',
        'trigger_type?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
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
    validator('param', type({ workflow_id: 'string' })),
    validator(
      'json',
      type({
        'type?': type("'workflow_parameters'").describe('The type of the parameters object.'),
        flow: type({
          'type?': type('string').describe('The type of the flow object.'),
          'id?': type('string').describe('The id of the flow.'),
        }).describe('The flow that will be triggered.'),
        files: type(
          type({
            'type?': type("'file'").describe('The type of the file object.'),
            'id?': type('string').describe('The id of the file.'),
          }).describe('A file the workflow should start for.'),
        )
          .array()
          .describe(
            "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          ),
        folder: type({
          'type?': type("'folder'").describe('The type of the folder object.'),
          'id?': type('string').describe('The id of the folder.'),
        }).describe('The folder object for which the workflow is configured.'),
        'outcomes?': type(OutcomeSchema)
          .array()
          .describe('A configurable outcome the workflow should complete.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
