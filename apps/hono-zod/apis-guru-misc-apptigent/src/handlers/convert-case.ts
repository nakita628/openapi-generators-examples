import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCaseConversionSchema } from '../components'

export const convertCaseHandler = new Hono().post(
  '/ConvertCase',
  sValidator('json', InputCaseConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
