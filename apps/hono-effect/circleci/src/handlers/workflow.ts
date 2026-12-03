import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const workflowHandler = new Hono()
  .post(
    '/workflow/:id/approve/:approval_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approval_request_id: Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflow/:id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflow/:id/job',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflow/:id/rerun',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable_ssh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
              jsonSchemaExamples: [false],
            }),
          ),
          from_failed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
              jsonSchemaExamples: [false],
            }),
          ),
          jobs: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'A list of job IDs to rerun.',
              jsonSchemaExamples: [
                ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
              ],
            }),
          ),
          sparse_tree: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
              jsonSchemaExamples: [false],
            }),
          ),
        }).annotate({
          description: 'The information you can supply when rerunning a workflow.',
          jsonSchemaExamples: [
            { enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflow/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
