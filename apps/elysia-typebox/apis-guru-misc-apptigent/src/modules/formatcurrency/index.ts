import { Elysia } from 'elysia'
import { InputCurrencyFormatSchema, OutputStringSchema } from '../../components/schemas'
import { FormatcurrencyModel } from './model'

export const formatcurrency = new Elysia()
  .model({ InputCurrencyFormat: InputCurrencyFormatSchema, OutputString: OutputStringSchema })
  .post('/FormatCurrency', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCurrencyFormat',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Finance'],
      summary: 'Currency - Format currency',
      description: 'Apply currency symbol to a numeric value',
      operationId: 'FormatCurrency',
    },
  })
