import { t, type UnwrapSchema } from 'elysia'

export const AccountcopyindexModel = {
  accountCopyIndexQuery: t.Object({
    sourceIndexName: t.String(),
    destinationAppID: t.String(),
    destinationApiKey: t.String(),
    destinationIndexName: t.String(),
    batchSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1000 })),
  }),
} as const

export type AccountcopyindexModel = {
  [k in keyof typeof AccountcopyindexModel]: UnwrapSchema<(typeof AccountcopyindexModel)[k]>
}
