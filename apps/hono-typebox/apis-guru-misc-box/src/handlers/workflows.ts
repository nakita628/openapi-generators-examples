import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/start',
    tbValidator('param', Type.Object({ workflow_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        files: Type.Array(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The id of the file', examples: ['12345678'] }),
              ),
              type: Type.Optional(
                Type.Literal('file', {
                  description: 'The type of the file object',
                  examples: ['file'],
                }),
              ),
            },
            { description: 'A file the workflow should start for' },
          ),
          {
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          },
        ),
        flow: Type.Object(
          {
            id: Type.Optional(
              Type.String({ description: 'The id of the flow', examples: ['123456789'] }),
            ),
            type: Type.Optional(
              Type.String({ description: 'The type of the flow object', examples: ['flow'] }),
            ),
          },
          { description: 'The flow that will be triggered' },
        ),
        folder: Type.Object(
          {
            id: Type.Optional(
              Type.String({ description: 'The id of the folder', examples: ['87654321'] }),
            ),
            type: Type.Optional(
              Type.Literal('folder', {
                description: 'The type of the folder object',
                examples: ['folder'],
              }),
            ),
          },
          { description: 'The folder object for which the workflow is configured.' },
        ),
        outcomes: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The id of the outcome', examples: ['890375782'] }),
                ),
                parameter: Type.Optional(
                  Type.String({
                    description:
                      'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                    examples: ['placeholder'],
                  }),
                ),
                type: Type.Optional(
                  Type.Literal('outcome', {
                    description: 'The type of the outcome object',
                    examples: ['outcome'],
                  }),
                ),
              },
              {
                description:
                  'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
              },
            ),
            { description: 'A list of outcomes required to be configured at start time.' },
          ),
        ),
        type: Type.Optional(
          Type.Literal('workflow_parameters', {
            description: 'The type of the parameters object',
            examples: ['workflow_parameters'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
