import { Hono } from 'hono'
import {
  getEmailsIndexHandler,
  postEmailsIndexHandler,
  getEmailsIdIndexHandler,
  putEmailsIdIndexHandler,
  deleteEmailsIdIndexHandler,
  patchEmailsIdIndexHandler,
  postEmailsIdResendIndexHandler,
} from '../routes'

export const emailsHandler = new Hono()
  .get(
    '/emails/',
    getEmailsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emails/',
    postEmailsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emails/:id/',
    getEmailsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/emails/:id/',
    putEmailsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/emails/:id/',
    deleteEmailsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/emails/:id/',
    patchEmailsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emails/:id/resend/',
    postEmailsIdResendIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
