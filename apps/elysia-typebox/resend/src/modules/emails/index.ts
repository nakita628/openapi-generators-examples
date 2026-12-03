import { Elysia } from 'elysia'
import {
  AttachmentSchema,
  CreateBatchEmailsResponseSchema,
  EmailSchema,
  EmailMetricsDataRowSchema,
  EmailTemplateInputSchema,
  GetEmailsMetricsResponseSchema,
  GetReceivedEmailResponseSchema,
  ListAttachmentsResponseSchema,
  ListEmailsResponseSchema,
  ListReceivedEmailsResponseSchema,
  RetrievedAttachmentSchema,
  SendEmailRequestSchema,
  SendEmailResponseSchema,
  ShareEmailOptionsSchema,
  ShareEmailResponseSchema,
  TagSchema,
  UpdateEmailOptionsSchema,
} from '../../components/schemas'
import { EmailsModel } from './model'

export const emails = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    CreateBatchEmailsResponse: CreateBatchEmailsResponseSchema,
    Email: EmailSchema,
    EmailMetricsDataRow: EmailMetricsDataRowSchema,
    EmailTemplateInput: EmailTemplateInputSchema,
    GetEmailsMetricsResponse: GetEmailsMetricsResponseSchema,
    GetReceivedEmailResponse: GetReceivedEmailResponseSchema,
    ListAttachmentsResponse: ListAttachmentsResponseSchema,
    ListEmailsResponse: ListEmailsResponseSchema,
    ListReceivedEmailsResponse: ListReceivedEmailsResponseSchema,
    RetrievedAttachment: RetrievedAttachmentSchema,
    SendEmailRequest: SendEmailRequestSchema,
    SendEmailResponse: SendEmailResponseSchema,
    ShareEmailOptions: ShareEmailOptionsSchema,
    ShareEmailResponse: ShareEmailResponseSchema,
    Tag: TagSchema,
    UpdateEmailOptions: UpdateEmailOptionsSchema,
  })
  .get('/emails', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.emailsListQuery,
    response: { 200: 'ListEmailsResponse' },
    detail: { tags: ['Emails'], summary: 'Retrieve a list of emails', operationId: 'emails/list' },
  })
  .post('/emails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EmailsModel.emailsSendHeaders,
    body: 'SendEmailRequest',
    response: { 200: 'SendEmailResponse' },
    detail: { tags: ['Emails'], summary: 'Send an email', operationId: 'emails/send' },
  })
  .get('/emails/:email_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsGetParams,
    response: { 200: 'Email' },
    detail: { tags: ['Emails'], summary: 'Retrieve a single email', operationId: 'emails/get' },
  })
  .patch('/emails/:email_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsUpdateParams,
    response: { 200: 'UpdateEmailOptions' },
    detail: { tags: ['Emails'], summary: 'Update a single email', operationId: 'emails/update' },
  })
  .post('/emails/:email_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsCancelParams,
    response: { 200: 'Email' },
    detail: {
      tags: ['Emails'],
      summary: 'Cancel the schedule of the e-mail.',
      operationId: 'emails/cancel',
    },
  })
  .post('/emails/:email_id/share', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsShareParams,
    body: 'ShareEmailOptions',
    response: { 200: 'ShareEmailResponse' },
    detail: {
      tags: ['Emails'],
      summary: 'Create a shareable link for a sent or received email.',
      operationId: 'emails/share',
    },
  })
  .post('/emails/batch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EmailsModel.emailsSendBatchHeaders,
    body: EmailsModel.emailsSendBatchBody,
    response: { 200: 'CreateBatchEmailsResponse' },
    detail: {
      tags: ['Emails'],
      summary: 'Trigger up to 100 batch emails at once.',
      operationId: 'emails/send-batch',
    },
  })
  .get('/emails/:email_id/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsListAttachmentsParams,
    query: EmailsModel.emailsListAttachmentsQuery,
    response: { 200: 'ListAttachmentsResponse' },
    detail: {
      tags: ['Emails'],
      summary: 'Retrieve a list of attachments for a sent email',
      operationId: 'emails/list-attachments',
    },
  })
  .get('/emails/:email_id/attachments/:attachment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsGetAttachmentParams,
    response: { 200: 'RetrievedAttachment' },
    detail: {
      tags: ['Emails'],
      summary: 'Retrieve a single attachment for a sent email',
      operationId: 'emails/get-attachment',
    },
  })
  .get('/emails/receiving', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.emailsListReceivingQuery,
    response: { 200: 'ListReceivedEmailsResponse' },
    detail: {
      tags: ['Receiving Emails'],
      summary: 'Retrieve a list of received emails',
      operationId: 'emails/list-receiving',
    },
  })
  .get('/emails/receiving/:email_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsGetReceivingParams,
    response: { 200: 'GetReceivedEmailResponse' },
    detail: {
      tags: ['Receiving Emails'],
      summary: 'Retrieve a single received email',
      operationId: 'emails/get-receiving',
    },
  })
  .get('/emails/receiving/:email_id/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsListReceivingAttachmentsParams,
    query: EmailsModel.emailsListReceivingAttachmentsQuery,
    response: { 200: 'ListAttachmentsResponse' },
    detail: {
      tags: ['Receiving Emails'],
      summary: 'Retrieve a list of attachments for a received email',
      operationId: 'emails/list-receiving-attachments',
    },
  })
  .get('/emails/receiving/:email_id/attachments/:attachment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailsModel.emailsGetReceivingAttachmentParams,
    response: { 200: 'RetrievedAttachment' },
    detail: {
      tags: ['Receiving Emails'],
      summary: 'Retrieve a single attachment for a received email',
      operationId: 'emails/get-receiving-attachment',
    },
  })
  .get('/emails/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.emailsMetricsQuery,
    response: { 200: 'GetEmailsMetricsResponse' },
    detail: {
      tags: ['Emails'],
      summary: 'Retrieve account-level email metrics',
      operationId: 'emails/metrics',
    },
  })
