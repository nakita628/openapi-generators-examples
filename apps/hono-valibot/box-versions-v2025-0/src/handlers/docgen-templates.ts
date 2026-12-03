import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DocGenTemplateCreateRequestSchema } from '../components'

export const docgenTemplatesHandler = new Hono()
  .get(
    '/docgen_templates',
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docgen_templates',
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    sValidator('json', DocGenTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docgen_templates/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id/tags',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          template_version_id: v.string(),
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
