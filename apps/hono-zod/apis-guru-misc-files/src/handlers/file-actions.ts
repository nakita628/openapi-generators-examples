import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fileActionsHandler = new Hono()
  .post(
    '/file_actions/begin_upload/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({
        mkdir_parents: z
          .stringbool()
          .meta({ description: 'Create parent directories if they do not exist?' })
          .exactOptional(),
        part: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Part if uploading a part.' })
          .exactOptional(),
        parts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'How many parts to fetch?' })
          .exactOptional(),
        ref: z.string().exactOptional(),
        restart: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'File byte offset to restart from.' })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'Total bytes of file being uploaded (include bytes being retained if appending/restarting).',
          })
          .exactOptional(),
        with_rename: z
          .stringbool()
          .meta({ description: 'Allow file rename instead of overwrite?' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_actions/copy/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({
        destination: z.string().meta({ description: 'Copy destination path.' }),
        structure: z.stringbool().meta({ description: 'Copy structure only?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_actions/metadata/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'query',
      z.object({
        preview_size: z.string().exactOptional(),
        with_previews: z.stringbool().exactOptional(),
        with_priority_color: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_actions/move/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({ destination: z.string().meta({ description: 'Move destination path.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
