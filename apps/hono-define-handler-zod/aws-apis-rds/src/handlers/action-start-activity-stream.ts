import { Hono } from 'hono'
import {
  getActionStartActivityStreamHandler,
  postActionStartActivityStreamHandler,
} from '../routes'

export const actionStartActivityStreamHandler = new Hono()
  .get(
    '/#Action=StartActivityStream',
    getActionStartActivityStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartActivityStream',
    postActionStartActivityStreamHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
