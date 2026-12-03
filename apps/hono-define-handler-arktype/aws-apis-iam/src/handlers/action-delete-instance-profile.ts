import { Hono } from 'hono'
import {
  getActionDeleteInstanceProfileHandler,
  postActionDeleteInstanceProfileHandler,
} from '../routes'

export const actionDeleteInstanceProfileHandler = new Hono()
  .get(
    '/#Action=DeleteInstanceProfile',
    getActionDeleteInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteInstanceProfile',
    postActionDeleteInstanceProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
