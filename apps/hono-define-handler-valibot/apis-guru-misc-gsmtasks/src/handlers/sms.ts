import { Hono } from 'hono'
import {
  getSmsIndexHandler,
  postSmsIndexHandler,
  getSmsIdIndexHandler,
  putSmsIdIndexHandler,
  deleteSmsIdIndexHandler,
  patchSmsIdIndexHandler,
  postSmsIdResendIndexHandler,
} from '../routes'

export const smsHandler = new Hono()
  .get(
    '/sms/',
    getSmsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/',
    postSmsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms/:id/',
    getSmsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms/:id/',
    putSmsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sms/:id/',
    deleteSmsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sms/:id/',
    patchSmsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms/:id/resend/',
    postSmsIdResendIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
