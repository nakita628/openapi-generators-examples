import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const docgenTemplateJobsHandler = new Hono().get(
  '/docgen_template_jobs/:template_id',
  sValidator('param', type({ template_id: 'string' })),
  sValidator(
    'query',
    type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  ),
  sValidator('header', type({ 'box-version': "'2025.0'" })),
  (c) => { throw new Error('Not implemented') },
)
