import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const combinedSubmissionsHandler = new Hono()
  .get(
    '/combined_submissions',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/combined_submissions',
    sValidator(
      'json',
      z
        .object({
          expires_in: z.int().exactOptional(),
          metadata: z.object({}).exactOptional(),
          password: z.string().exactOptional(),
          submission_ids: z.array(z.string()),
          test: z.boolean().exactOptional(),
        })
        .meta({
          examples: [
            {
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              password: 'p@ssword',
              submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/combined_submissions/:combined_submission_id',
    sValidator('param', z.object({ combined_submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/combined_submissions/:combined_submission_id',
    sValidator('param', z.object({ combined_submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
