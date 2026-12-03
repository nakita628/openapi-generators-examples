import { Hono } from 'hono'
import {
  postV4BoundariesHandler,
  postV4BoundariesQueryHandler,
  getV4BoundariesBoundaryIdHandler,
  postV4ExportsHandler,
  getV4ExportsExportIdContentsHandler,
  getV4ExportsExportIdStatusHandler,
  getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdHandler,
  getV4FieldsHandler,
  getV4FieldsAllHandler,
  getV4FieldsFieldIdHandler,
  getV4LayersAsAppliedHandler,
  getV4LayersAsAppliedActivityIdContentsHandler,
  getV4LayersAsHarvestedHandler,
  getV4LayersAsHarvestedActivityIdContentsHandler,
  getV4LayersAsPlantedHandler,
  getV4LayersAsPlantedActivityIdContentsHandler,
  getV4LayersScoutingObservationsHandler,
  getV4LayersScoutingObservationsScoutingObservationIdHandler,
  getV4LayersScoutingObservationsScoutingObservationIdAttachmentsHandler,
  getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsHandler,
  getV4OperationsAllHandler,
  getV4ResourceOwnersResourceOwnerIdHandler,
  postV4UploadsHandler,
  postV4UploadsStatusQueryHandler,
  putV4UploadsUploadIdHandler,
  getV4UploadsUploadIdStatusHandler,
} from '../routes'

export const v4Handler = new Hono()
  .post(
    '/v4/boundaries',
    postV4BoundariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/boundaries/query',
    postV4BoundariesQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/boundaries/:boundaryId',
    getV4BoundariesBoundaryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/exports',
    postV4ExportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/exports/:exportId/contents',
    getV4ExportsExportIdContentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/exports/:exportId/status',
    getV4ExportsExportIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/farmOrganizations/:farmOrganizationType/:farmOrganizationId',
    getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/fields',
    getV4FieldsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/fields/all',
    getV4FieldsAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/fields/:fieldId',
    getV4FieldsFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/asApplied',
    getV4LayersAsAppliedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/asApplied/:activityId/contents',
    getV4LayersAsAppliedActivityIdContentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/asHarvested',
    getV4LayersAsHarvestedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/asHarvested/:activityId/contents',
    getV4LayersAsHarvestedActivityIdContentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/asPlanted',
    getV4LayersAsPlantedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/asPlanted/:activityId/contents',
    getV4LayersAsPlantedActivityIdContentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/scoutingObservations',
    getV4LayersScoutingObservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId',
    getV4LayersScoutingObservationsScoutingObservationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments',
    getV4LayersScoutingObservationsScoutingObservationIdAttachmentsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments/:attachmentId/contents',
    getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContentsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/operations/all',
    getV4OperationsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/resourceOwners/:resourceOwnerId',
    getV4ResourceOwnersResourceOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/uploads',
    postV4UploadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/uploads/status/query',
    postV4UploadsStatusQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/uploads/:uploadId',
    putV4UploadsUploadIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/uploads/:uploadId/status',
    getV4UploadsUploadIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
