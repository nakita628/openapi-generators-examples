import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const submissionsHandler = new Hono()
  .get(
    '/submissions',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          created_after: v.string(),
          created_before: v.string(),
          type: v.string(),
          include_data: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/submissions/batches',
    sValidator(
      'json',
      v.pipe(
        v.object({
          metadata: v.optional(v.object({})),
          submissions: v.array(
            v.object({
              css: v.optional(v.string()),
              data: v.object({}),
              html: v.optional(v.string()),
              metadata: v.optional(v.object({})),
              template_id: v.nullable(v.string()),
              test: v.optional(v.boolean()),
            }),
          ),
          template_id: v.optional(v.nullable(v.string())),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/batches/:submission_batch_id',
    sValidator('param', v.object({ submission_batch_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_submissions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/submissions/:submission_id',
    sValidator('param', v.object({ submission_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_data: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/submissions/:submission_id',
    sValidator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
