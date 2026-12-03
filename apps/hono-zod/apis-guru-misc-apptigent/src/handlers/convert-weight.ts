import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertWeightSchema } from '../components'

export const convertWeightHandler = new Hono().post(
  '/ConvertWeight',
  sValidator('json', InputConvertWeightSchema),
  (c) => { throw new Error('Not implemented') },
)
