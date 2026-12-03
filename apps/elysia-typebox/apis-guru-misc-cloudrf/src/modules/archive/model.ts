import { t, type UnwrapSchema } from 'elysia'

export const ArchiveModel = {
  deleteModuleQuery: t.Object({ cid: t.Integer({ maximum: 9007199254740991 }) }),
  deleteNetworkQuery: t.Object({ nid: t.String() }),
  exportModuleQuery: t.Object({
    file: t.String(),
    fmt: t.UnionEnum(['kml', 'kml', 'kmzppa', 'shp', 'tiff'], { default: undefined }),
  }),
  listQuery: t.Object({
    n: t.Optional(t.Number({ format: 'float' })),
    e: t.Optional(t.Number({ format: 'float' })),
    s: t.Optional(t.Number({ format: 'float' })),
    w: t.Optional(t.Number({ format: 'float' })),
  }),
} as const

export type ArchiveModel = {
  [k in keyof typeof ArchiveModel]: UnwrapSchema<(typeof ArchiveModel)[k]>
}
