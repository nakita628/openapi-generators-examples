import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DownloadArchiveDtoSchema,
  DownloadInfoDtoSchema,
  DownloadResponseDtoSchema,
} from '../components'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    describeRoute({
      description:
        'Download a ZIP archive containing the specified assets. The assets must have been previously requested via the "getDownloadInfo" endpoint.',
      operationId: 'downloadArchive',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download asset archive',
      tags: ['Download'],
    }),
    validator(
      'query',
      z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    validator('json', DownloadArchiveDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/download/info',
    describeRoute({
      description:
        'Retrieve information about how to request a download for the specified assets or album. The response includes groups of assets that can be downloaded together.',
      operationId: 'getDownloadInfo',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DownloadResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve download information',
      tags: ['Download'],
    }),
    validator(
      'query',
      z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    validator('json', DownloadInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
