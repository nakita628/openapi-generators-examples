import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CodeHexSchema,
  IdReadOnlySchema,
  ItemSchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  ItemUpdateSchema,
  LabelSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/items',
    sValidator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        after_code: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        before_code: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        from_code: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        until_code: z.string().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        code_hex: CodeHexSchema.exactOptional(),
        is_present: z.stringbool().exactOptional(),
        label: LabelSchema.exactOptional(),
        location: IdReadOnlySchema.exactOptional(),
        metadata: z.string().exactOptional(),
        move_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
            examples: [4523],
            readOnly: true,
          })
          .exactOptional(),
        protocol: ItemProtocolSchema.exactOptional(),
        sets: IdReadOnlySchema.exactOptional(),
        technology: TechnologySchema.exactOptional(),
        text: z.string().exactOptional(),
        time_last_present: z.string().exactOptional(),
        time_moved: TimeMovedSchema.exactOptional(),
        type: ItemTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/items', sValidator('json', ItemSchema), (c) => { throw new Error('Not implemented') })
  .get('/items/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ItemUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/items/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
