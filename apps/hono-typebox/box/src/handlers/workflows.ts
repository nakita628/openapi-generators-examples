import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OutcomeSchema } from '../components'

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
    (c) => { throw new Error('Not implemented') },
  )
