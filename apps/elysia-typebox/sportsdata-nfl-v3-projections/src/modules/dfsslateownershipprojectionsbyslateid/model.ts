import { t, type UnwrapSchema } from 'elysia'

export const DfsslateownershipprojectionsbyslateidModel = {
  DfsSlateOwnershipProjectionsBySlateidParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    slateId: t.String(),
  }),
} as const

export type DfsslateownershipprojectionsbyslateidModel = {
  [k in keyof typeof DfsslateownershipprojectionsbyslateidModel]: UnwrapSchema<
    (typeof DfsslateownershipprojectionsbyslateidModel)[k]
  >
}
