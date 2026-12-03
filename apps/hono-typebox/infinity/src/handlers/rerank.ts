import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RerankInputSchema } from '../components'

export const rerankHandler = new Hono().post(
  '/rerank',
  tbValidator('json', RerankInputSchema),
  (c) => { throw new Error('Not implemented') },
)
