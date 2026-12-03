import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmOwners202609CrmOwnersV3Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    email: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 100,
      }),
    ),
  }),
  getCrmOwners202609OwnerIdGetByIdParams: t.Object({
    ownerId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  getCrmOwners202609OwnerIdGetByIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    idProperty: t.Optional(t.UnionEnum(['id', 'userId'], { example: null, default: 'id' })),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
