import { t } from 'elysia'

export const CodeSchema = t.String({
  description: 'The standardized product code in UPC/EAN format.',
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.String({ example: '329576019311', description: 'The provided code.' })),
  codeType: t.Optional(t.Unknown()),
  error: t.String({
    example: 'The provided code is not in a recognized format.',
    description: 'A human readable error message.',
  }),
})
