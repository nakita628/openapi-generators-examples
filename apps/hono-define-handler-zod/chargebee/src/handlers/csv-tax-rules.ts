import { Hono } from 'hono'
import { postCsvTaxRulesHandler } from '../routes'

export const csvTaxRulesHandler = new Hono().post(
  '/csv_tax_rules',
  postCsvTaxRulesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
