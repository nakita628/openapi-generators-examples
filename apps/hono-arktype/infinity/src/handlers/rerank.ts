import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RerankInputSchema } from '../components'

export const rerankHandler = new Hono().post(
  '/rerank',
  sValidator('json', RerankInputSchema),
  (c) => { throw new Error('Not implemented') },
)
