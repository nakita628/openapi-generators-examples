import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EmbedSparseRequestSchema } from '../components'

export const embedSparseHandler = new Hono().post(
  '/embed_sparse',
  sValidator('json', EmbedSparseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
