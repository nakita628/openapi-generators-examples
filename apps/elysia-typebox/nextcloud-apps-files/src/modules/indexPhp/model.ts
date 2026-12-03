import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  apiGetThumbnailParams: t.Object({
    x: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    y: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    file: t.String({ pattern: '^.+$' }),
  }),
  apiGetThumbnailResponse400: t.Object({ message: t.Optional(t.String()) }),
  apiGetThumbnailResponse401: t.Object({ message: t.String() }),
  apiGetThumbnailResponse404: t.Object({ message: t.Optional(t.String()) }),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
