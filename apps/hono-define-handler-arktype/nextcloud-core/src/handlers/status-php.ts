import { Hono } from 'hono'
import { getStatusPhpHandler } from '../routes'

export const statusPhpHandler = new Hono().get(
  '/status.php',
  getStatusPhpHandler(async (c) => { throw new Error('Not implemented') }),
)
