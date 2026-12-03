import { t, type UnwrapSchema } from 'elysia'

export const ListimporterrorsModel = {
  ListImportErrorsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListImportErrorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListImportErrorsBody: t.Object({
    importID: t.String({
      pattern: '^import-[0-9a-zA-Z]{17}$',
      minLength: 24,
      maxLength: 24,
      description: 'List import errors request import id.',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'List import errors request max results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'List import errors request next token.',
      }),
    ),
  }),
} as const

export type ListimporterrorsModel = {
  [k in keyof typeof ListimporterrorsModel]: UnwrapSchema<(typeof ListimporterrorsModel)[k]>
}
