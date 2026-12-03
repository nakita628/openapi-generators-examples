import { t, type UnwrapSchema } from 'elysia'

export const ValidateModel = {
  validateUrlQuery: t.Object({ url: t.String({ format: 'uri' }) }),
  validateBody: t.Form({
    filename: t.Optional(t.String({ description: 'The file to upload and validate' })),
    source: t.Optional(
      t.String({ description: 'The text of an OpenAPI 3.0.x definition to validate' }),
    ),
  }),
  validateResponse400: t.Unknown(),
} as const

export type ValidateModel = {
  [k in keyof typeof ValidateModel]: UnwrapSchema<(typeof ValidateModel)[k]>
}
