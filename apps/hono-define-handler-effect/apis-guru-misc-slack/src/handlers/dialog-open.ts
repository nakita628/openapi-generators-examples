import { Hono } from 'hono'
import { getDialogOpenHandler } from '../routes'

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  getDialogOpenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
