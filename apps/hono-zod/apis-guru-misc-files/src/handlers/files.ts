import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesHandler = new Hono()
  .get(
    '/files/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        preview_size: z.string().exactOptional(),
        with_previews: z.stringbool().exactOptional(),
        with_priority_color: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({
        action: z
          .string()
          .meta({
            description:
              'The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist',
          })
          .exactOptional(),
        'etags[etag]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'etag identifier.' }),
        'etags[part]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .meta({ description: 'Part number.' }),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Length of file.' })
          .exactOptional(),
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
        provided_mtime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided modification time.' })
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
          .meta({ description: 'Size of file.' })
          .exactOptional(),
        structure: z
          .string()
          .meta({ description: 'If copying folder, copy just the structure?' })
          .exactOptional(),
        with_rename: z
          .stringbool()
          .meta({ description: 'Allow file rename instead of overwrite?' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator('query', z.object({ recursive: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({
        priority_color: z
          .string()
          .meta({ description: 'Priority/Bookmark color of file.', examples: ['red'] })
          .exactOptional(),
        provided_mtime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Modified time of file.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
