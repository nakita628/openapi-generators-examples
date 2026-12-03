import { Hono } from 'hono'
import {
  getActionUpdateRoleDescriptionHandler,
  postActionUpdateRoleDescriptionHandler,
} from '../routes'

export const actionUpdateRoleDescriptionHandler = new Hono()
  .get(
    '/#Action=UpdateRoleDescription',
    getActionUpdateRoleDescriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateRoleDescription',
    postActionUpdateRoleDescriptionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
