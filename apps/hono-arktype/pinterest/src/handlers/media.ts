import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MediaUploadCreateRequestSchema } from '../components'

export const mediaHandler = new Hono()
  .get(
    '/media',
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/media', sValidator('json', MediaUploadCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/media/:media_id',
    sValidator('param', type({ media_id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
