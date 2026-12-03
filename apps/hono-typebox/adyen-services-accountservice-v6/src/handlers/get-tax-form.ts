import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetTaxFormRequestSchema } from '../components'

export const getTaxFormHandler = new Hono().post(
  '/getTaxForm',
  tbValidator('json', GetTaxFormRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
