import { Hono } from 'hono'
import { postResourceTestIamPermissionsHandler } from '../routes'

export const resourceTestIamPermissionsHandler = new Hono().post(
  '/:resource:testIamPermissions',
  postResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
)
