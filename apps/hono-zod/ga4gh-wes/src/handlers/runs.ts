import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const runsHandler = new Hono()
  .get(
    '/runs',
    sValidator(
      'query',
      z.object({
        page_size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs',
    sValidator(
      'form',
      z.object({
        workflow_params: z
          .string()
          .meta({ description: 'JSON-encoded workflow parameters (see RunRequest for details)' })
          .exactOptional(),
        workflow_type: z
          .string()
          .meta({
            description:
              'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
          }),
        workflow_type_version: z
          .string()
          .meta({
            description:
              'The workflow descriptor type version, must be one supported by this WES instance',
          }),
        tags: z
          .string()
          .meta({
            description: 'JSON-encoded object containing key-value tags for the workflow run',
          })
          .exactOptional(),
        workflow_engine: z
          .string()
          .meta({
            description:
              'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
          })
          .exactOptional(),
        workflow_engine_version: z
          .string()
          .meta({
            description: 'The workflow engine version, must be one supported by this WES instance.',
          })
          .exactOptional(),
        workflow_engine_parameters: z
          .string()
          .meta({ description: 'JSON-encoded engine-specific parameters' })
          .exactOptional(),
        workflow_url: z
          .string()
          .meta({
            description:
              'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
          }),
        workflow_attachment: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({
            description:
              'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runs/:run_id', sValidator('param', z.object({ run_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/runs/:run_id/status', sValidator('param', z.object({ run_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/runs/:run_id/tasks',
    sValidator('param', z.object({ run_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks/:task_id',
    sValidator('param', z.object({ run_id: z.string(), task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/runs/:run_id/cancel', sValidator('param', z.object({ run_id: z.string() })), (c) => { throw new Error('Not implemented') })
