import { Hono } from 'hono'
import { postInitializeServiceHandler } from '../routes'

export const initializeServiceHandler = new Hono().post(
  '/InitializeService',
  postInitializeServiceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
