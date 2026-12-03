import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const imagesHandler = new Hono()
  .get('/Images/General', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/General/:name/:type',
    sValidator(
      'param',
      z.object({
        name: z.string().meta({ description: 'The name of the image.' }),
        type: z.string().meta({ description: 'Image Type (primary, backdrop, logo, etc).' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/MediaInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/MediaInfo/:theme/:name',
    sValidator(
      'param',
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/Ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/Ratings/:theme/:name',
    sValidator(
      'param',
      z.object({
        theme: z.string().meta({ description: 'The theme to get the image from.' }),
        name: z.string().meta({ description: 'The name of the image.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Remote',
    sValidator('query', z.object({ imageUrl: z.url().meta({ description: 'The image url.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
