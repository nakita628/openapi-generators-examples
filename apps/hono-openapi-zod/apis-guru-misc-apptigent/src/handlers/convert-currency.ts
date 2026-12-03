import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputCurrencyConversionSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../components'

export const convertCurrencyHandler = new Hono().post(
  '/ConvertCurrency',
  describeRoute({
    description: 'Calculate monetary value in a different currency',
    operationId: 'ConvertCurrency',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputNumberSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Currency - Convert currency',
    tags: ['Finance'],
  }),
  validator('json', InputCurrencyConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
