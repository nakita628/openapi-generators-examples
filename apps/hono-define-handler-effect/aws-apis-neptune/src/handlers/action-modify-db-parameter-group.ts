import { Hono } from 'hono'
import {
  getActionModifyDBParameterGroupHandler,
  postActionModifyDBParameterGroupHandler,
} from '../routes'

export const actionModifyDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBParameterGroup',
    getActionModifyDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyDBParameterGroup',
    postActionModifyDBParameterGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
