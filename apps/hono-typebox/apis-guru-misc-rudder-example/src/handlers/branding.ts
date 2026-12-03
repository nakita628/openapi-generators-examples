import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BrandingConfSchema } from '../components'

export const brandingHandler = new Hono()
  .get('/branding', (c) => { throw new Error('Not implemented') })
  .post('/branding', tbValidator('json', BrandingConfSchema), (c) => { throw new Error('Not implemented') })
  .post('/branding/reload', (c) => { throw new Error('Not implemented') })
