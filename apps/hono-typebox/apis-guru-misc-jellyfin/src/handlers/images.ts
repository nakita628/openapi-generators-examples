import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const imagesHandler = new Hono()
  .get('/Images/General', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/General/:name/:type',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ description: 'The name of the image.' }),
        type: Type.String({ description: 'Image Type (primary, backdrop, logo, etc).' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/MediaInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/MediaInfo/:theme/:name',
    tbValidator(
      'param',
      Type.Object({
        theme: Type.String({ description: 'The theme to get the image from.' }),
        name: Type.String({ description: 'The name of the image.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/Ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/Ratings/:theme/:name',
    tbValidator(
      'param',
      Type.Object({
        theme: Type.String({ description: 'The theme to get the image from.' }),
        name: Type.String({ description: 'The name of the image.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Remote',
    tbValidator(
      'query',
      Type.Object({ imageUrl: Type.String({ format: 'uri', description: 'The image url.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
