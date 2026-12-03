import { Hono } from 'hono'
import {
  postTemplateAddUserTemplateIdHandler,
  postTemplateCreateHandler,
  postTemplateCreateEmbeddedDraftHandler,
  postTemplateDeleteTemplateIdHandler,
  getTemplateFilesTemplateIdHandler,
  getTemplateFilesAsDataUriTemplateIdHandler,
  getTemplateFilesAsFileUrlTemplateIdHandler,
  getTemplateTemplateIdHandler,
  getTemplateListHandler,
  postTemplateRemoveUserTemplateIdHandler,
  postTemplateUpdateFilesTemplateIdHandler,
} from '../routes'

export const templateHandler = new Hono()
  .post(
    '/template/add_user/:template_id',
    postTemplateAddUserTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/template/create',
    postTemplateCreateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/template/create_embedded_draft',
    postTemplateCreateEmbeddedDraftHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/template/delete/:template_id',
    postTemplateDeleteTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/template/files/:template_id',
    getTemplateFilesTemplateIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/template/files_as_data_uri/:template_id',
    getTemplateFilesAsDataUriTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/template/files_as_file_url/:template_id',
    getTemplateFilesAsFileUrlTemplateIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/template/:template_id',
    getTemplateTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/template/list',
    getTemplateListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/template/remove_user/:template_id',
    postTemplateRemoveUserTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/template/update_files/:template_id',
    postTemplateUpdateFilesTemplateIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
