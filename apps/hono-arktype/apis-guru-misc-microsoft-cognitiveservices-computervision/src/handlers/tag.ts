import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImageUrlSchema } from '../components'

export const tagHandler = new Hono().post(
  '/tag',
  sValidator('query', type({ 'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'" })),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
