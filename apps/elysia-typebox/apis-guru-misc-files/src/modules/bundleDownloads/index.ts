import { Elysia, t } from 'elysia'
import {
  BundleDownloadEntitySchema,
  BundleRegistrationEntitySchema,
} from '../../components/schemas'
import { BundleDownloadsModel } from './model'

export const bundleDownloads = new Elysia()
  .model({
    BundleDownloadEntity: BundleDownloadEntitySchema,
    BundleRegistrationEntity: BundleRegistrationEntitySchema,
  })
  .get('/bundle_downloads', ({ query }) => { throw new Error('Not implemented') }, {
    query: BundleDownloadsModel.GetBundleDownloadsQuery,
    response: {
      200: BundleDownloadsModel.GetBundleDownloadsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundle_downloads'],
      summary: 'List Bundle Downloads',
      description: 'List Bundle Downloads',
      operationId: 'GetBundleDownloads',
    },
  })
