import { t } from 'elysia'
import {
  BulkPaymentInitiationJsonSchema,
  ConfirmationOfFundsSchema,
  ConsentsSchema,
  PaymentInitiationJsonSchema,
  PeriodicPaymentInitiationJsonSchema,
  SigningBasketSchema,
} from './schemas'

export const ConfirmationOfFundsRequestBodySchema = ConfirmationOfFundsSchema

export const ConsentsRequestBodySchema = ConsentsSchema

export const PaymentInitiationRequestBodySchema = t.Union([
  PaymentInitiationJsonSchema,
  PeriodicPaymentInitiationJsonSchema,
  BulkPaymentInitiationJsonSchema,
])

export const SigningBasketRequestBodySchema = SigningBasketSchema
