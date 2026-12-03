import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StsAuthRequestSchema } from '../components'

export const stsHandler = new Hono().post(
  '/sts/login',
  tbValidator('json', StsAuthRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
