import { t, type UnwrapSchema } from 'elysia'

export const ExtensionsModel = {
  getExtensionTransactionsQuery: t.Object({
    extension_id: t.String(),
    id: t.Optional(t.Array(t.String())),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  getExtensionConfigurationSegmentQuery: t.Object({
    broadcaster_id: t.Optional(t.String()),
    extension_id: t.String(),
    segment: t.UnionEnum(['broadcaster', 'developer', 'global'], { default: undefined }),
  }),
  setExtensionRequiredConfigurationQuery: t.Object({ broadcaster_id: t.String() }),
  getExtensionLiveChannelsQuery: t.Object({
    extension_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  createExtensionSecretQuery: t.Object({
    extension_id: t.String(),
    delay: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  sendExtensionChatMessageQuery: t.Object({ broadcaster_id: t.String() }),
  getExtensionsQuery: t.Object({
    extension_id: t.String(),
    extension_version: t.Optional(t.String()),
  }),
  getReleasedExtensionsQuery: t.Object({
    extension_id: t.String(),
    extension_version: t.Optional(t.String()),
  }),
} as const

export type ExtensionsModel = {
  [k in keyof typeof ExtensionsModel]: UnwrapSchema<(typeof ExtensionsModel)[k]>
}
