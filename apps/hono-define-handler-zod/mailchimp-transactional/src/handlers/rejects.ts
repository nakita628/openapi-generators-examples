import { Hono } from 'hono'
import {
  postRejectsAddHandler,
  postRejectsAddSmsHandler,
  postRejectsListHandler,
  postRejectsListSmsHandler,
  postRejectsDeleteHandler,
  postRejectsDeleteSmsHandler,
} from '../routes'

export const rejectsHandler = new Hono()
  .post(
    '/rejects/add',
    postRejectsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rejects/add-sms',
    postRejectsAddSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rejects/list',
    postRejectsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rejects/list-sms',
    postRejectsListSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rejects/delete',
    postRejectsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rejects/delete-sms',
    postRejectsDeleteSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
