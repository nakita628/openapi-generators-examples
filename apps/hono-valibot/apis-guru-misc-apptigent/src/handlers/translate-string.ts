import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputTranslateStringSchema } from '../components'

export const translateStringHandler = new Hono().post(
  '/TranslateString',
  sValidator('json', InputTranslateStringSchema),
  (c) => { throw new Error('Not implemented') },
)
