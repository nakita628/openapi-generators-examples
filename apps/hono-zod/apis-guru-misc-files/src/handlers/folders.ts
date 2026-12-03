import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const foldersHandler = new Hono()
  .get(
    '/folders/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        preview_size: z.string().exactOptional(),
        search: z.string().exactOptional(),
        search_all: z.stringbool().exactOptional(),
        with_previews: z.stringbool().exactOptional(),
        with_priority_color: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({
        mkdir_parents: z
          .stringbool()
          .meta({ description: 'Create parent directories if they do not exist?' })
          .exactOptional(),
        provided_mtime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided modification time.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
