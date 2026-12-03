import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmProperties202609ObjectTypeCrmProperties202509ObjectTypeParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmProperties202609ObjectTypeCrmProperties202509ObjectTypeQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    dataSensitivity: t.Optional(
      t.UnionEnum(['highly_sensitive', 'non_sensitive', 'sensitive'], {
        example: null,
        default: 'non_sensitive',
      }),
    ),
    locale: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.String({ example: null })),
  }),
  postCrmProperties202609ObjectTypeCrmProperties202509ObjectTypeParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmProperties202609ObjectTypeBatchArchiveCrmProperties202509ObjectTypeBatchArchiveParams:
    t.Object({ objectType: t.String({ example: null }) }),
  postCrmProperties202609ObjectTypeBatchCreateCrmProperties202509ObjectTypeBatchCreateParams:
    t.Object({ objectType: t.String({ example: null }) }),
  postCrmProperties202609ObjectTypeBatchReadCrmProperties202509ObjectTypeBatchReadParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmProperties202609ObjectTypeBatchReadCrmProperties202509ObjectTypeBatchReadQuery: t.Object({
    locale: t.Optional(t.String({ example: null })),
  }),
  getCrmProperties202609ObjectTypeGroupsCrmProperties202509ObjectTypeGroupsParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmProperties202609ObjectTypeGroupsCrmProperties202509ObjectTypeGroupsQuery: t.Object({
    locale: t.Optional(t.String({ example: null })),
  }),
  postCrmProperties202609ObjectTypeGroupsCrmProperties202509ObjectTypeGroupsParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmProperties202609ObjectTypeGroupsGroupNameCrmProperties202509ObjectTypeGroupsGroupNameParams:
    t.Object({ groupName: t.String({ example: null }), objectType: t.String({ example: null }) }),
  getCrmProperties202609ObjectTypeGroupsGroupNameCrmProperties202509ObjectTypeGroupsGroupNameQuery:
    t.Object({ locale: t.Optional(t.String({ example: null })) }),
  deleteCrmProperties202609ObjectTypeGroupsGroupNameCrmProperties202509ObjectTypeGroupsGroupNameParams:
    t.Object({ groupName: t.String({ example: null }), objectType: t.String({ example: null }) }),
  patchCrmProperties202609ObjectTypeGroupsGroupNameCrmProperties202509ObjectTypeGroupsGroupNameParams:
    t.Object({ groupName: t.String({ example: null }), objectType: t.String({ example: null }) }),
  getCrmProperties202609ObjectTypePropertyNameCrmProperties202509ObjectTypePropertyNameParams:
    t.Object({
      objectType: t.String({ example: null }),
      propertyName: t.String({ example: null }),
    }),
  getCrmProperties202609ObjectTypePropertyNameCrmProperties202509ObjectTypePropertyNameQuery:
    t.Object({
      archived: t.Optional(t.Boolean({ example: null, default: false })),
      dataSensitivity: t.Optional(
        t.UnionEnum(['highly_sensitive', 'non_sensitive', 'sensitive'], {
          example: null,
          default: 'non_sensitive',
        }),
      ),
      locale: t.Optional(t.String({ example: null })),
      properties: t.Optional(t.String({ example: null })),
    }),
  deleteCrmProperties202609ObjectTypePropertyNameCrmProperties202509ObjectTypePropertyNameParams:
    t.Object({
      objectType: t.String({ example: null }),
      propertyName: t.String({ example: null }),
    }),
  patchCrmProperties202609ObjectTypePropertyNameCrmProperties202509ObjectTypePropertyNameParams:
    t.Object({
      objectType: t.String({ example: null }),
      propertyName: t.String({ example: null }),
    }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
