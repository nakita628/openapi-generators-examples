import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorResponseSchema = type({
  error: type({
    'code?': type('string').describe('A machine-readable error code'),
    'message?': type('string').describe('A human-readable error message'),
  }),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const RedirectResponseSchema = type({
  location: type('string.url').describe('The URL to follow for the long running request'),
  message: type('string').describe(
    'A human-readable message indicating the need to follow the redirect',
  ),
})

export type RedirectResponse = typeof RedirectResponseSchema.infer

export const RenderRequestSchema = type('unknown | unknown')

export type RenderRequest = typeof RenderRequestSchema.infer

export const RenderResponseSchema = type({
  'renderUrl?': type('string.url').describe('The URL where the rendered output is stored'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the rendered output in bytes'),
})

export type RenderResponse = typeof RenderResponseSchema.infer

export const SecretKeySecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'The Urlbox API uses your secret API key to authenticate. To find your secret key, login to the Urlbox dashboard at https://urlbox.io/dashboard.\n',
  scheme: 'bearer',
  type: 'http',
}

export const postV1RenderSyncHandler = defineHandler({
  json: { '~standard': RenderRequestSchema['~standard'] },
  response: { '~standard': RenderResponseSchema['~standard'] },
})
