import { Hono } from 'hono'
import {
  getActionSetTypeDefaultVersionHandler,
  postActionSetTypeDefaultVersionHandler,
} from '../routes'

export const actionSetTypeDefaultVersionHandler = new Hono()
  .get(
    '/#Action=SetTypeDefaultVersion',
    getActionSetTypeDefaultVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetTypeDefaultVersion',
    postActionSetTypeDefaultVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
