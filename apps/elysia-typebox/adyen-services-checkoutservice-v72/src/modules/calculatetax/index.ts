import { Elysia } from 'elysia'
import {
  CalculateTaxRequestSchema,
  CalculateTaxResponseSchema,
  CalculationTypeSchema,
  CheckoutErrorResponseEntitySchema,
  LrsContextSchema,
  RemittancePurposeSchema,
  SublimitStatusSchema,
  TaxAmountSchema,
  TaxCalculationSchema,
  TaxCalculationComponentSchema,
  TaxCalculationContextSchema,
  TaxableAmountSchema,
} from '../../components/schemas'
import { CalculatetaxModel } from './model'

export const calculatetax = new Elysia()
  .model({
    CalculateTaxRequest: CalculateTaxRequestSchema,
    CalculateTaxResponse: CalculateTaxResponseSchema,
    CalculationType: CalculationTypeSchema,
    CheckoutErrorResponseEntity: CheckoutErrorResponseEntitySchema,
    LrsContext: LrsContextSchema,
    RemittancePurpose: RemittancePurposeSchema,
    SublimitStatus: SublimitStatusSchema,
    TaxAmount: TaxAmountSchema,
    TaxCalculation: TaxCalculationSchema,
    TaxCalculationComponent: TaxCalculationComponentSchema,
    TaxCalculationContext: TaxCalculationContextSchema,
    TaxableAmount: TaxableAmountSchema,
  })
  .post('/calculateTax', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CalculateTaxRequest',
    response: {
      200: 'CalculateTaxResponse',
      400: 'CheckoutErrorResponseEntity',
      401: 'CheckoutErrorResponseEntity',
      403: 'CheckoutErrorResponseEntity',
      422: 'CheckoutErrorResponseEntity',
      500: 'CheckoutErrorResponseEntity',
    },
    detail: {
      tags: ['Utility'],
      summary: 'Calculate the tax for a transaction.',
      description:
        'Calculates the applicable tax, for example the India Liberalised Remittance Scheme Tax Collected at Source, based on the taxable amount and the tax calculation context. The response returns the canonical calculation and an opaque token that you submit in /payments. Use taxCalculation.totalAmount as the amount in /payments.',
      operationId: 'post-calculateTax',
    },
  })
