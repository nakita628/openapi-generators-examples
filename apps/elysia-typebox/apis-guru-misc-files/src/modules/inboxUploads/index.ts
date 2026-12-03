import { Elysia, t } from 'elysia'
import { InboxRegistrationEntitySchema, InboxUploadEntitySchema } from '../../components/schemas'
import { InboxUploadsModel } from './model'

export const inboxUploads = new Elysia()
  .model({
    InboxRegistrationEntity: InboxRegistrationEntitySchema,
    InboxUploadEntity: InboxUploadEntitySchema,
  })
  .get('/inbox_uploads', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboxUploadsModel.GetInboxUploadsQuery,
    response: {
      200: InboxUploadsModel.GetInboxUploadsResponse200,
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
      tags: ['inbox_uploads'],
      summary: 'List Inbox Uploads',
      description: 'List Inbox Uploads',
      operationId: 'GetInboxUploads',
    },
  })
