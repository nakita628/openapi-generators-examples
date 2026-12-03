import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateMediaRequestSchema, UploadMediaRequestSchema } from '../components'

export const mediaHandler = new Hono()
  .get('/media', (c) => { throw new Error('Not implemented') })
  .post(
    '/media',
    sValidator('json', UploadMediaRequestSchema),
    sValidator(
      'form',
      v.pipe(
        v.object({
          media: v.pipe(
            v.file(),
            v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
          ),
          media_name: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of a file.'),
              v.metadata({ examples: ['my_file'] }),
            ),
          ),
          ttl_secs: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
              ),
              v.metadata({ examples: [86400] }),
            ),
          ),
        }),
        v.metadata({
          examples: [{ media: 'string($binary)', media_name: 'my-file', ttl_secs: 86400 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/media/:media_name', sValidator('param', v.object({ media_name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/media/:media_name',
    sValidator('param', v.object({ media_name: v.string() })),
    sValidator('json', UpdateMediaRequestSchema),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            media: v.pipe(
              v.file(),
              v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
            ),
            ttl_secs: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description(
                'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
              ),
              v.metadata({ examples: [86400] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ media: 'string($binary)', ttl_secs: 86400 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:media_name',
    sValidator('param', v.object({ media_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:media_name/download',
    sValidator('param', v.object({ media_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
