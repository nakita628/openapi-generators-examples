import { Hono } from 'hono'
import {
  getActionCopyDBParameterGroupHandler,
  postActionCopyDBParameterGroupHandler,
} from '../routes'

export const actionCopyDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=CopyDBParameterGroup',
    getActionCopyDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CopyDBParameterGroup',
    postActionCopyDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
