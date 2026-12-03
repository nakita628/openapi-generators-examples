import { Elysia } from 'elysia'
import { EmailListSchema, EmailSettingSchema, ErrorSchema } from '../../components/schemas'
import { EmailsModel } from './model'

export const emails = new Elysia()
  .model({ EmailList: EmailListSchema, EmailSetting: EmailSettingSchema, Error: ErrorSchema })
  .get('/emails', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EmailsModel.listEmailsHeaders,
    response: { 200: 'EmailList', 401: 'Error' },
    detail: {
      tags: ['Emails'],
      summary: 'List all email settings',
      description:
        'Lists all sender email address settings for the workspace\n\nRequires the `read_emails` OAuth scope.\n',
      operationId: 'listEmails',
    },
  })
  .get('/emails/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.retrieveEmailParams,
    headers: EmailsModel.retrieveEmailHeaders,
    response: { 200: 'EmailSetting', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Emails'],
      summary: 'Retrieve an email setting',
      description:
        'Fetches a specific email setting by its unique identifier\n\nRequires the `read_emails` OAuth scope.\n',
      operationId: 'retrieveEmail',
    },
  })
