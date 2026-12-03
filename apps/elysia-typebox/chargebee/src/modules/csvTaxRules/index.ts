import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  CsvTaxRuleSchema,
} from '../../components/schemas'
import { CsvTaxRulesModel } from './model'

export const csvTaxRules = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    CsvTaxRule: CsvTaxRuleSchema,
  })
  .post('/csv_tax_rules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CsvTaxRulesModel.taxes_csv_importHeaders,
    body: CsvTaxRulesModel.taxes_csv_importBody,
    response: {
      200: CsvTaxRulesModel.taxes_csv_importResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['csv_tax_rules'],
      summary: 'Taxes Csv import',
      operationId: 'taxes_csv_import',
      security: [{ BasicAuth: [] }],
    },
  })
