import { Hono } from 'hono'
import {
  getActionModifyActivityStreamHandler,
  postActionModifyActivityStreamHandler,
} from '../routes'

export const actionModifyActivityStreamHandler = new Hono()
  .get(
    '/#Action=ModifyActivityStream',
    getActionModifyActivityStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyActivityStream',
    postActionModifyActivityStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
