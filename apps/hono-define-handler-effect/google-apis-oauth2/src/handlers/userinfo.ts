import { Hono } from 'hono'
import { getUserinfoV2MeHandler } from '../routes'

export const userinfoHandler = new Hono().get(
  '/userinfo/v2/me',
  getUserinfoV2MeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
