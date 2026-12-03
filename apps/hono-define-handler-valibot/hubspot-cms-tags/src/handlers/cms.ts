import { Hono } from 'hono'
import {
  getCmsBlogs202609AuthorsCursorHandler,
  getCmsBlogs202609AuthorsCursorQueryHandler,
  getCmsBlogs202609PostsCursorHandler,
  getCmsBlogs202609PostsCursorQueryHandler,
  getCmsBlogs202609TagsHandler,
  postCmsBlogs202609TagsHandler,
  postCmsBlogs202609TagsBatchArchiveHandler,
  postCmsBlogs202609TagsBatchCreateHandler,
  postCmsBlogs202609TagsBatchReadHandler,
  postCmsBlogs202609TagsBatchUpdateHandler,
  getCmsBlogs202609TagsCursorHandler,
  getCmsBlogs202609TagsCursorQueryHandler,
  postCmsBlogs202609TagsMultiLanguageAttachToLangGroupHandler,
  postCmsBlogs202609TagsMultiLanguageCreateLanguageVariationHandler,
  postCmsBlogs202609TagsMultiLanguageDetachFromLangGroupHandler,
  putCmsBlogs202609TagsMultiLanguageSetNewLangPrimaryHandler,
  postCmsBlogs202609TagsMultiLanguageUpdateLanguagesHandler,
  getCmsBlogs202609TagsObjectIdHandler,
  deleteCmsBlogs202609TagsObjectIdHandler,
  patchCmsBlogs202609TagsObjectIdHandler,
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
    '/cms/blogs/2026-09/posts/cursor',
    getCmsBlogs202609PostsCursorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/posts/cursor/query',
    getCmsBlogs202609PostsCursorQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/tags',
    getCmsBlogs202609TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags',
    postCmsBlogs202609TagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/archive',
    postCmsBlogs202609TagsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/create',
    postCmsBlogs202609TagsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/read',
    postCmsBlogs202609TagsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/batch/update',
    postCmsBlogs202609TagsBatchUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor',
    getCmsBlogs202609TagsCursorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/tags/cursor/query',
    getCmsBlogs202609TagsCursorQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group',
    postCmsBlogs202609TagsMultiLanguageAttachToLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/create-language-variation',
    postCmsBlogs202609TagsMultiLanguageCreateLanguageVariationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group',
    postCmsBlogs202609TagsMultiLanguageDetachFromLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary',
    putCmsBlogs202609TagsMultiLanguageSetNewLangPrimaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/tags/multi-language/update-languages',
    postCmsBlogs202609TagsMultiLanguageUpdateLanguagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/tags/:objectId',
    getCmsBlogs202609TagsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/blogs/2026-09/tags/:objectId',
    deleteCmsBlogs202609TagsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/blogs/2026-09/tags/:objectId',
    patchCmsBlogs202609TagsObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
