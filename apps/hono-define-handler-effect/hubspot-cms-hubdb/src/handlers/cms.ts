import { Hono } from 'hono'
import {
  getCmsHubdb202609TablesHandler,
  postCmsHubdb202609TablesHandler,
  getCmsHubdb202609TablesDraftHandler,
  getCmsHubdb202609TablesTableIdOrNameHandler,
  deleteCmsHubdb202609TablesTableIdOrNameHandler,
  getCmsHubdb202609TablesTableIdOrNameDraftHandler,
  patchCmsHubdb202609TablesTableIdOrNameDraftHandler,
  postCmsHubdb202609TablesTableIdOrNameDraftCloneHandler,
  getCmsHubdb202609TablesTableIdOrNameDraftExportHandler,
  postCmsHubdb202609TablesTableIdOrNameDraftImportHandler,
  postCmsHubdb202609TablesTableIdOrNameDraftPublishHandler,
  postCmsHubdb202609TablesTableIdOrNameDraftResetHandler,
  getCmsHubdb202609TablesTableIdOrNameExportHandler,
  getCmsHubdb202609TablesTableIdOrNameRowsHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsBatchReadHandler,
  getCmsHubdb202609TablesTableIdOrNameRowsDraftHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateHandler,
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdHandler,
  getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler,
  putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler,
  deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler,
  patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler,
  postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneHandler,
  postCmsHubdb202609TablesTableIdOrNameUnpublishHandler,
  deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/hubdb/2026-09/tables',
    getCmsHubdb202609TablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables',
    postCmsHubdb202609TablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/draft',
    getCmsHubdb202609TablesDraftHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName',
    getCmsHubdb202609TablesTableIdOrNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/hubdb/2026-09/tables/:tableIdOrName',
    deleteCmsHubdb202609TablesTableIdOrNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft',
    getCmsHubdb202609TablesTableIdOrNameDraftHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft',
    patchCmsHubdb202609TablesTableIdOrNameDraftHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/clone',
    postCmsHubdb202609TablesTableIdOrNameDraftCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/export',
    getCmsHubdb202609TablesTableIdOrNameDraftExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/import',
    postCmsHubdb202609TablesTableIdOrNameDraftImportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/publish',
    postCmsHubdb202609TablesTableIdOrNameDraftPublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/draft/reset',
    postCmsHubdb202609TablesTableIdOrNameDraftResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/export',
    getCmsHubdb202609TablesTableIdOrNameExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows',
    getCmsHubdb202609TablesTableIdOrNameRowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows',
    postCmsHubdb202609TablesTableIdOrNameRowsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/batch/read',
    postCmsHubdb202609TablesTableIdOrNameRowsBatchReadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft',
    getCmsHubdb202609TablesTableIdOrNameRowsDraftHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/clone',
    postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/create',
    postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/purge',
    postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/read',
    postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/replace',
    postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/draft/batch/update',
    postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId',
    getCmsHubdb202609TablesTableIdOrNameRowsRowIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft',
    patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/rows/:rowId/draft/clone',
    postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/unpublish',
    postCmsHubdb202609TablesTableIdOrNameUnpublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/hubdb/2026-09/tables/:tableIdOrName/versions/:versionId',
    deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
