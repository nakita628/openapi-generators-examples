import { Type, type Static } from 'typebox'

export const StorageConfigSchema = Type.Object(
  {
    applicableGroups: Type.Optional(Type.Array(Type.String())),
    applicableUsers: Type.Optional(Type.Array(Type.String())),
    authMechanism: Type.String(),
    backend: Type.String(),
    backendOptions: Type.Record(Type.String(), Type.Object({})),
    id: Type.Optional(Type.Integer()),
    mountOptions: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    mountPoint: Type.String(),
    priority: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Integer()),
    statusMessage: Type.Optional(Type.String()),
    type: Type.Union([Type.Literal('personal'), Type.Literal('system')]),
    userProvided: Type.Boolean(),
  },
  { ref: 'StorageConfig' },
)

export type StorageConfig = Static<typeof StorageConfigSchema>

export const MountSchema = Type.Object(
  {
    name: Type.String(),
    path: Type.String(),
    type: Type.Literal('dir'),
    backend: Type.String(),
    scope: Type.Union([Type.Literal('system'), Type.Literal('personal')]),
    permissions: Type.Integer(),
    id: Type.Integer(),
    class: Type.String(),
    config: StorageConfigSchema,
  },
  { ref: 'Mount' },
)

export type Mount = Static<typeof MountSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
