import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workflowHandler = new Hono()
  .post(
    '/workflow/:id/approve/:approval_request_id',
    sValidator('param', z.object({ approval_request_id: z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workflow/:id/cancel', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/workflow/:id/job', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/workflow/:id/rerun',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          enable_ssh: z
            .boolean()
            .meta({
              description:
                'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
              examples: [false],
            })
            .exactOptional(),
          from_failed: z
            .boolean()
            .meta({
              description:
                'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
              examples: [false],
            })
            .exactOptional(),
          jobs: z
            .array(z.uuid())
            .meta({
              description: 'A list of job IDs to rerun.',
              examples: [
                ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
              ],
            })
            .exactOptional(),
          sparse_tree: z
            .boolean()
            .meta({
              description:
                'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
              examples: [false],
            })
            .exactOptional(),
        })
        .meta({
          description: 'The information you can supply when rerunning a workflow.',
          examples: [{ enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workflow/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
