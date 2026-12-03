import { t } from 'elysia'
import { ErrorSchemaSchema } from './schemas'

export const OAuthCallbackRedirectResponseResponseSchema = t.Void()

export const OAuthAuthorizeRedirectResponseResponseSchema = t.Void()

export const RateLimitResponseResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
  msg: t.Optional(
    t.String({
      example: 'Too many requests. Please try again in a few seconds.',
      description:
        'A basic message describing the rate limit breach. Do not use as an error code identifier.',
    }),
  ),
})

export const BadRequestResponseResponseSchema = ErrorSchemaSchema

export const UnauthorizedResponseResponseSchema = ErrorSchemaSchema

export const ForbiddenResponseResponseSchema = ErrorSchemaSchema

export const InternalServerErrorResponseResponseSchema = ErrorSchemaSchema

export const AccessRefreshTokenRedirectResponseResponseSchema = t.Void()
