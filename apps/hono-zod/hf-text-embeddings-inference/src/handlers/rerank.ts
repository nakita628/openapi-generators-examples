import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RerankRequestSchema } from '../components'

export const rerankHandler = new Hono().post(
  '/rerank',
  sValidator('json', RerankRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
