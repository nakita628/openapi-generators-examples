import { t, type UnwrapSchema } from 'elysia'

export const OwnershipModel = {
  getOwnershipQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postOwnershipInstallQuery: t.Object({
    appId: t.String(),
    userId: t.String(),
    modelId: t.Optional(t.String()),
    model: t.Optional(t.String()),
    customData: t.Optional(t.String()),
  }),
  postOwnershipUninstallByOwnershipIdParams: t.Object({ ownershipId: t.String() }),
  postOwnershipUninstallByOwnershipIdQuery: t.Object({
    userId: t.String(),
    cancelOwnership: t.Optional(t.Boolean()),
    customData: t.Optional(t.String()),
  }),
  getOwnershipByOwnershipIdParams: t.Object({ ownershipId: t.String() }),
  postOwnershipByOwnershipIdParams: t.Object({ ownershipId: t.String() }),
  postOwnershipByOwnershipIdQuery: t.Object({
    customData: t.Optional(t.String()),
    expires: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  patchOwnershipByOwnershipIdParams: t.Object({ ownershipId: t.String() }),
  patchOwnershipByOwnershipIdQuery: t.Object({
    customData: t.Optional(t.String()),
    expires: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type OwnershipModel = {
  [k in keyof typeof OwnershipModel]: UnwrapSchema<(typeof OwnershipModel)[k]>
}
