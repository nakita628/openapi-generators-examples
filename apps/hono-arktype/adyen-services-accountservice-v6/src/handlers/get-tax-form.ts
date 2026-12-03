import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetTaxFormRequestSchema } from '../components'

export const getTaxFormHandler = new Hono().post(
  '/getTaxForm',
  sValidator('json', GetTaxFormRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
