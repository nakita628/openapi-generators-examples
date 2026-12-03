import { t } from 'elysia'

export const ErrorSchema = t.Object({
  error: t.Object({ name: t.String(), message: t.String() }),
  request: t.Object({ method: t.String(), url: t.String() }),
  response: t.Object({ statusCode: t.Number() }),
})

export const JsonObjectSchema = t.Record(t.String(), t.Unknown())
