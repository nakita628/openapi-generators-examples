import { Hono } from 'hono'
import { postSandboxUserPersonHandler } from '../routes'

export const sandboxUserPersonHandler = new Hono().post(
  '/sandbox-user-person',
  postSandboxUserPersonHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
