import { Hono } from 'hono'
import {
  getCmsBlogs202609AuthorsHandler,
  postCmsBlogs202609AuthorsHandler,
  postCmsBlogs202609AuthorsBatchArchiveHandler,
  postCmsBlogs202609AuthorsBatchCreateHandler,
  postCmsBlogs202609AuthorsBatchReadHandler,
  postCmsBlogs202609AuthorsBatchUpdateHandler,
  postCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupHandler,
  postCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationHandler,
  postCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupHandler,
  putCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryHandler,
  postCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesHandler,
  getCmsBlogs202609AuthorsObjectIdHandler,
  deleteCmsBlogs202609AuthorsObjectIdHandler,
  patchCmsBlogs202609AuthorsObjectIdHandler,
} from '../routes'

export const cmsHandler = new Hono()
  .get(
    '/cms/blogs/2026-09/authors',
    getCmsBlogs202609AuthorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors',
    postCmsBlogs202609AuthorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/batch/archive',
    postCmsBlogs202609AuthorsBatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/batch/create',
    postCmsBlogs202609AuthorsBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/batch/read',
    postCmsBlogs202609AuthorsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/batch/update',
    postCmsBlogs202609AuthorsBatchUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/multi-language/attach-to-lang-group',
    postCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/multi-language/create-language-variation',
    postCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/multi-language/detach-from-lang-group',
    postCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cms/blogs/2026-09/authors/multi-language/set-new-lang-primary',
    putCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cms/blogs/2026-09/authors/multi-language/update-languages',
    postCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cms/blogs/2026-09/authors/:objectId',
    getCmsBlogs202609AuthorsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cms/blogs/2026-09/authors/:objectId',
    deleteCmsBlogs202609AuthorsObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cms/blogs/2026-09/authors/:objectId',
    patchCmsBlogs202609AuthorsObjectIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
