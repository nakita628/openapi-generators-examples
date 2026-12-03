import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const runsHandler = new Hono()
  .get(
    '/runs',
    sValidator(
      'query',
      v.partial(
        v.object({
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs',
    sValidator(
      'form',
      v.object({
        workflow_params: v.optional(
          v.pipe(
            v.string(),
            v.description('JSON-encoded workflow parameters (see RunRequest for details)'),
          ),
        ),
        workflow_type: v.pipe(
          v.string(),
          v.description(
            'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
          ),
        ),
        workflow_type_version: v.pipe(
          v.string(),
          v.description(
            'The workflow descriptor type version, must be one supported by this WES instance',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.description('JSON-encoded object containing key-value tags for the workflow run'),
          ),
        ),
        workflow_engine: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
            ),
          ),
        ),
        workflow_engine_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The workflow engine version, must be one supported by this WES instance.',
            ),
          ),
        ),
        workflow_engine_parameters: v.optional(
          v.pipe(v.string(), v.description('JSON-encoded engine-specific parameters')),
        ),
        workflow_url: v.pipe(
          v.string(),
          v.description(
            'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
          ),
        ),
        workflow_attachment: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.file()),
            ),
            v.description(
              'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runs/:run_id', sValidator('param', v.object({ run_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/runs/:run_id/status', sValidator('param', v.object({ run_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/runs/:run_id/tasks',
    sValidator('param', v.object({ run_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          page_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks/:task_id',
    sValidator('param', v.object({ run_id: v.string(), task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/runs/:run_id/cancel', sValidator('param', v.object({ run_id: v.string() })), (c) => { throw new Error('Not implemented') })
