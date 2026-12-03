import { t } from 'elysia'
import {
  BadRequestResponseSchema,
  GetApiResourceCoverageResponseSchema,
  GetApiResourceResponseSchema,
  GetApiResponseSchema,
  GetApisResponseSchema,
  GetConnectorResourceResponseSchema,
  GetConnectorResponseSchema,
  GetConnectorsResponseSchema,
  NotFoundResponseSchema,
  PaymentRequiredResponseSchema,
  TooManyRequestsResponseSchema,
  UnauthorizedResponseSchema,
  UnexpectedErrorResponseSchema,
} from './schemas'

export const BadRequestResponseResponseSchema = BadRequestResponseSchema

export const GetApiResourceCoverageResponseResponseSchema = GetApiResourceCoverageResponseSchema

export const GetApiResourceResponseResponseSchema = GetApiResourceResponseSchema

export const GetApiResponseResponseSchema = GetApiResponseSchema

export const GetApisResponseResponseSchema = GetApisResponseSchema

export const GetConnectorDocResponseResponseSchema = t.Void()

export const GetConnectorResourceResponseResponseSchema = GetConnectorResourceResponseSchema

export const GetConnectorResponseResponseSchema = GetConnectorResponseSchema

export const GetConnectorsResponseResponseSchema = GetConnectorsResponseSchema

export const NotFoundResponseResponseSchema = NotFoundResponseSchema

export const PaymentRequiredResponseResponseSchema = PaymentRequiredResponseSchema

export const TooManyRequestsResponseResponseSchema = TooManyRequestsResponseSchema

export const UnauthorizedResponseResponseSchema = UnauthorizedResponseSchema

export const UnexpectedErrorResponseResponseSchema = UnexpectedErrorResponseSchema
