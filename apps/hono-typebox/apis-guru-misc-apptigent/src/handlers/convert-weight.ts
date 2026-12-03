import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertWeightSchema } from '../components'

export const convertWeightHandler = new Hono().post(
  '/ConvertWeight',
  tbValidator('json', InputConvertWeightSchema),
  (c) => { throw new Error('Not implemented') },
)
