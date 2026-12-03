import { Hono } from 'hono'
import { deleteDeleteAccountHandler } from '../routes'

export const deleteAccountHandler = new Hono().delete(
  '/delete-account',
  deleteDeleteAccountHandler(async (c) => { throw new Error('Not implemented') }),
)
