import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RenderRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/render/sync',
  tbValidator('json', RenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
