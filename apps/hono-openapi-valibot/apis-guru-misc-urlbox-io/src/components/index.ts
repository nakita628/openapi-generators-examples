import * as v from 'valibot'

export const ErrorResponseSchema = v.pipe(
  v.object({
    error: v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('A machine-readable error code')),
        message: v.pipe(v.string(), v.description('A human-readable error message')),
      }),
    ),
  }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const RedirectResponseSchema = v.pipe(
  v.object({
    location: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL to follow for the long running request'),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message indicating the need to follow the redirect'),
    ),
  }),
  v.metadata({ ref: 'RedirectResponse' }),
)

export type RedirectResponse = v.InferOutput<typeof RedirectResponseSchema>

export const RenderRequestSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.metadata({ ref: 'RenderRequest' }),
)

export type RenderRequest = v.InferOutput<typeof RenderRequestSchema>

export const RenderResponseSchema = v.pipe(
  v.partial(
    v.object({
      renderUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL where the rendered output is stored'),
      ),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the rendered output in bytes'),
      ),
    }),
  ),
  v.metadata({ ref: 'RenderResponse' }),
)

export type RenderResponse = v.InferOutput<typeof RenderResponseSchema>

export const SecretKeySecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'The Urlbox API uses your secret API key to authenticate. To find your secret key, login to the Urlbox dashboard at https://urlbox.io/dashboard.\n',
  scheme: 'bearer',
  type: 'http',
}
