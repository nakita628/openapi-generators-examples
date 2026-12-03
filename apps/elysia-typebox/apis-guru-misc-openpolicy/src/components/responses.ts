import { t } from 'elysia'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
  _200SingleResultSchema,
  _400Schema,
  _404Schema,
} from './schemas'

export const BadRequestResponseResponseSchema = _400Schema

export const NotFoundResponseResponseSchema = _404Schema

export const ServerErrorResponseResponseSchema = _400Schema

export const SuccessQueryResponseSchema = t.Intersect([
  _200ResultSchema,
  _200MetricsSchema,
  _200ExplanationsSchema,
])

export const SuccessResponseResponseSchema = t.Intersect([
  _200ResultSchema,
  _200ProvenanceSchema,
  _200MetricsSchema,
  _200ExplanationsSchema,
])

export const SuccessResultResponseSchema = _200ResultSchema

export const SuccessSingleResultResponseSchema = _200SingleResultSchema

export const SuccessZipResponseResponseSchema = t.Void()
