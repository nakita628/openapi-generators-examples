import { t } from 'elysia'
import {
  DocumentTranslationErrorSchema,
  ErrorResponseSchema,
  InfrastructureErrorResponseSchema,
} from './schemas'

export const VoiceTranslateJobBadRequestResponseSchema = ErrorResponseSchema

export const BadRequestResponseSchema = ErrorResponseSchema

export const BadRequestGlossariesResponseSchema = t.Object({
  message: t.Optional(t.String({ description: 'Generic description of the error.' })),
  detail: t.Optional(t.String({ description: 'More specific description of the error.' })),
})

export const UnauthorizedResponseSchema = ErrorResponseSchema

export const ForbiddenResponseSchema = ErrorResponseSchema

export const ForbiddenScopedResponseSchema = ErrorResponseSchema

export const ForbiddenGlossariesResponseSchema = ErrorResponseSchema

export const NotFoundResponseSchema = ErrorResponseSchema

export const NotFound404DocTransDownloadResponseSchema = DocumentTranslationErrorSchema

export const PayloadTooLargeResponseSchema = ErrorResponseSchema

export const URITooLongResponseSchema = t.Union([
  ErrorResponseSchema,
  InfrastructureErrorResponseSchema,
])

export const UnsupportedMediaTypeGlossariesResponseSchema = ErrorResponseSchema

export const TooManyRequestsResponseSchema = ErrorResponseSchema

export const QuotaExceededResponseSchema = ErrorResponseSchema

export const QuotaExceededGlossariesResponseSchema = ErrorResponseSchema

export const BadRequestSpokenTermsResponseSchema = ErrorResponseSchema

export const ForbiddenSpokenTermsResponseSchema = ErrorResponseSchema

export const QuotaExceededSpokenTermsResponseSchema = ErrorResponseSchema

export const UnsupportedMediaTypeResponseSchema = ErrorResponseSchema

export const InternalServerErrorResponseSchema = t.Union([
  ErrorResponseSchema,
  InfrastructureErrorResponseSchema,
])

export const ServiceUnavailableResponseSchema = t.Union([
  ErrorResponseSchema,
  InfrastructureErrorResponseSchema,
])

export const ServiceUnavailable503DocTransDownloadResponseSchema = DocumentTranslationErrorSchema
