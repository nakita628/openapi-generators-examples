import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BrandingConfSchema } from '../components'

export const brandingHandler = new Hono()
  .get('/branding', (c) => { throw new Error('Not implemented') })
  .post('/branding', sValidator('json', Schema.toStandardSchemaV1(BrandingConfSchema)), (c) => { throw new Error('Not implemented') })
  .post('/branding/reload', (c) => { throw new Error('Not implemented') })
