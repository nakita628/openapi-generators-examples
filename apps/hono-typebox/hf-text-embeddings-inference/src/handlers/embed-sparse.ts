import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EmbedSparseRequestSchema } from '../components'

export const embedSparseHandler = new Hono().post(
  '/embed_sparse',
  tbValidator('json', EmbedSparseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
