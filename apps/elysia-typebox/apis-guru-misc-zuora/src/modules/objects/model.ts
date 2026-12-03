import { t, type UnwrapSchema } from 'elysia'

export const ObjectsModel = {
  POST_CustomObjectRecordsBatchUpdateOrDeleteParams: t.Object({ object: t.String() }),
  POST_CustomObjectRecordsBatchUpdateOrDeleteHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  GET_AllCustomObjectDefinitionsInNamespaceQuery: t.Object({
    select: t.Optional(t.Literal('type')),
  }),
  GET_AllCustomObjectDefinitionsInNamespaceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  POST_CustomObjectDefinitionsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  GET_CustomObjectDefinitionByTypeParams: t.Object({ object: t.String() }),
  GET_CustomObjectDefinitionByTypeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  Delete_CustomObjectDefinitionByTypeParams: t.Object({ object: t.String() }),
  Delete_CustomObjectDefinitionByTypeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  GET_AllCustomObjectBulkJobsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  GET_AllCustomObjectBulkJobsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  POST_CustomObjectBulkJobHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  GET_CustomObjectBulkJobParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  GET_CustomObjectBulkJobHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  GET_CustomObjectBulkJobErrorsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  GET_CustomObjectBulkJobErrorsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  POST_UploadFileForCustomObjectBulkJobParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  POST_UploadFileForCustomObjectBulkJobHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
    'content-type': t.String(),
  }),
  POST_UpdateCustomObjectDefinitionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  GET_AllRecordsForCustomObjectTypeParams: t.Object({ object: t.String() }),
  GET_AllRecordsForCustomObjectTypeQuery: t.Object({
    q: t.Optional(t.String()),
    ids: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  GET_AllRecordsForCustomObjectTypeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  POST_CustomObjectRecordsParams: t.Object({ object: t.String() }),
  POST_CustomObjectRecordsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  GET_CustomObjectRecordByIDParams: t.Object({
    object: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  GET_CustomObjectRecordByIDHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  PUT_CustomObjectRecordParams: t.Object({ object: t.String(), id: t.String({ format: 'uuid' }) }),
  PUT_CustomObjectRecordHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'if-match': t.Optional(t.String()),
    'zuora-version': t.Optional(t.Date()),
  }),
  Delete_CustomObjectRecordByIDParams: t.Object({
    object: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  Delete_CustomObjectRecordByIDHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
  Patch_PartialUpdateCustomObjectRecordParams: t.Object({
    object: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  Patch_PartialUpdateCustomObjectRecordHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-version': t.Optional(t.Date()),
  }),
} as const

export type ObjectsModel = {
  [k in keyof typeof ObjectsModel]: UnwrapSchema<(typeof ObjectsModel)[k]>
}
