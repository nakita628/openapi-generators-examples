import { t, type UnwrapSchema } from 'elysia'

export const ListexporterrorsModel = {
  ListExportErrorsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListExportErrorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListExportErrorsBody: t.Object({
    exportID: t.String({
      pattern: '^export-[0-9a-zA-Z]{17}$',
      minLength: 24,
      maxLength: 24,
      description: 'List export errors request export id.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'List export errors request max results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'List export errors request next token.',
      }),
    ),
  }),
} as const

export type ListexporterrorsModel = {
  [k in keyof typeof ListexporterrorsModel]: UnwrapSchema<(typeof ListexporterrorsModel)[k]>
}
