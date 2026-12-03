import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputCurrencyFormatSchema, OutputStringSchema } from '../components'

export const formatCurrencyHandler = new Hono().post(
  '/FormatCurrency',
  describeRoute({
    description: 'Apply currency symbol to a numeric value',
    operationId: 'FormatCurrency',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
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
    summary: 'Currency - Format currency',
    tags: ['Finance'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputCurrencyFormatSchema)),
  (c) => { throw new Error('Not implemented') },
)
