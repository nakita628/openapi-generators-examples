import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CalculateTaxRequestSchema } from '../components'

export const calculateTaxHandler = new Hono().post(
  '/calculateTax',
  sValidator('json', Schema.toStandardSchemaV1(CalculateTaxRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
