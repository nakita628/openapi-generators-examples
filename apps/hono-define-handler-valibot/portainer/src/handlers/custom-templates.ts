import { Hono } from 'hono'
import {
  getCustomTemplatesHandler,
  getCustomTemplatesIdHandler,
  putCustomTemplatesIdHandler,
  deleteCustomTemplatesIdHandler,
  getCustomTemplatesIdFileHandler,
  putCustomTemplatesIdGitFetchHandler,
  postCustomTemplatesCreateFileHandler,
  postCustomTemplatesCreateRepositoryHandler,
  postCustomTemplatesCreateStringHandler,
} from '../routes'

export const customTemplatesHandler = new Hono()
  .get(
    '/custom_templates',
    getCustomTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom_templates/:id',
    getCustomTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/custom_templates/:id',
    putCustomTemplatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/custom_templates/:id',
    deleteCustomTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom_templates/:id/file',
    getCustomTemplatesIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/custom_templates/:id/git_fetch',
    putCustomTemplatesIdGitFetchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom_templates/create/file',
    postCustomTemplatesCreateFileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom_templates/create/repository',
    postCustomTemplatesCreateRepositoryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom_templates/create/string',
    postCustomTemplatesCreateStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
