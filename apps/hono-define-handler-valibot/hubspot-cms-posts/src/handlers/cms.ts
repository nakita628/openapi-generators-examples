import { Hono } from 'hono'
import {
  getCmsBlogs202609AuthorsCursorHandler,
  getCmsBlogs202609AuthorsCursorQueryHandler,
  getCmsBlogs202609PostsHandler,
  postCmsBlogs202609PostsHandler,
  postCmsBlogs202609PostsBatchArchiveHandler,
  postCmsBlogs202609PostsBatchCreateHandler,
  postCmsBlogs202609PostsBatchReadHandler,
  postCmsBlogs202609PostsBatchUpdateHandler,
  postCmsBlogs202609PostsCloneHandler,
  getCmsBlogs202609PostsCursorHandler,
  getCmsBlogs202609PostsCursorQueryHandler,
  postCmsBlogs202609PostsMultiLanguageAttachToLangGroupHandler,
  postCmsBlogs202609PostsMultiLanguageCreateLanguageVariationHandler,
  postCmsBlogs202609PostsMultiLanguageDetachFromLangGroupHandler,
  putCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryHandler,
  postCmsBlogs202609PostsMultiLanguageUpdateLanguagesHandler,
  postCmsBlogs202609PostsScheduleHandler,
  getCmsBlogs202609PostsObjectIdHandler,
  deleteCmsBlogs202609PostsObjectIdHandler,
  patchCmsBlogs202609PostsObjectIdHandler,
  getCmsBlogs202609PostsObjectIdDraftHandler,
  patchCmsBlogs202609PostsObjectIdDraftHandler,
  postCmsBlogs202609PostsObjectIdDraftPushLiveHandler,
  postCmsBlogs202609PostsObjectIdDraftResetHandler,
  getCmsBlogs202609PostsObjectIdRevisionsHandler,
  getCmsBlogs202609PostsObjectIdRevisionsRevisionIdHandler,
  postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreHandler,
  postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftHandler,
  getCmsBlogs202609TagsCursorHandler,
  getCmsBlogs202609TagsCursorQueryHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/blogs/2026-09/authors/cursor',
    getCmsBlogs202609AuthorsCursorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/authors/cursor/query',
    getCmsBlogs202609AuthorsCursorQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts',
    getCmsBlogs202609PostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts',
    postCmsBlogs202609PostsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/batch/archive',
    postCmsBlogs202609PostsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/batch/create',
    postCmsBlogs202609PostsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/batch/read',
    postCmsBlogs202609PostsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/batch/update',
    postCmsBlogs202609PostsBatchUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/clone',
    postCmsBlogs202609PostsCloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor',
    getCmsBlogs202609PostsCursorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor/query',
    getCmsBlogs202609PostsCursorQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group',
    postCmsBlogs202609PostsMultiLanguageAttachToLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/multi-language/create-language-variation',
    postCmsBlogs202609PostsMultiLanguageCreateLanguageVariationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group',
    postCmsBlogs202609PostsMultiLanguageDetachFromLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary',
    putCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/multi-language/update-languages',
    postCmsBlogs202609PostsMultiLanguageUpdateLanguagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/schedule',
    postCmsBlogs202609PostsScheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts/:objectId',
    getCmsBlogs202609PostsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/blogs/2026-09/posts/:objectId',
    deleteCmsBlogs202609PostsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/blogs/2026-09/posts/:objectId',
    patchCmsBlogs202609PostsObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts/:objectId/draft',
    getCmsBlogs202609PostsObjectIdDraftHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/blogs/2026-09/posts/:objectId/draft',
    patchCmsBlogs202609PostsObjectIdDraftHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/draft/push-live',
    postCmsBlogs202609PostsObjectIdDraftPushLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/draft/reset',
    postCmsBlogs202609PostsObjectIdDraftResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts/:objectId/revisions',
    getCmsBlogs202609PostsObjectIdRevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId',
    getCmsBlogs202609PostsObjectIdRevisionsRevisionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId/restore',
    postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId/restore-to-draft',
    postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor',
    getCmsBlogs202609TagsCursorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor/query',
    getCmsBlogs202609TagsCursorQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
