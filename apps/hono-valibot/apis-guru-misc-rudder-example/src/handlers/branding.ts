import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { BrandingConfSchema } from '../components'

export const brandingHandler = new Hono()
  .get('/branding', (c) => { throw new Error('Not implemented') })
  .post('/branding', sValidator('json', BrandingConfSchema), (c) => { throw new Error('Not implemented') })
  .post('/branding/reload', (c) => { throw new Error('Not implemented') })
