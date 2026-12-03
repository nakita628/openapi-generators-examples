import { Hono } from 'hono'
import {
  postSubaccountsListHandler,
  postSubaccountsAddHandler,
  postSubaccountsInfoHandler,
  postSubaccountsUpdateHandler,
  postSubaccountsDeleteHandler,
  postSubaccountsPauseHandler,
  postSubaccountsResumeHandler,
} from '../routes'

export const subaccountsHandler = new Hono()
  .post(
    '/subaccounts/list',
    postSubaccountsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccounts/add',
    postSubaccountsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccounts/info',
    postSubaccountsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccounts/update',
    postSubaccountsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccounts/delete',
    postSubaccountsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccounts/pause',
    postSubaccountsPauseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccounts/resume',
    postSubaccountsResumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
