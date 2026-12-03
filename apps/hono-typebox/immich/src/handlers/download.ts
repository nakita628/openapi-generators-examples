import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DownloadArchiveDtoSchema, DownloadInfoDtoSchema } from '../components'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    tbValidator(
      'query',
      Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DownloadArchiveDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/download/info',
    tbValidator(
      'query',
      Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DownloadInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
