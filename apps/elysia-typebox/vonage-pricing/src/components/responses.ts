import { t } from 'elysia'

export const BadRequestErrorResponseSchema = t.Object({
  error_title: t.String({ example: 'Bad Request' }),
  invalid_parameters: t.Object({
    message: t.Optional(t.String({ example: 'Is required' })),
    parameter: t.Optional(t.String({ example: 'country' })),
  }),
  type: t.String({ example: 'BAD_REQUEST' }),
})

export const NotFoundErrorResponseSchema = t.Void()

export const TooManyRequestsErrorResponseSchema = t.Void()

export const UnauthorizedErrorResponseSchema = t.Object({
  code: t.String({ example: '401' }),
  currency: t.String({ example: 'EUR' }),
  'error-code-label': t.String({ example: 'authentication failed' }),
})
