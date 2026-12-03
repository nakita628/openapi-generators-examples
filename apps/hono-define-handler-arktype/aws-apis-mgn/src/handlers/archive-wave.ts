import { Hono } from 'hono'
import { postArchiveWaveHandler } from '../routes'

export const archiveWaveHandler = new Hono().post(
  '/ArchiveWave',
  postArchiveWaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
