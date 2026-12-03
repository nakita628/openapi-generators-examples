import { Type, type Static } from 'typebox'

export const ErrorResponseSchema = Type.Object(
  {
    error: Type.Object({
      code: Type.Optional(Type.String({ description: 'A machine-readable error code' })),
      message: Type.Optional(Type.String({ description: 'A human-readable error message' })),
    }),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const RedirectResponseSchema = Type.Object(
  {
    location: Type.String({
      format: 'uri',
      description: 'The URL to follow for the long running request',
    }),
    message: Type.String({
      description: 'A human-readable message indicating the need to follow the redirect',
    }),
  },
  { ref: 'RedirectResponse' },
)

export type RedirectResponse = Static<typeof RedirectResponseSchema>

export const RenderRequestSchema = Type.Union([Type.Any(), Type.Any()], { ref: 'RenderRequest' })

export type RenderRequest = Static<typeof RenderRequestSchema>

export const RenderResponseSchema = Type.Object(
  {
    renderUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL where the rendered output is stored' }),
    ),
    size: Type.Optional(Type.Integer({ description: 'The size of the rendered output in bytes' })),
  },
  { ref: 'RenderResponse' },
)

export type RenderResponse = Static<typeof RenderResponseSchema>

export const SecretKeySecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'The Urlbox API uses your secret API key to authenticate. To find your secret key, login to the Urlbox dashboard at https://urlbox.io/dashboard.\n',
  scheme: 'bearer',
  type: 'http',
}
