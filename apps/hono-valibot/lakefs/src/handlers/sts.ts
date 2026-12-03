import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StsAuthRequestSchema } from '../components'

export const stsHandler = new Hono().post(
  '/sts/login',
  sValidator('json', StsAuthRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
