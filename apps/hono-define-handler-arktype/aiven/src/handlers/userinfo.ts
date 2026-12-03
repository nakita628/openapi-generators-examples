import { Hono } from 'hono'
import { getUserinfoHandler } from '../routes'

export const userinfoHandler = new Hono().get(
  '/userinfo',
  getUserinfoHandler(async (c) => { throw new Error('Not implemented') }),
)
