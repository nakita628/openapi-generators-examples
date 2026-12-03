import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DownloadArchiveDtoSchema, DownloadInfoDtoSchema } from '../components'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    sValidator('query', v.partial(v.object({ key: v.string(), slug: v.string() }))),
    sValidator('json', DownloadArchiveDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/download/info',
    sValidator('query', v.partial(v.object({ key: v.string(), slug: v.string() }))),
    sValidator('json', DownloadInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
