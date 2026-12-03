import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ZipDownloadSchema,
  ZipDownloadRequestSchema,
  ZipDownloadStatusSchema,
} from '../../components/schemas'
import { ZipDownloadsModel } from './model'

export const zipDownloads = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ZipDownload: ZipDownloadSchema,
    ZipDownloadRequest: ZipDownloadRequestSchema,
    ZipDownloadStatus: ZipDownloadStatusSchema,
  })
  .post('/zip_downloads', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ZipDownloadRequest',
    response: {
      202: 'ZipDownload',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Zip Downloads'],
      summary: 'Create zip download',
      description:
        "Creates a request to download multiple files and folders as a single `zip`\narchive file. This API does not return the archive but instead performs all\nthe checks to ensure that the user has access to all the items, and then\nreturns a `download_url` and a `status_url` that can be used to download the\narchive.\n\nThe limit for an archive is either the Account's upload limit or\n10,000 files, whichever is met first.\n\n**Note**: Downloading a large file can be\naffected by various\nfactors such as distance, network latency,\nbandwidth, and congestion, as well as packet loss\nratio and current server load.\nFor these reasons we recommend that a maximum ZIP archive\ntotal size does not exceed 25GB.",
      operationId: 'post_zip_downloads',
    },
  })
  .get('/zip_downloads/:zip_download_id/content', ({ params }) => { throw new Error('Not implemented') }, {
    params: ZipDownloadsModel.get_zip_downloads_id_contentParams,
    response: { 200: t.Void(), 404: 'ClientError', 429: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Zip Downloads'],
      summary: 'Download zip archive',
      description:
        "Returns the contents of a `zip` archive in binary format. This URL does not\nrequire any form of authentication and could be used in a user's browser to\ndownload the archive to a user's device.\n\nBy default, this URL is only valid for a few seconds from the creation of\nthe request for this archive. Once a download has started it can not be\nstopped and resumed, instead a new request for a zip archive would need to\nbe created.\n\nThe URL of this endpoint should not be considered as fixed. Instead, use\nthe [Create zip download](https://developer.box.com/reference/post-zip-downloads) API to request to create a\n`zip` archive, and then follow the `download_url` field in the response to\nthis endpoint.",
      operationId: 'get_zip_downloads_id_content',
    },
  })
  .get('/zip_downloads/:zip_download_id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ZipDownloadsModel.get_zip_downloads_id_statusParams,
    response: {
      200: 'ZipDownloadStatus',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Zip Downloads'],
      summary: 'Get zip download status',
      description:
        'Returns the download status of a `zip` archive, allowing an application to\ninspect the progress of the download as well as the number of items that\nmight have been skipped.\n\nThis endpoint can only be accessed once the download has started.\nSubsequently this endpoint is valid for 12 hours from the start of the\ndownload.\n\nThe URL of this endpoint should not be considered as fixed. Instead, use\nthe [Create zip download](https://developer.box.com/reference/post-zip-downloads) API to request to create a\n`zip` archive, and then follow the `status_url` field in the response to\nthis endpoint.',
      operationId: 'get_zip_downloads_id_status',
    },
  })
