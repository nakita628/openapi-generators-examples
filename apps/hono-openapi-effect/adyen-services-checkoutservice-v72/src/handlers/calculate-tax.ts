import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CalculateTaxRequestSchema,
  CalculateTaxResponseSchema,
  CheckoutErrorResponseEntitySchema,
} from '../components'

export const calculateTaxHandler = new Hono().post(
  '/calculateTax',
  describeRoute({
    tags: ['Utility'],
    summary: 'Calculate the tax for a transaction.',
    description:
      'Calculates the applicable tax, for example the India Liberalised Remittance Scheme Tax Collected at Source, based on the taxable amount and the tax calculation context. The response returns the canonical calculation and an opaque token that you submit in /payments. Use taxCalculation.totalAmount as the amount in /payments.',
    operationId: 'post-calculateTax',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CalculateTaxResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutErrorResponseEntitySchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(CalculateTaxRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
