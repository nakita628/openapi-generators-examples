import { t, type UnwrapSchema } from 'elysia'

export const ConvertModel = {
  convertUrlQuery: t.Object({ url: t.String({ format: 'uri' }) }),
  convertUrlResponse200: t.Unknown(),
  convertBody: t.Form({
    filename: t.Optional(t.String({ description: 'The file to upload and convert' })),
    source: t.Optional(
      t.String({ description: 'The text of a Swagger 2.0 definition to convert' }),
    ),
    validate: t.Optional(t.Literal('on')),
  }),
  convertResponse200: t.Unknown(),
  convertResponse400: t.Unknown(),
} as const

export type ConvertModel = {
  [k in keyof typeof ConvertModel]: UnwrapSchema<(typeof ConvertModel)[k]>
}
