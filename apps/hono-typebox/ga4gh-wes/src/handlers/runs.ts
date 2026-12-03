import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const runsHandler = new Hono()
  .get(
    '/runs',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs',
    tbValidator(
      'form',
      Type.Object({
        workflow_params: Type.Optional(
          Type.String({
            description: 'JSON-encoded workflow parameters (see RunRequest for details)',
          }),
        ),
        workflow_type: Type.String({
          description:
            'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
        }),
        workflow_type_version: Type.String({
          description:
            'The workflow descriptor type version, must be one supported by this WES instance',
        }),
        tags: Type.Optional(
          Type.String({
            description: 'JSON-encoded object containing key-value tags for the workflow run',
          }),
        ),
        workflow_engine: Type.Optional(
          Type.String({
            description:
              'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
          }),
        ),
        workflow_engine_version: Type.Optional(
          Type.String({
            description: 'The workflow engine version, must be one supported by this WES instance.',
          }),
        ),
        workflow_engine_parameters: Type.Optional(
          Type.String({ description: 'JSON-encoded engine-specific parameters' }),
        ),
        workflow_url: Type.String({
          description:
            'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
        }),
        workflow_attachment: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runs/:run_id', tbValidator('param', Type.Object({ run_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/runs/:run_id/status',
    tbValidator('param', Type.Object({ run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks',
    tbValidator('param', Type.Object({ run_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks/:task_id',
    tbValidator('param', Type.Object({ run_id: Type.String(), task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs/:run_id/cancel',
    tbValidator('param', Type.Object({ run_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
