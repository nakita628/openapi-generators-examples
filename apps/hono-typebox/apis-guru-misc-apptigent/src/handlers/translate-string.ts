import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputTranslateStringSchema } from '../components'

export const translateStringHandler = new Hono().post(
  '/TranslateString',
  tbValidator('json', InputTranslateStringSchema),
  (c) => { throw new Error('Not implemented') },
)
