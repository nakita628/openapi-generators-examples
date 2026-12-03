import { Hono } from 'hono'
import {
  getUsersMeHandler,
  getUsersMeOrganizationsHandler,
  postUsersMeProjectsTransferHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me/organizations',
    getUsersMeOrganizationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/projects/transfer',
    postUsersMeProjectsTransferHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
