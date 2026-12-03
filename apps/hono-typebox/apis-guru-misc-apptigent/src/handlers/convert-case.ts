import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCaseConversionSchema } from '../components'

export const convertCaseHandler = new Hono().post(
  '/ConvertCase',
  tbValidator('json', InputCaseConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
