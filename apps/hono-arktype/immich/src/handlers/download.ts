import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DownloadArchiveDtoSchema, DownloadInfoDtoSchema } from '../components'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    sValidator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    sValidator('json', DownloadArchiveDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/download/info',
    sValidator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    sValidator('json', DownloadInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
