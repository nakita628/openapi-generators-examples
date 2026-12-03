import { Hono } from 'hono'
import {
  getActionDeleteApplicationVersionHandler,
  postActionDeleteApplicationVersionHandler,
} from '../routes'

export const actionDeleteApplicationVersionHandler = new Hono()
  .get(
    '/#Action=DeleteApplicationVersion',
    getActionDeleteApplicationVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteApplicationVersion',
    postActionDeleteApplicationVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
