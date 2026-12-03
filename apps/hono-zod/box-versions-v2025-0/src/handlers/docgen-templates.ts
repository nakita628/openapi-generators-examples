import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocGenTemplateCreateRequestSchema } from '../components'

export const docgenTemplatesHandler = new Hono()
  .get(
    '/docgen_templates',
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docgen_templates',
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    sValidator('json', DocGenTemplateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docgen_templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id/tags',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'query',
      z.object({
        template_version_id: z.string().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
    (c) => { throw new Error('Not implemented') },
  )
