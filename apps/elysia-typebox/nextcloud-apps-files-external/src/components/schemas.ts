import { t } from 'elysia'

export const StorageConfigSchema = t.Object({
  applicableGroups: t.Optional(t.Array(t.String())),
  applicableUsers: t.Optional(t.Array(t.String())),
  authMechanism: t.String(),
  backend: t.String(),
  backendOptions: t.Record(t.String(), t.Object({})),
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  mountOptions: t.Optional(t.Record(t.String(), t.Object({}))),
  mountPoint: t.String(),
  priority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  statusMessage: t.Optional(t.String()),
  type: t.UnionEnum(['personal', 'system'], { default: undefined }),
  userProvided: t.Boolean(),
})

export const MountSchema = t.Object({
  name: t.String(),
  path: t.String(),
  type: t.Literal('dir'),
  backend: t.String(),
  scope: t.UnionEnum(['system', 'personal'], { default: undefined }),
  permissions: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  class: t.String(),
  config: StorageConfigSchema,
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})
