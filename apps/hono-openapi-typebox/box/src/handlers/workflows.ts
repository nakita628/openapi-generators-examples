import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, OutcomeSchema, WorkflowsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(WorkflowsSchema)) },
          },
        },
        '400': {
          description: 'Returned if the trigger type is not `WORKFLOW_MANUAL_START`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the folder is not found, or the user does not\nhave access to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Workflows'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder_id: Type.String(),
          trigger_type: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          marker: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error if there are insufficient permissions.\n\n* `insufficient_access` when the user does not have access rights to file\n  or folder.\n* `missing_relay_full_access` when the user does not have access to Relay\n  Full.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error if the workflow could not be found,\nor the authenticated user does not have access to the workflow.\n\n* `workflow_not_found` when the workflow is not found.\n* `flow_missing_or_inaccessible` when the flow is not a manual start flow.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Workflows'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workflow_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Literal('workflow_parameters', {
              description: 'The type of the parameters object.',
              examples: ['workflow_parameters'],
            }),
          ),
          flow: Type.Object(
            {
              type: Type.Optional(
                Type.String({ description: 'The type of the flow object.', examples: ['flow'] }),
              ),
              id: Type.Optional(
                Type.String({ description: 'The id of the flow.', examples: ['123456789'] }),
              ),
            },
            { description: 'The flow that will be triggered.' },
          ),
          files: Type.Array(
            Type.Object(
              {
                type: Type.Optional(
                  Type.Literal('file', {
                    description: 'The type of the file object.',
                    examples: ['file'],
                  }),
                ),
                id: Type.Optional(
                  Type.String({ description: 'The id of the file.', examples: ['12345678'] }),
                ),
              },
              { description: 'A file the workflow should start for.' },
            ),
            {
              description:
                "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
            },
          ),
          folder: Type.Object(
            {
              type: Type.Optional(
                Type.Literal('folder', {
                  description: 'The type of the folder object.',
                  examples: ['folder'],
                }),
              ),
              id: Type.Optional(
                Type.String({ description: 'The id of the folder.', examples: ['87654321'] }),
              ),
            },
            { description: 'The folder object for which the workflow is configured.' },
          ),
          outcomes: Type.Optional(
            Type.Array(OutcomeSchema, {
              description: 'A configurable outcome the workflow should complete.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
