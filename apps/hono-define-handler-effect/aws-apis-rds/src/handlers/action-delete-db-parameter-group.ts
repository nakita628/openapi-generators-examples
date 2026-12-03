import { Hono } from 'hono'
import {
  getActionDeleteDBParameterGroupHandler,
  postActionDeleteDBParameterGroupHandler,
} from '../routes'

export const actionDeleteDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=DeleteDBParameterGroup',
    getActionDeleteDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteDBParameterGroup',
    postActionDeleteDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
