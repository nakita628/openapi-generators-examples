import { t } from 'elysia'
import {
  GenericErrorSchema,
  PaginationSchema,
  RatePlanSchema,
  ValidationErrorSchema,
} from './schemas'

export const NotFoundResponseResponseSchema = GenericErrorSchema

export const RatePlanOKResponseResponseSchema = RatePlanSchema

export const RatePlansBadRequestResponseResponseSchema = ValidationErrorSchema

export const RatePlansOKResponseResponseSchema = t.Object(
  { data: t.Array(RatePlanSchema, { uniqueItems: true }), pagination: PaginationSchema },
  { description: '' },
)
