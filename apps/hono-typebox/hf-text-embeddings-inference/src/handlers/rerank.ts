import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RerankRequestSchema } from '../components'

export const rerankHandler = new Hono().post(
  '/rerank',
  tbValidator('json', RerankRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
