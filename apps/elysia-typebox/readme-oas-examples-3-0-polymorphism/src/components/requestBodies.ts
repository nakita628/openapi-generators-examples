import { t } from 'elysia'
import { String1Schema, String2Schema } from './schemas'

export const NestedOneOfRefRequestBodySchema = t.Object(
  { config: t.Optional(t.Union([String1Schema, String2Schema])) },
  { additionalProperties: false },
)
