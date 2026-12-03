import { Hono } from 'hono'
import { postSandboxUserCompanyHandler } from '../routes'

export const sandboxUserCompanyHandler = new Hono().post(
  '/sandbox-user-company',
  postSandboxUserCompanyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
