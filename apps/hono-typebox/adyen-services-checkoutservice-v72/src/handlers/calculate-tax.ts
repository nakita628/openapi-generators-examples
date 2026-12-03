import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CalculateTaxRequestSchema } from '../components'

export const calculateTaxHandler = new Hono().post(
  '/calculateTax',
  tbValidator('json', CalculateTaxRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
