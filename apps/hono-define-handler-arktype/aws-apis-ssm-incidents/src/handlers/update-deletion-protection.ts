import { Hono } from 'hono'
import { postUpdateDeletionProtectionHandler } from '../routes'

export const updateDeletionProtectionHandler = new Hono().post(
  '/updateDeletionProtection',
  postUpdateDeletionProtectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
