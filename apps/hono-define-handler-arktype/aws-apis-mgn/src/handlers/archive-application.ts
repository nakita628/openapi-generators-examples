import { Hono } from 'hono'
import { postArchiveApplicationHandler } from '../routes'

export const archiveApplicationHandler = new Hono().post(
  '/ArchiveApplication',
  postArchiveApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
