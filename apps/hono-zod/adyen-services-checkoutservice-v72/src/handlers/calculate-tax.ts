import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CalculateTaxRequestSchema } from '../components'

export const calculateTaxHandler = new Hono().post(
  '/calculateTax',
  sValidator('json', CalculateTaxRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
