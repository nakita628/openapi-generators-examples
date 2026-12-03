import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const imagesHandler = new Hono()
  .get('/Images/General', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/General/:name/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the image.' }),
          type: Schema.String.annotate({
            description: 'Image Type (primary, backdrop, logo, etc).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/MediaInfo', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/MediaInfo/:theme/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.String.annotate({ description: 'The theme to get the image from.' }),
          name: Schema.String.annotate({ description: 'The name of the image.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Images/Ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/Images/Ratings/:theme/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          theme: Schema.String.annotate({ description: 'The theme to get the image from.' }),
          name: Schema.String.annotate({ description: 'The name of the image.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Images/Remote',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
            { description: 'The image url.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
