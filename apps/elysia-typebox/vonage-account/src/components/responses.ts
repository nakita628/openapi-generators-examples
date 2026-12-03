import { t } from 'elysia'

export const BadCredentialsErrorResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'You did not provide correct credentials.',
      description: 'More detail regarding this error, including the expected value',
    }),
  ),
  instance: t.Optional(
    t.String({ example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf', description: 'Internal Trace ID' }),
  ),
  title: t.Optional(t.String({ example: 'Unauthorized', description: 'Description of the error' })),
  type: t.Optional(
    t.String({
      example: 'https://developer.nexmo.com/api-errors#unauthorized',
      description: 'URL for further information',
    }),
  ),
})
