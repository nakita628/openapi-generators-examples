import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImageFormatSchema } from '../components'

export const brandingHandler = new Hono()
  .get('/Branding/Configuration', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css.css', (c) => { throw new Error('Not implemented') })
  .get(
    '/Branding/Splashscreen',
    sValidator('query', v.partial(v.object({ tag: v.string(), format: ImageFormatSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Branding/Splashscreen', (c) => { throw new Error('Not implemented') })
  .delete('/Branding/Splashscreen', (c) => { throw new Error('Not implemented') })
