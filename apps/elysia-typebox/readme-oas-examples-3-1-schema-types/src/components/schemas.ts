import { t } from 'elysia'

export const StringEnumSchema = t.UnionEnum(['available', 'pending', 'sold'], {
  default: undefined,
})

export const CircularSchema = t.Recursive((Self) =>
  t.Object({ string: t.Optional(t.String()), children: t.Optional(t.Array(Self)) }),
)
