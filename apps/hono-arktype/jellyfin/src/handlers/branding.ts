import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageFormatSchema } from '../components'

export const brandingHandler = new Hono()
  .get('/Branding/Configuration', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css', (c) => { throw new Error('Not implemented') })
  .get('/Branding/Css.css', (c) => { throw new Error('Not implemented') })
  .get(
    '/Branding/Splashscreen',
    sValidator('query', type({ 'tag?': 'string', 'format?': ImageFormatSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Branding/Splashscreen', (c) => { throw new Error('Not implemented') })
  .delete('/Branding/Splashscreen', (c) => { throw new Error('Not implemented') })
