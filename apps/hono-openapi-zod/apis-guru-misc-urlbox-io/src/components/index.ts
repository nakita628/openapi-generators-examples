import * as z from 'zod'

export const ErrorResponseSchema = z
  .object({
    error: z.object({
      code: z.string().meta({ description: 'A machine-readable error code' }).exactOptional(),
      message: z.string().meta({ description: 'A human-readable error message' }).exactOptional(),
    }),
  })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const RedirectResponseSchema = z
  .object({
    location: z.url().meta({ description: 'The URL to follow for the long running request' }),
    message: z
      .string()
      .meta({ description: 'A human-readable message indicating the need to follow the redirect' }),
  })
  .meta({ ref: 'RedirectResponse' })

export type RedirectResponse = z.infer<typeof RedirectResponseSchema>

export const RenderRequestSchema = z.xor([z.any(), z.any()]).meta({ ref: 'RenderRequest' })

export type RenderRequest = z.infer<typeof RenderRequestSchema>

export const RenderResponseSchema = z
  .object({
    renderUrl: z
      .url()
      .meta({ description: 'The URL where the rendered output is stored' })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the rendered output in bytes' })
      .exactOptional(),
  })
  .meta({ ref: 'RenderResponse' })

export type RenderResponse = z.infer<typeof RenderResponseSchema>

export const SecretKeySecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'The Urlbox API uses your secret API key to authenticate. To find your secret key, login to the Urlbox dashboard at https://urlbox.io/dashboard.\n',
  scheme: 'bearer',
  type: 'http',
}
