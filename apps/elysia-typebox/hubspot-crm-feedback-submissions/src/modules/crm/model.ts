import { t, type UnwrapSchema } from 'elysia'
import { AssociationSpecSchema } from '../../components/schemas'

export const CrmModel = {
  getCrmObjects202609FeedbackSubmissionsCrmObjects202609BetaObjectTypeQuery: t.Object({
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
  postCrmObjects202609FeedbackSubmissionsBatchReadCrmObjects202609BetaObjectTypeBatchReadQuery:
    t.Object({ archived: t.Optional(t.Boolean({ example: null, default: false })) }),
  getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdCrmObjects202609BetaObjectTypeObjectIdParams:
    t.Object({ feedbackSubmissionId: t.String({ pattern: '.+', example: null }) }),
  getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdCrmObjects202609BetaObjectTypeObjectIdQuery:
    t.Object({
      archived: t.Optional(t.Boolean({ example: null, default: false })),
      associations: t.Optional(t.Array(t.String({ example: null }), { example: null })),
      idProperty: t.Optional(t.String({ example: null })),
      properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
      propertiesWithHistory: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    }),
  deleteCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdCrmObjects202609BetaObjectTypeObjectIdParams:
    t.Object({ feedbackSubmissionId: t.String({ pattern: '.+', example: null }) }),
  patchCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdCrmObjects202609BetaObjectTypeObjectIdParams:
    t.Object({ feedbackSubmissionId: t.String({ pattern: '.+', example: null }) }),
  patchCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdCrmObjects202609BetaObjectTypeObjectIdQuery:
    t.Object({ idProperty: t.Optional(t.String({ example: null })) }),
  getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdAssociationsToObjectTypeCrmObjects202609BetaObjectTypeObjectIdAssociationsToObjectTypeParams:
    t.Object({
      feedbackSubmissionId: t.String({ pattern: '.+', example: null }),
      toObjectType: t.String({ example: null }),
    }),
  getCrmObjects202609FeedbackSubmissionsFeedbackSubmissionIdAssociationsToObjectTypeCrmObjects202609BetaObjectTypeObjectIdAssociationsToObjectTypeQuery:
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
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdCrmObjects202609BetaFromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdParams:
    t.Object({
      fromObjectId: t.String({ example: null }),
      fromObjectType: t.String({ example: null }),
      toObjectId: t.String({ example: null }),
      toObjectType: t.String({ example: null }),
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
