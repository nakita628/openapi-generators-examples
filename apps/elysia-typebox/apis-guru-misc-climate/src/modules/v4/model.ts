import { t, type UnwrapSchema } from 'elysia'

export const V4Model = {
  fetchBoundaryByIdParams: t.Object({ boundaryId: t.String({ format: 'uuid' }) }),
  fetchExportContentsByIdParams: t.Object({ exportId: t.String({ format: 'uuid' }) }),
  fetchExportContentsByIdHeaders: t.Object({ accept: t.String(), range: t.String() }),
  fetchExportStatusByIdParams: t.Object({ exportId: t.String({ format: 'uuid' }) }),
  fetchFarmOrganizationByTypeAndIdParams: t.Object({
    farmOrganizationType: t.Literal('farm'),
    farmOrganizationId: t.String({ format: 'uuid' }),
  }),
  fetchFieldsQuery: t.Object({ fieldName: t.Optional(t.String()) }),
  fetchFieldsHeaders: t.Object({
    'x-next-token': t.Optional(t.String()),
    'x-limit': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  fetchAllFieldsQuery: t.Object({ fieldName: t.Optional(t.String()) }),
  fetchAllFieldsHeaders: t.Object({
    'x-next-token': t.Optional(t.String()),
    'x-limit': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  fetchFieldByIdParams: t.Object({ fieldId: t.String({ format: 'uuid' }) }),
  getV4LayersAsAppliedQuery: t.Object({
    resourceOwnerId: t.Optional(t.String({ format: 'uuid' })),
    occurredAfter: t.Optional(t.Date()),
    occurredBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
  }),
  getV4LayersAsAppliedHeaders: t.Object({
    accept: t.String(),
    'x-next-token': t.Optional(t.String()),
    'x-limit': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  getV4LayersAsAppliedByActivityIdContentsParams: t.Object({
    activityId: t.String({ format: 'uuid' }),
  }),
  getV4LayersAsAppliedByActivityIdContentsHeaders: t.Object({
    accept: t.String(),
    range: t.String(),
  }),
  getV4LayersAsHarvestedQuery: t.Object({
    resourceOwnerId: t.Optional(t.String({ format: 'uuid' })),
    occurredAfter: t.Optional(t.Date()),
    occurredBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
  }),
  getV4LayersAsHarvestedHeaders: t.Object({
    accept: t.String(),
    'x-next-token': t.Optional(t.String()),
    'x-limit': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  getV4LayersAsHarvestedByActivityIdContentsParams: t.Object({
    activityId: t.String({ format: 'uuid' }),
  }),
  getV4LayersAsHarvestedByActivityIdContentsHeaders: t.Object({
    accept: t.String(),
    range: t.String(),
  }),
  getV4LayersAsPlantedQuery: t.Object({
    resourceOwnerId: t.Optional(t.String({ format: 'uuid' })),
    occurredAfter: t.Optional(t.Date()),
    occurredBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
  }),
  getV4LayersAsPlantedHeaders: t.Object({
    accept: t.String(),
    'x-next-token': t.Optional(t.String()),
    'x-limit': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  getV4LayersAsPlantedByActivityIdContentsParams: t.Object({
    activityId: t.String({ format: 'uuid' }),
  }),
  getV4LayersAsPlantedByActivityIdContentsHeaders: t.Object({
    accept: t.String(),
    range: t.String(),
  }),
  getV4LayersScoutingObservationsQuery: t.Object({
    occurredAfter: t.Optional(t.Date()),
    occurredBefore: t.Optional(t.Date()),
  }),
  getV4LayersScoutingObservationsHeaders: t.Object({
    'x-next-token': t.Optional(t.String()),
    'x-limit': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  getV4LayersScoutingObservationsByScoutingObservationIdParams: t.Object({
    scoutingObservationId: t.String({ format: 'uuid' }),
  }),
  getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsParams: t.Object({
    scoutingObservationId: t.String({ format: 'uuid' }),
  }),
  getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsHeaders: t.Object({
    'x-next-token': t.Optional(t.String()),
    'x-limit': t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  }),
  getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsByAttachmentIdContentsParams:
    t.Object({
      scoutingObservationId: t.String({ format: 'uuid' }),
      attachmentId: t.String({ format: 'uuid' }),
    }),
  getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsByAttachmentIdContentsHeaders:
    t.Object({ accept: t.String(), range: t.String() }),
  fetchOperationsQuery: t.Object({ resourceOwnerId: t.Optional(t.String()) }),
  getResourceOwnerParams: t.Object({ resourceOwnerId: t.String({ format: 'uuid' }) }),
  postUploadHeaders: t.Object({ 'x-recipient-email': t.Optional(t.String()) }),
  chunkedUploadParams: t.Object({ uploadId: t.String({ format: 'uuid' }) }),
  chunkedUploadHeaders: t.Object({ 'content-range': t.String(), 'content-type': t.String() }),
  fetchUploadStatusByIdParams: t.Object({ uploadId: t.String({ format: 'uuid' }) }),
} as const

export type V4Model = { [k in keyof typeof V4Model]: UnwrapSchema<(typeof V4Model)[k]> }
