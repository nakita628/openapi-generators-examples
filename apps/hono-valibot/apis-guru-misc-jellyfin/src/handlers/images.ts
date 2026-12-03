import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const imagesHandler = new Hono()
  .get('/Images/General', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/General/:name/:type',
    sValidator(
      'param',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the image.')),
        type: v.pipe(v.string(), v.description('Image Type (primary, backdrop, logo, etc).')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/MediaInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/MediaInfo/:theme/:name',
    sValidator(
      'param',
      v.object({
        theme: v.pipe(v.string(), v.description('The theme to get the image from.')),
        name: v.pipe(v.string(), v.description('The name of the image.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/Ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/Ratings/:theme/:name',
    sValidator(
      'param',
      v.object({
        theme: v.pipe(v.string(), v.description('The theme to get the image from.')),
        name: v.pipe(v.string(), v.description('The name of the image.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Remote',
    sValidator(
      'query',
      v.object({ imageUrl: v.pipe(v.pipe(v.string(), v.url()), v.description('The image url.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
