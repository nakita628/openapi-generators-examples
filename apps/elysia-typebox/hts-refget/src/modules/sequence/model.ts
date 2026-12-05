import { t, type UnwrapSchema } from 'elysia'

export const SequenceModel = {
  sequenceParams: t.Object({ id: t.String({ default: '6681ac2f62509cfc220d78751b8dc524' }) }),
  sequenceQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 })),
    end: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  }),
  sequenceHeaders: t.Object({ range: t.Optional(t.String()) }),
  metadataParams: t.Object({ id: t.String({ default: '6681ac2f62509cfc220d78751b8dc524' }) }),
} as const

export type SequenceModel = {
  [k in keyof typeof SequenceModel]: UnwrapSchema<(typeof SequenceModel)[k]>
}
