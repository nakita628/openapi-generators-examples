import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateMediaRequestSchema, UploadMediaRequestSchema } from '../components'

export const mediaHandler = new Hono()
  .get('/media', (c) => { throw new Error('Not implemented') })
  .post(
    '/media',
    sValidator('json', UploadMediaRequestSchema),
    sValidator(
      'form',
      z
        .object({
          media: z
            .file()
            .meta({
              description: 'The file you want to upload. The maximum allowed size is 20 MB.',
            }),
          media_name: z
            .string()
            .meta({ description: 'The unique identifier of a file.', examples: ['my_file'] })
            .exactOptional(),
          ttl_secs: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
              examples: [86400],
            })
            .exactOptional(),
        })
        .meta({ examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/media/:media_name', sValidator('param', z.object({ media_name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/media/:media_name',
    sValidator('param', z.object({ media_name: z.string() })),
    sValidator('json', UpdateMediaRequestSchema),
    sValidator(
      'form',
      z
        .object({
          media: z
            .file()
            .meta({
              description: 'The file you want to upload. The maximum allowed size is 20 MB.',
            })
            .exactOptional(),
          ttl_secs: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
              examples: [86400],
            })
            .exactOptional(),
        })
        .meta({ examples: [{ media: 'string($binary)', ttl_secs: 86400 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:media_name',
    sValidator('param', z.object({ media_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name/download',
    sValidator('param', z.object({ media_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
