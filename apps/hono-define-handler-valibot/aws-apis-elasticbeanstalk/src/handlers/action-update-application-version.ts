import { Hono } from 'hono'
import {
  getActionUpdateApplicationVersionHandler,
  postActionUpdateApplicationVersionHandler,
} from '../routes'

export const actionUpdateApplicationVersionHandler = new Hono()
  .get(
    '/#Action=UpdateApplicationVersion',
    getActionUpdateApplicationVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateApplicationVersion',
    postActionUpdateApplicationVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
