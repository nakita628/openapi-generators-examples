import { Elysia } from 'elysia'
import { FolderSchema } from '../../components/schemas'
import { InboxModel } from './model'

export const inbox = new Elysia()
  .model({ Folder: FolderSchema })
  .get('/Inbox', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InboxModel.getInboxHeaders,
    response: { 200: 'Folder' },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves inbox folder',
      description: 'Search for the user inbox',
      operationId: 'getInbox',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
