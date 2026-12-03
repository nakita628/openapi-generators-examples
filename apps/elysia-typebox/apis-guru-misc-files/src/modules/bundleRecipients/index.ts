import { Elysia, t } from 'elysia'
import { BundleRecipientEntitySchema } from '../../components/schemas'
import { BundleRecipientsModel } from './model'

export const bundleRecipients = new Elysia()
  .model({ BundleRecipientEntity: BundleRecipientEntitySchema })
  .get('/bundle_recipients', ({ query }) => { throw new Error('Not implemented') }, {
    query: BundleRecipientsModel.GetBundleRecipientsQuery,
    response: {
      200: BundleRecipientsModel.GetBundleRecipientsResponse200,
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
      tags: ['bundle_recipients'],
      summary: 'List Bundle Recipients',
      description: 'List Bundle Recipients',
      operationId: 'GetBundleRecipients',
    },
  })
  .post('/bundle_recipients', ({ body }) => { throw new Error('Not implemented') }, {
    body: BundleRecipientsModel.PostBundleRecipientsBody,
    response: {
      201: 'BundleRecipientEntity',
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
      tags: ['bundle_recipients'],
      summary: 'Create Bundle Recipient',
      description: 'Create Bundle Recipient',
      operationId: 'PostBundleRecipients',
    },
  })
