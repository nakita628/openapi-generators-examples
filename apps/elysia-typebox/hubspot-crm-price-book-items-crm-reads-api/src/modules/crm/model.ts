import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmObjects202609ObjectTypeParams: t.Object({ objectType: t.String({ example: null }) }),
  getCrmObjects202609ObjectTypeQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    associations: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 10,
      }),
    ),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    propertiesWithHistory: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  postCrmObjects202609ObjectTypeBatchReadParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchReadQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  getCrmObjects202609ObjectTypeObjectIdParams: t.Object({
    objectId: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeObjectIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    associations: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    idProperty: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    propertiesWithHistory: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
