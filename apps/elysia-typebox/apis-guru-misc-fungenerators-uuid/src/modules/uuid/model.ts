import { t, type UnwrapSchema } from 'elysia'

export const UuidModel = {
  getUuidQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  }),
  postUuidQuery: t.Object({ uuidstr: t.String() }),
  getUuidVersionByVersionParams: t.Object({
    version: t.Integer({ format: 'integer', maximum: 9007199254740991 }),
  }),
  getUuidVersionByVersionQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
    type: t.Optional(t.String()),
    text: t.Optional(t.String()),
  }),
} as const

export type UuidModel = { [k in keyof typeof UuidModel]: UnwrapSchema<(typeof UuidModel)[k]> }
