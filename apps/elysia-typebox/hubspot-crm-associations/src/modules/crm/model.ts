import { t, type UnwrapSchema } from 'elysia'
import { AssociationSpecSchema } from '../../components/schemas'

export const CrmModel = {
  getCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeCrmAssociations202609BetaDefinitionsConfigurationsFromObjectTypeToObjectTypeParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateCrmAssociations202609BetaDefinitionsConfigurationsFromObjectTypeToObjectTypeBatchCreateParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeCrmAssociations202609BetaDefinitionsConfigurationsFromObjectTypeToObjectTypeBatchPurgeParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609DefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateCrmAssociations202609BetaDefinitionsConfigurationsFromObjectTypeToObjectTypeBatchUpdateParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609UsageHighUsageReportUserIdCrmAssociations202609BetaUsageHighUsageReportUserIdParams:
    t.Object({
      userId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchArchiveCrmAssociations202609BetaFromObjectTypeToObjectTypeBatchArchiveParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchAssociateDefaultCrmAssociations202609BetaFromObjectTypeToObjectTypeBatchAssociateDefaultParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchCreateCrmAssociations202609BetaFromObjectTypeToObjectTypeBatchCreateParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchLabelsArchiveCrmAssociations202609BetaFromObjectTypeToObjectTypeBatchLabelsArchiveParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeBatchReadCrmAssociations202609BetaFromObjectTypeToObjectTypeBatchReadParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  getCrmAssociations202609FromObjectTypeToObjectTypeLabelsCrmAssociations202609BetaFromObjectTypeToObjectTypeLabelsParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  putCrmAssociations202609FromObjectTypeToObjectTypeLabelsCrmAssociations202609BetaFromObjectTypeToObjectTypeLabelsParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  postCrmAssociations202609FromObjectTypeToObjectTypeLabelsCrmAssociations202609BetaFromObjectTypeToObjectTypeLabelsParams:
    t.Object({
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  deleteCrmAssociations202609FromObjectTypeToObjectTypeLabelsAssociationTypeIdCrmAssociations202609BetaFromObjectTypeToObjectTypeLabelsAssociationTypeIdParams:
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
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdCrmObjects202609BetaFromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdParams:
    t.Object({
      fromObjectId: t.String({ example: null }),
      fromObjectType: t.String({ example: null }),
      toObjectId: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  getCrmObjects202609ObjectTypeCrmObjects202609BetaObjectTypeParams: t.Object({
    fromObjectType: t.String({ example: null }),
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
  postCrmObjects202609ObjectTypeCrmObjects202609BetaObjectTypeParams: t.Object({
    fromObjectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchArchiveCrmObjects202609BetaObjectTypeBatchArchiveParams:
    t.Object({ fromObjectType: t.String({ example: null }) }),
  postCrmObjects202609ObjectTypeBatchCreateCrmObjects202609BetaObjectTypeBatchCreateParams:
    t.Object({ fromObjectType: t.String({ example: null }) }),
  postCrmObjects202609ObjectTypeBatchReadCrmObjects202609BetaObjectTypeBatchReadParams: t.Object({
    fromObjectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeBatchReadCrmObjects202609BetaObjectTypeBatchReadQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  postCrmObjects202609ObjectTypeBatchUpdateCrmObjects202609BetaObjectTypeBatchUpdateParams:
    t.Object({ fromObjectType: t.String({ example: null }) }),
  postCrmObjects202609ObjectTypeBatchUpsertCrmObjects202609BetaObjectTypeBatchUpsertParams:
    t.Object({ fromObjectType: t.String({ example: null }) }),
  postCrmObjects202609ObjectTypeGdprDeleteCrmObjects202609BetaObjectTypeGdprDeleteParams: t.Object({
    fromObjectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeMergeCrmObjects202609BetaObjectTypeMergeParams: t.Object({
    fromObjectType: t.String({ example: null }),
  }),
  postCrmObjects202609ObjectTypeSearchCrmObjects202609BetaObjectTypeSearchParams: t.Object({
    fromObjectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeObjectIdCrmObjects202609BetaObjectTypeObjectIdParams: t.Object({
    fromObjectId: t.String({ example: null }),
    fromObjectType: t.String({ example: null }),
  }),
  getCrmObjects202609ObjectTypeObjectIdCrmObjects202609BetaObjectTypeObjectIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    associations: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    idProperty: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    propertiesWithHistory: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  deleteCrmObjects202609ObjectTypeObjectIdCrmObjects202609BetaObjectTypeObjectIdParams: t.Object({
    fromObjectId: t.String({ example: null }),
    fromObjectType: t.String({ example: null }),
  }),
  patchCrmObjects202609ObjectTypeObjectIdCrmObjects202609BetaObjectTypeObjectIdParams: t.Object({
    fromObjectId: t.String({ example: null }),
    fromObjectType: t.String({ example: null }),
  }),
  patchCrmObjects202609ObjectTypeObjectIdCrmObjects202609BetaObjectTypeObjectIdQuery: t.Object({
    idProperty: t.Optional(t.String({ example: null })),
  }),
  getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeCrmObjects202609BetaObjectTypeObjectIdAssociationsToObjectTypeParams:
    t.Object({
      fromObjectId: t.String({ example: null }),
      fromObjectType: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  getCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeCrmObjects202609BetaObjectTypeObjectIdAssociationsToObjectTypeQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      limit: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          default: 500,
        }),
      ),
    }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdCrmObjects202609BetaObjectTypeObjectIdAssociationsToObjectTypeToObjectIdParams:
    t.Object({
      fromObjectId: t.String({ example: null }),
      fromObjectType: t.String({ example: null }),
      toObjectId: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdCrmObjects202609BetaObjectTypeObjectIdAssociationsToObjectTypeToObjectIdBody:
    t.Array(AssociationSpecSchema, { example: null }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdCrmObjects202609BetaObjectTypeObjectIdAssociationsToObjectTypeToObjectIdParams:
    t.Object({
      fromObjectId: t.String({ example: null }),
      fromObjectType: t.String({ example: null }),
      toObjectId: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
    }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
