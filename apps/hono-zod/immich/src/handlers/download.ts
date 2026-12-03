import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DownloadArchiveDtoSchema, DownloadInfoDtoSchema } from '../components'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    sValidator(
      'query',
      z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    sValidator('json', DownloadArchiveDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/download/info',
    sValidator(
      'query',
      z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    sValidator('json', DownloadInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
