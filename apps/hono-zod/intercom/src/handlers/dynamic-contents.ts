import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DynamicContentCreateRequestSchema,
  DynamicContentUpdateRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const dynamicContentsHandler = new Hono()
  .get(
    '/dynamic_contents',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamic_contents',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', DynamicContentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dynamic_contents/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['123'] }) })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dynamic_contents/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['123'] }) })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', DynamicContentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dynamic_contents/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['123'] }) })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
