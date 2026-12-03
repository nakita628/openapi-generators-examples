import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeGetPageBetweenTwoObjectTypesParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateBatchCreateParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeBatchRemoveParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateBatchUpdateParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabelsGetPageParams: t.Object({
    fromObjectType: t.String({ example: null }),
    toObjectType: t.String({ example: null }),
  }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabelsUpdateParams: t.Object({
    fromObjectType: t.String({ example: null }),
    toObjectType: t.String({ example: null }),
  }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabelsCreateParams: t.Object({
    fromObjectType: t.String({ example: null }),
    toObjectType: t.String({ example: null }),
  }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdRemoveParams:
    t.Object({
      associationTypeId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
