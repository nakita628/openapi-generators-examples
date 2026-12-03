import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const runsHandler = new Hono()
  .get(
    '/runs',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs',
    sValidator(
      'form',
      type({
        'workflow_params?': type('string').describe(
          'JSON-encoded workflow parameters (see RunRequest for details)',
        ),
        workflow_type: type('string').describe(
          'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
        ),
        workflow_type_version: type('string').describe(
          'The workflow descriptor type version, must be one supported by this WES instance',
        ),
        'tags?': type('string').describe(
          'JSON-encoded object containing key-value tags for the workflow run',
        ),
        'workflow_engine?': type('string').describe(
          'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
        ),
        'workflow_engine_version?': type('string').describe(
          'The workflow engine version, must be one supported by this WES instance.',
        ),
        'workflow_engine_parameters?': type('string').describe(
          'JSON-encoded engine-specific parameters',
        ),
        workflow_url: type('string').describe(
          'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
        ),
        'workflow_attachment?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]')
          .describe(
            'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/runs/:run_id', sValidator('param', type({ run_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/runs/:run_id/status', sValidator('param', type({ run_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/runs/:run_id/tasks',
    sValidator('param', type({ run_id: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks/:task_id',
    sValidator('param', type({ run_id: 'string', task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/runs/:run_id/cancel', sValidator('param', type({ run_id: 'string' })), (c) => { throw new Error('Not implemented') })
