import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ImageUrlSchema } from '../components'

export const tagHandler = new Hono().post(
  '/tag',
  sValidator(
    'query',
    v.object({ language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en') }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
