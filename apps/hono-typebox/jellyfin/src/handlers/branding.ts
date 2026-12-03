import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageFormatSchema } from '../components'

export const brandingHandler = new Hono()
  .get('/Branding/Configuration', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css.css', (c) => { throw new Error('Not implemented') })
  .get(
    '/Branding/Splashscreen',
    tbValidator(
      'query',
      Type.Object({ tag: Type.Optional(Type.String()), format: Type.Optional(ImageFormatSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Branding/Splashscreen', (c) => { throw new Error('Not implemented') })
  .delete('/Branding/Splashscreen', (c) => { throw new Error('Not implemented') })
