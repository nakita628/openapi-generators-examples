import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  postBody: t.Object({
    id: t.Optional(t.String()),
    propWithReadOnly: t.ReadonlyOptional(t.String({ readOnly: true })),
    propWithWriteOnly: t.Optional(t.String({ writeOnly: true })),
  }),
  postResponse200: t.Object({
    id: t.Optional(t.String()),
    propWithReadOnly: t.ReadonlyOptional(t.String({ readOnly: true })),
    propWithWriteOnly: t.Optional(t.String({ writeOnly: true })),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
