import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const submissionsHandler = new Hono()
  .get(
    '/submissions',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        created_after: z.string().exactOptional(),
        created_before: z.string().exactOptional(),
        type: z.string().exactOptional(),
        include_data: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/submissions/batches',
    sValidator(
      'json',
      z
        .object({
          metadata: z.object({}).exactOptional(),
          submissions: z.array(
            z.object({
              css: z.string().exactOptional(),
              data: z.object({}),
              html: z.string().exactOptional(),
              metadata: z.object({}).exactOptional(),
              template_id: z.string().nullable(),
              test: z.boolean().exactOptional(),
            }),
          ),
          template_id: z.string().nullable().exactOptional(),
          test: z.boolean().exactOptional(),
        })
        .meta({
          examples: [
            {
              metadata: { job_id: 54321 },
              submissions: [
                {
                  data: { first_name: 'Johnny', last_name: 'Smith' },
                  metadata: { submission_number: 1 },
                  template_id: 'tpl_000000000000000001',
                  test: false,
                },
                {
                  data: { first_name: 'Jane', last_name: 'Doe' },
                  metadata: { submission_number: 2 },
                  template_id: 'tpl_000000000000000001',
                },
              ],
              template_id: null,
              test: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/batches/:submission_batch_id',
    sValidator('param', z.object({ submission_batch_id: z.string() })),
    sValidator('query', z.object({ include_submissions: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/:submission_id',
    sValidator('param', z.object({ submission_id: z.string() })),
    sValidator('query', z.object({ include_data: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/submissions/:submission_id',
    sValidator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
