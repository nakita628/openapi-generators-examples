import { Hono } from 'hono'
import { postUserUploadsHandler, getUserUploadsRealmIdStrFilenameHandler } from '../routes'

export const userUploadsHandler = new Hono()
  .post(
    '/user_uploads',
    postUserUploadsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_uploads/:realm_id_str/:filename',
    getUserUploadsRealmIdStrFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
