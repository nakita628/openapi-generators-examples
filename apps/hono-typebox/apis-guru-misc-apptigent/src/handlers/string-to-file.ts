import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputStringToFileSchema } from '../components'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  tbValidator('json', InputStringToFileSchema),
  (c) => { throw new Error('Not implemented') },
)
