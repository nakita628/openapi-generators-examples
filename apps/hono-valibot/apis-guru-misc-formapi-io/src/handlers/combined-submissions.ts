import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const combinedSubmissionsHandler = new Hono()
  .get(
    '/combined_submissions',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/combined_submissions',
    sValidator(
      'json',
      v.pipe(
        v.object({
          expires_in: v.optional(v.pipe(v.number(), v.integer())),
          metadata: v.optional(v.object({})),
          password: v.optional(v.string()),
          submission_ids: v.array(v.string()),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/combined_submissions/:combined_submission_id',
    sValidator('param', v.object({ combined_submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/combined_submissions/:combined_submission_id',
    sValidator('param', v.object({ combined_submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
