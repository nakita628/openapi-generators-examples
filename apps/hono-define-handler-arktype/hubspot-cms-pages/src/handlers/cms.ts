import { Hono } from 'hono'
import {
  getCmsPages202609LandingPagesHandler,
  postCmsPages202609LandingPagesHandler,
  postCmsPages202609LandingPagesAbTestCreateVariationHandler,
  postCmsPages202609LandingPagesAbTestEndHandler,
  postCmsPages202609LandingPagesAbTestRerunHandler,
  postCmsPages202609LandingPagesBatchArchiveHandler,
  postCmsPages202609LandingPagesBatchCreateHandler,
  postCmsPages202609LandingPagesBatchReadHandler,
  postCmsPages202609LandingPagesBatchUpdateHandler,
  postCmsPages202609LandingPagesCloneHandler,
  getCmsPages202609LandingPagesFoldersHandler,
  postCmsPages202609LandingPagesFoldersHandler,
  postCmsPages202609LandingPagesFoldersBatchArchiveHandler,
  postCmsPages202609LandingPagesFoldersBatchCreateHandler,
  postCmsPages202609LandingPagesFoldersBatchReadHandler,
  postCmsPages202609LandingPagesFoldersBatchUpdateHandler,
  getCmsPages202609LandingPagesFoldersObjectIdHandler,
  deleteCmsPages202609LandingPagesFoldersObjectIdHandler,
  patchCmsPages202609LandingPagesFoldersObjectIdHandler,
  getCmsPages202609LandingPagesFoldersObjectIdRevisionsHandler,
  getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdHandler,
  postCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreHandler,
  postCmsPages202609LandingPagesMultiLanguageAttachToLangGroupHandler,
  postCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationHandler,
  postCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupHandler,
  putCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryHandler,
  postCmsPages202609LandingPagesMultiLanguageUpdateLanguagesHandler,
  postCmsPages202609LandingPagesScheduleHandler,
  getCmsPages202609LandingPagesObjectIdHandler,
  deleteCmsPages202609LandingPagesObjectIdHandler,
  patchCmsPages202609LandingPagesObjectIdHandler,
  getCmsPages202609LandingPagesObjectIdDraftHandler,
  patchCmsPages202609LandingPagesObjectIdDraftHandler,
  postCmsPages202609LandingPagesObjectIdDraftPushLiveHandler,
  postCmsPages202609LandingPagesObjectIdDraftResetHandler,
  getCmsPages202609LandingPagesObjectIdRevisionsHandler,
  getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdHandler,
  postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreHandler,
  postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftHandler,
  getCmsPages202609SitePagesHandler,
  postCmsPages202609SitePagesHandler,
  postCmsPages202609SitePagesAbTestCreateVariationHandler,
  postCmsPages202609SitePagesAbTestEndHandler,
  postCmsPages202609SitePagesAbTestRerunHandler,
  postCmsPages202609SitePagesBatchArchiveHandler,
  postCmsPages202609SitePagesBatchCreateHandler,
  postCmsPages202609SitePagesBatchReadHandler,
  postCmsPages202609SitePagesBatchUpdateHandler,
  postCmsPages202609SitePagesCloneHandler,
  postCmsPages202609SitePagesMultiLanguageAttachToLangGroupHandler,
  postCmsPages202609SitePagesMultiLanguageCreateLanguageVariationHandler,
  postCmsPages202609SitePagesMultiLanguageDetachFromLangGroupHandler,
  putCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryHandler,
  postCmsPages202609SitePagesMultiLanguageUpdateLanguagesHandler,
  postCmsPages202609SitePagesScheduleHandler,
  getCmsPages202609SitePagesObjectIdHandler,
  deleteCmsPages202609SitePagesObjectIdHandler,
  patchCmsPages202609SitePagesObjectIdHandler,
  getCmsPages202609SitePagesObjectIdDraftHandler,
  patchCmsPages202609SitePagesObjectIdDraftHandler,
  postCmsPages202609SitePagesObjectIdDraftPushLiveHandler,
  postCmsPages202609SitePagesObjectIdDraftResetHandler,
  getCmsPages202609SitePagesObjectIdRevisionsHandler,
  getCmsPages202609SitePagesObjectIdRevisionsRevisionIdHandler,
  postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreHandler,
  postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/pages/2026-09/landing-pages',
    getCmsPages202609LandingPagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages',
    postCmsPages202609LandingPagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/create-variation',
    postCmsPages202609LandingPagesAbTestCreateVariationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/end',
    postCmsPages202609LandingPagesAbTestEndHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/ab-test/rerun',
    postCmsPages202609LandingPagesAbTestRerunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/archive',
    postCmsPages202609LandingPagesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/create',
    postCmsPages202609LandingPagesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/read',
    postCmsPages202609LandingPagesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/batch/update',
    postCmsPages202609LandingPagesBatchUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/clone',
    postCmsPages202609LandingPagesCloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders',
    getCmsPages202609LandingPagesFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders',
    postCmsPages202609LandingPagesFoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/archive',
    postCmsPages202609LandingPagesFoldersBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/create',
    postCmsPages202609LandingPagesFoldersBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/read',
    postCmsPages202609LandingPagesFoldersBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/batch/update',
    postCmsPages202609LandingPagesFoldersBatchUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
    getCmsPages202609LandingPagesFoldersObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
    deleteCmsPages202609LandingPagesFoldersObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/pages/2026-09/landing-pages/folders/:objectId',
    patchCmsPages202609LandingPagesFoldersObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions',
    getCmsPages202609LandingPagesFoldersObjectIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId',
    getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId/restore',
    postCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/attach-to-lang-group',
    postCmsPages202609LandingPagesMultiLanguageAttachToLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/create-language-variation',
    postCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/detach-from-lang-group',
    postCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/cms/pages/2026-09/landing-pages/multi-language/set-new-lang-primary',
    putCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/update-languages',
    postCmsPages202609LandingPagesMultiLanguageUpdateLanguagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/schedule',
    postCmsPages202609LandingPagesScheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId',
    getCmsPages202609LandingPagesObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/pages/2026-09/landing-pages/:objectId',
    deleteCmsPages202609LandingPagesObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/pages/2026-09/landing-pages/:objectId',
    patchCmsPages202609LandingPagesObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/draft',
    getCmsPages202609LandingPagesObjectIdDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/pages/2026-09/landing-pages/:objectId/draft',
    patchCmsPages202609LandingPagesObjectIdDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/draft/push-live',
    postCmsPages202609LandingPagesObjectIdDraftPushLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/draft/reset',
    postCmsPages202609LandingPagesObjectIdDraftResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions',
    getCmsPages202609LandingPagesObjectIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId',
    getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore',
    postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore-to-draft',
    postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/cms/pages/2026-09/site-pages',
    getCmsPages202609SitePagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages',
    postCmsPages202609SitePagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/create-variation',
    postCmsPages202609SitePagesAbTestCreateVariationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/end',
    postCmsPages202609SitePagesAbTestEndHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/ab-test/rerun',
    postCmsPages202609SitePagesAbTestRerunHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/archive',
    postCmsPages202609SitePagesBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/create',
    postCmsPages202609SitePagesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/read',
    postCmsPages202609SitePagesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/batch/update',
    postCmsPages202609SitePagesBatchUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/clone',
    postCmsPages202609SitePagesCloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/attach-to-lang-group',
    postCmsPages202609SitePagesMultiLanguageAttachToLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/create-language-variation',
    postCmsPages202609SitePagesMultiLanguageCreateLanguageVariationHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/detach-from-lang-group',
    postCmsPages202609SitePagesMultiLanguageDetachFromLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cms/pages/2026-09/site-pages/multi-language/set-new-lang-primary',
    putCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/update-languages',
    postCmsPages202609SitePagesMultiLanguageUpdateLanguagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/schedule',
    postCmsPages202609SitePagesScheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId',
    getCmsPages202609SitePagesObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/pages/2026-09/site-pages/:objectId',
    deleteCmsPages202609SitePagesObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/pages/2026-09/site-pages/:objectId',
    patchCmsPages202609SitePagesObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/draft',
    getCmsPages202609SitePagesObjectIdDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/pages/2026-09/site-pages/:objectId/draft',
    patchCmsPages202609SitePagesObjectIdDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/draft/push-live',
    postCmsPages202609SitePagesObjectIdDraftPushLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/draft/reset',
    postCmsPages202609SitePagesObjectIdDraftResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/revisions',
    getCmsPages202609SitePagesObjectIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId',
    getCmsPages202609SitePagesObjectIdRevisionsRevisionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore',
    postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore-to-draft',
    postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
