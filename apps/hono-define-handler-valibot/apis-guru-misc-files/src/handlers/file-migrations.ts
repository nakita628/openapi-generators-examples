import { Hono } from 'hono'
import { getFileMigrationsIdHandler } from '../routes'

export const fileMigrationsHandler = new Hono().get(
  '/file_migrations/:id',
  getFileMigrationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
