import { Hono } from 'hono'
import {
  getV1JobsJobIdHandler,
  deleteV1JobsJobIdHandler,
  patchV1JobsJobIdHandler,
  getV1DataSetsHandler,
  postV1DataSetsHandler,
  getV1EventActionsHandler,
  postV1EventActionsHandler,
  getV1JobsHandler,
  postV1JobsHandler,
  getV1DataSetsDataSetIdRevisionsHandler,
  postV1DataSetsDataSetIdRevisionsHandler,
  getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler,
  deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler,
  patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler,
  getV1DataSetsDataSetIdHandler,
  deleteV1DataSetsDataSetIdHandler,
  patchV1DataSetsDataSetIdHandler,
  getV1EventActionsEventActionIdHandler,
  deleteV1EventActionsEventActionIdHandler,
  patchV1EventActionsEventActionIdHandler,
  getV1DataSetsDataSetIdRevisionsRevisionIdHandler,
  deleteV1DataSetsDataSetIdRevisionsRevisionIdHandler,
  patchV1DataSetsDataSetIdRevisionsRevisionIdHandler,
  getV1DataSetsDataSetIdRevisionsRevisionIdAssetsHandler,
  postV1DataSetsDataSetIdRevisionsRevisionIdRevokeHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/jobs/:JobId',
    getV1JobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/jobs/:JobId',
    deleteV1JobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/jobs/:JobId',
    patchV1JobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sets',
    getV1DataSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sets',
    postV1DataSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/event-actions',
    getV1EventActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/event-actions',
    postV1EventActionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/jobs',
    getV1JobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/jobs',
    postV1JobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions',
    getV1DataSetsDataSetIdRevisionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data-sets/:DataSetId/revisions',
    postV1DataSetsDataSetIdRevisionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets/:AssetId',
    patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/data-sets/:DataSetId',
    getV1DataSetsDataSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/data-sets/:DataSetId',
    deleteV1DataSetsDataSetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/data-sets/:DataSetId',
    patchV1DataSetsDataSetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/event-actions/:EventActionId',
    getV1EventActionsEventActionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/event-actions/:EventActionId',
    deleteV1EventActionsEventActionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/event-actions/:EventActionId',
    patchV1EventActionsEventActionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    getV1DataSetsDataSetIdRevisionsRevisionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    deleteV1DataSetsDataSetIdRevisionsRevisionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId',
    patchV1DataSetsDataSetIdRevisionsRevisionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/assets',
    getV1DataSetsDataSetIdRevisionsRevisionIdAssetsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/data-sets/:DataSetId/revisions/:RevisionId/revoke',
    postV1DataSetsDataSetIdRevisionsRevisionIdRevokeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
