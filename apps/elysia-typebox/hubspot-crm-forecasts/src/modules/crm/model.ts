import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmObjects202609ObjectTypeCrmObjects202609BetaObjectTypeParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeCrmObjects202609BetaObjectTypeQuery: t.Object({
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
  postCrmObjects202609ObjectTypeSearchCrmObjects202609BetaObjectTypeSearchParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeObjectIdCrmObjects202609BetaObjectTypeObjectIdParams: t.Object({
    objectId: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeObjectIdCrmObjects202609BetaObjectTypeObjectIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    associations: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    idProperty: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    propertiesWithHistory: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
