import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmObjects202609ObjectTypeCrmObjects202603ObjectTypeParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeCrmObjects202603ObjectTypeQuery: t.Object({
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
  postCrmObjects202609ObjectTypeCrmObjects202603ObjectTypeParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchArchiveCrmObjects202603ObjectTypeBatchArchiveParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchCreateCrmObjects202603ObjectTypeBatchCreateParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchReadCrmObjects202603ObjectTypeBatchReadParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchReadCrmObjects202603ObjectTypeBatchReadQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  postCrmObjects202609ObjectTypeBatchUpdateCrmObjects202603ObjectTypeBatchUpdateParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchUpsertCrmObjects202603ObjectTypeBatchUpsertParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeMergeCrmObjects202603ObjectTypeMergeParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeSearchCrmObjects202603ObjectTypeSearchParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeObjectIdCrmObjects202603ObjectTypeObjectIdParams: t.Object({
    objectId: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeObjectIdCrmObjects202603ObjectTypeObjectIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    associations: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    idProperty: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    propertiesWithHistory: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  deleteCrmObjects202609ObjectTypeObjectIdCrmObjects202603ObjectTypeObjectIdParams: t.Object({
    objectId: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  patchCrmObjects202609ObjectTypeObjectIdCrmObjects202603ObjectTypeObjectIdParams: t.Object({
    objectId: t.String({ example: null }),
    objectType: t.String({ example: null }),
  }),
  patchCrmObjects202609ObjectTypeObjectIdCrmObjects202603ObjectTypeObjectIdQuery: t.Object({
    idProperty: t.Optional(t.String({ example: null })),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
