import { Hono } from 'hono'
import { getActionDeleteIndexFieldHandler, postActionDeleteIndexFieldHandler } from '../routes'

export const actionDeleteIndexFieldHandler = new Hono()
  .get(
    '/#Action=DeleteIndexField',
    getActionDeleteIndexFieldHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteIndexField',
    postActionDeleteIndexFieldHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
