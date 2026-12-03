import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const tagHandler = new Hono().post(
  '/tag',
  sValidator(
    'query',
    z.object({ language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional() }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
