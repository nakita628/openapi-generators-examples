import { t } from 'elysia'

export const ErrorResponseSchema = t.Object({
  error: t.Object({
    code: t.Optional(t.String({ description: 'A machine-readable error code' })),
    message: t.Optional(t.String({ description: 'A human-readable error message' })),
  }),
})

export const RedirectResponseSchema = t.Object({
  location: t.String({
    format: 'uri',
    description: 'The URL to follow for the long running request',
  }),
  message: t.String({
    description: 'A human-readable message indicating the need to follow the redirect',
  }),
})

export const RenderRequestSchema = t.Union([t.Unknown(), t.Unknown()])

export const RenderResponseSchema = t.Object({
  renderUrl: t.Optional(
    t.String({ format: 'uri', description: 'The URL where the rendered output is stored' }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The size of the rendered output in bytes',
    }),
  ),
})
