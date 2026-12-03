import { t } from 'elysia'

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const SerpDataSchema = t.Object(
  { query: t.String({ title: 'Query' }), website: t.String({ title: 'Website' }) },
  { title: 'SerpData' },
)
