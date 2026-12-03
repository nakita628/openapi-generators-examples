import { Elysia, t } from 'elysia'
import {
  DownloadArchiveDtoSchema,
  DownloadArchiveInfoSchema,
  DownloadInfoDtoSchema,
  DownloadResponseDtoSchema,
} from '../../components/schemas'
import { DownloadModel } from './model'

export const download = new Elysia()
  .model({
    DownloadArchiveDto: DownloadArchiveDtoSchema,
    DownloadArchiveInfo: DownloadArchiveInfoSchema,
    DownloadInfoDto: DownloadInfoDtoSchema,
    DownloadResponseDto: DownloadResponseDtoSchema,
  })
  .post('/download/archive', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DownloadModel.downloadArchiveQuery,
    body: 'DownloadArchiveDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['Download'],
      summary: 'Download asset archive',
      description:
        'Download a ZIP archive containing the specified assets. The assets must have been previously requested via the "getDownloadInfo" endpoint.',
      operationId: 'downloadArchive',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/download/info', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DownloadModel.getDownloadInfoQuery,
    body: 'DownloadInfoDto',
    response: { 201: 'DownloadResponseDto' },
    detail: {
      tags: ['Download'],
      summary: 'Retrieve download information',
      description:
        'Retrieve information about how to request a download for the specified assets or album. The response includes groups of assets that can be downloaded together.',
      operationId: 'getDownloadInfo',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
