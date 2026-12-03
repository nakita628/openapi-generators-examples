import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateMediaRequestSchema, UploadMediaRequestSchema } from '../components'

export const mediaHandler = new Hono()
  .get('/media', (c) => { throw new Error('Not implemented') })
  .post(
    '/media',
    sValidator('json', UploadMediaRequestSchema),
    sValidator(
      'form',
      type({
        media: type('File').describe(
          'The file you want to upload. The maximum allowed size is 20 MB.',
        ),
        'media_name?': type('string').describe('The unique identifier of a file.'),
        'ttl_secs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/media/:media_name', sValidator('param', type({ media_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/media/:media_name',
    sValidator('param', type({ media_name: 'string' })),
    sValidator('json', UpdateMediaRequestSchema),
    sValidator(
      'form',
      type({
        'media?': type('File').describe(
          'The file you want to upload. The maximum allowed size is 20 MB.',
        ),
        'ttl_secs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/media/:media_name', sValidator('param', type({ media_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/media/:media_name/download',
    sValidator('param', type({ media_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
