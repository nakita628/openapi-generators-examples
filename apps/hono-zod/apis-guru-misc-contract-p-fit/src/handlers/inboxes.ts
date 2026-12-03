import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InboxModelPatchSchema, InboxModelPostSchema } from '../components'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', InboxModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/inboxes/:inbox_id', sValidator('param', z.object({ inbox_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/inboxes/:inbox_id',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', InboxModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/document_versions',
    sValidator('param', z.object({ inbox_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/documents',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/documents',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'query',
      z.object({
        how: z.enum(['FULL', 'SOURCE_FILES']).default('FULL').exactOptional(),
        what: z.enum(['ALL', 'DONE']).default('ALL').exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/paginated',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        start_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/reprocess',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().default('predicted').exactOptional(),
        reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        hints: z
          .string()
          .meta({
            description:
              'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
