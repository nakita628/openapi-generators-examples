import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RenderRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/render/sync',
  sValidator('json', RenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
