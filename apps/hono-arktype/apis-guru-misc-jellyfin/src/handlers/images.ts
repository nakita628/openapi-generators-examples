import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const imagesHandler = new Hono()
  .get('/Images/General', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/General/:name/:type',
    sValidator(
      'param',
      type({
        name: type('string').describe('The name of the image.'),
        type: type('string').describe('Image Type (primary, backdrop, logo, etc).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/MediaInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/MediaInfo/:theme/:name',
    sValidator(
      'param',
      type({
        theme: type('string').describe('The theme to get the image from.'),
        name: type('string').describe('The name of the image.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/Ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/Ratings/:theme/:name',
    sValidator(
      'param',
      type({
        theme: type('string').describe('The theme to get the image from.'),
        name: type('string').describe('The name of the image.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Remote',
    sValidator('query', type({ imageUrl: type('string.url').describe('The image url.') })),
    (c) => { throw new Error('Not implemented') },
  )
