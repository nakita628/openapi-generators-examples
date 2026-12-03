import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputGenerateUniqueIDSchema } from '../components'

export const generateGuidHandler = new Hono().post(
  '/GenerateGuid',
  sValidator('json', InputGenerateUniqueIDSchema),
  (c) => { throw new Error('Not implemented') },
)
