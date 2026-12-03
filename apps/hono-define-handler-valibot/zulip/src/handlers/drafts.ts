import { Hono } from 'hono'
import {
  getDraftsHandler,
  postDraftsHandler,
  deleteDraftsDraftIdHandler,
  patchDraftsDraftIdHandler,
} from '../routes'

export const draftsHandler = new Hono()
  .get(
    '/drafts',
    getDraftsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/drafts',
    postDraftsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/drafts/:draft_id',
    deleteDraftsDraftIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/drafts/:draft_id',
    patchDraftsDraftIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
