import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputStringToFileSchema } from '../components'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  sValidator('json', InputStringToFileSchema),
  (c) => { throw new Error('Not implemented') },
)
