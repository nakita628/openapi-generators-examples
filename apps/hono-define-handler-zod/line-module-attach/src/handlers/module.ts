import { Hono } from 'hono'
import { postModuleAuthV1TokenHandler } from '../routes'

export const moduleHandler = new Hono().post(
  '/module/auth/v1/token',
  postModuleAuthV1TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
