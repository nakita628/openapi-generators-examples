import { Hono } from 'hono'
import {
  getActionCreateApplicationVersionHandler,
  postActionCreateApplicationVersionHandler,
} from '../routes'

export const actionCreateApplicationVersionHandler = new Hono()
  .get(
    '/#Action=CreateApplicationVersion',
    getActionCreateApplicationVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateApplicationVersion',
    postActionCreateApplicationVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
