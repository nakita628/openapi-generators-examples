import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputNumberSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Currency - Convert currency',
    tags: ['Finance'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCurrencyConversionSchema)),
  (c) => { throw new Error('Not implemented') },
)
