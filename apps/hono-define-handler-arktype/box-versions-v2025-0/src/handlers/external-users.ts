import { Hono } from 'hono'
import { postExternalUsersSubmitDeleteJobHandler } from '../routes'

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  postExternalUsersSubmitDeleteJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
