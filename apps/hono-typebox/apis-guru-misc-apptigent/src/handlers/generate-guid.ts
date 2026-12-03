import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputGenerateUniqueIDSchema } from '../components'

export const generateGuidHandler = new Hono().post(
  '/GenerateGuid',
  tbValidator('json', InputGenerateUniqueIDSchema),
  (c) => { throw new Error('Not implemented') },
)
