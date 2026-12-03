import { Hono } from 'hono'
import { postCreateAccountHandler } from '../routes'

export const createAccountHandler = new Hono().post(
  '/createAccount',
  postCreateAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
