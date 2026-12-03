import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workflowHandler = new Hono()
  .post(
    '/workflow/:id/approve/:approval_request_id',
    sValidator('param', type({ approval_request_id: 'string.uuid', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workflow/:id/cancel', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/workflow/:id/job', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/workflow/:id/rerun',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'enable_ssh?': type('boolean').describe(
          'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
        ),
        'from_failed?': type('boolean').describe(
          'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
        ),
        'jobs?': type('string.uuid[]').describe('A list of job IDs to rerun.'),
        'sparse_tree?': type('boolean').describe(
          'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
        ),
      }).describe('The information you can supply when rerunning a workflow.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workflow/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
