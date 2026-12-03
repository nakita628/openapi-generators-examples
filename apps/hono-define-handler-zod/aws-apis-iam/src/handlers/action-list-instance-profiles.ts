import { Hono } from 'hono'
import {
  getActionListInstanceProfilesHandler,
  postActionListInstanceProfilesHandler,
} from '../routes'

export const actionListInstanceProfilesHandler = new Hono()
  .get(
    '/#Action=ListInstanceProfiles',
    getActionListInstanceProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListInstanceProfiles',
    postActionListInstanceProfilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
