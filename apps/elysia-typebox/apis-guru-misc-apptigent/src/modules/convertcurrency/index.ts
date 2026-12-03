import { Elysia } from 'elysia'
import {
  InputCurrencyConversionSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertcurrencyModel } from './model'

export const convertcurrency = new Elysia()
  .model({
    InputCurrencyConversion: InputCurrencyConversionSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertCurrency', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCurrencyConversion',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Finance'],
      summary: 'Currency - Convert currency',
      description: 'Calculate monetary value in a different currency',
      operationId: 'ConvertCurrency',
    },
  })
