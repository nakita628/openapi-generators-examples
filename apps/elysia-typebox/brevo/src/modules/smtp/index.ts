import { Elysia, t } from 'elysia'
import {
  ErrorModelSchema,
  GetSmtpTemplateOverviewSchema,
  PostSendFailedSchema,
  SendTestEmailSchema,
} from '../../components/schemas'
import { SmtpModel } from './model'

export const smtp = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    GetSmtpTemplateOverview: GetSmtpTemplateOverviewSchema,
    PostSendFailed: PostSendFailedSchema,
    SendTestEmail: SendTestEmailSchema,
  })
  .get('/smtp/blockedContacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmtpModel.getTransacBlockedContactsQuery,
    response: {
      200: SmtpModel.getTransacBlockedContactsResponse200,
      400: SmtpModel.getTransacBlockedContactsResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get the list of blocked or unsubscribed transactional contacts',
      description:
        'Retrieve a paginated list of transactional contacts that have been blocked or unsubscribed, along with the reason for blocking (e.g. hard bounce, admin blocked, spam complaint, or unsubscription via email/API/Marketing Automation). Both `startDate` and `endDate` must be provided together when filtering by date range, and neither date can be in the future. Results default to 50 per page (max 100) and are sorted in descending order of record creation unless overridden with the `sort` parameter.',
      operationId: 'getTransacBlockedContacts',
    },
  })
  .delete('/smtp/blockedContacts/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.deleteSmtpBlockedContactsByEmailParams,
    response: {
      204: t.Void(),
      400: SmtpModel.deleteSmtpBlockedContactsByEmailResponse400,
      404: SmtpModel.deleteSmtpBlockedContactsByEmailResponse404,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Unblock or resubscribe a transactional contact',
      description:
        'Unblock or resubscribe a transactional contact by removing their email address from the blacklist. The email address must be URL-encoded in the path parameter and must be a valid email format. If the contact is not found in the blocklist, a 404 error is returned.',
      operationId: 'deleteSmtpBlockedContactsByEmail',
    },
  })
  .get('/smtp/blockedDomains', () => { throw new Error('Not implemented') }, {
    response: {
      200: SmtpModel.getBlockedDomainsResponse200,
      400: SmtpModel.getBlockedDomainsResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get the list of blocked domains',
      description: 'Get the list of blocked domains',
      operationId: 'getBlockedDomains',
    },
  })
  .post('/smtp/blockedDomains', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmtpModel.blockNewDomainBody,
    response: { 201: t.Void(), 400: SmtpModel.blockNewDomainResponse400 },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Add a new domain to the list of blocked domains',
      description: 'Blocks a new domain in order to avoid messages being sent to the same',
      operationId: 'blockNewDomain',
    },
  })
  .delete('/smtp/blockedDomains/:domain', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.deleteBlockedDomainParams,
    response: { 204: t.Void(), 400: SmtpModel.deleteBlockedDomainResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Unblock an existing domain from the list of blocked domains',
      description: 'Unblocks an existing domain from the list of blocked domains',
      operationId: 'deleteBlockedDomain',
    },
  })
  .post('/smtp/deleteHardbounces', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmtpModel.deleteHardbouncesBody,
    response: { 200: t.Void(), 204: t.Void(), 400: SmtpModel.deleteHardbouncesResponse400 },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Delete hardbounces',
      description: 'Delete hardbounces. To use carefully (e.g. in case of temporary ISP failures)',
      operationId: 'deleteHardbounces',
    },
  })
  .post('/smtp/email', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmtpModel.sendTransacEmailBody,
    response: {
      201: SmtpModel.sendTransacEmailResponse201,
      202: SmtpModel.sendTransacEmailResponse202,
      400: SmtpModel.sendTransacEmailResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Send a transactional email',
      description:
        "Send a transactional email to one or more recipients, either using inline HTML content or a pre-built template via `templateId`. You can schedule emails for future delivery using `scheduledAt` (UTC, up to 5-minute delay), send multiple personalized versions with `messageVersions` (max 2000 total recipients, 99 per version), and attach files via URL or base64-encoded content. A `sender` and `subject` are required when no `templateId` is provided; when a `templateId` is used, the template''s sender and subject are applied unless overridden.",
      operationId: 'sendTransacEmail',
    },
  })
  .delete('/smtp/email/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.deleteScheduledEmailByIdParams,
    response: {
      204: t.Void(),
      400: SmtpModel.deleteScheduledEmailByIdResponse400,
      404: SmtpModel.deleteScheduledEmailByIdResponse404,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Delete scheduled emails by batchId or messageId',
      description:
        'Delete scheduled batch of emails by batchId or single scheduled email by messageId',
      operationId: 'deleteScheduledEmailById',
    },
  })
  .get('/smtp/emailStatus/:identifier', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.getScheduledEmailByIdParams,
    query: SmtpModel.getScheduledEmailByIdQuery,
    response: {
      200: SmtpModel.getScheduledEmailByIdResponse200,
      400: SmtpModel.getScheduledEmailByIdResponse400,
      404: SmtpModel.getScheduledEmailByIdResponse404,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Fetch scheduled emails by batchId or messageId',
      description:
        'Fetch scheduled batch of emails by batchId or single scheduled email by messageId (Can retrieve data upto 30 days old)',
      operationId: 'getScheduledEmailById',
    },
  })
  .get('/smtp/emails', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmtpModel.getTransacEmailsListQuery,
    response: {
      200: SmtpModel.getTransacEmailsListResponse200,
      400: SmtpModel.getTransacEmailsListResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get the list of transactional emails on the basis of allowed filters',
      description:
        'This endpoint will show the list of emails for past 30 days by default. To retrieve emails before that time, please pass startDate and endDate in query filters.',
      operationId: 'getTransacEmailsList',
    },
  })
  .get('/smtp/emails/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.getTransacEmailContentParams,
    response: {
      200: SmtpModel.getTransacEmailContentResponse200,
      400: SmtpModel.getTransacEmailContentResponse400,
      404: SmtpModel.getTransacEmailContentResponse404,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get the personalized content of a sent transactional email',
      description:
        '<Note title="How to get uuid">You can get the uuid using either of the following methods:\nSend a GET request to https://api.brevo.com/v3/smtp/emails and pass the message_id in the url. Use your api-key to authenticate the request and you will get your uuid as a response.\nThe uuid can also be fetched from the transactional logs page in your Brevo account, from the address URL.</Note>',
      operationId: 'getTransacEmailContent',
    },
  })
  .delete('/smtp/log/:identifier', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.deleteSmtpLogByIdentifierParams,
    query: SmtpModel.deleteSmtpLogByIdentifierQuery,
    response: {
      204: t.Void(),
      400: SmtpModel.deleteSmtpLogByIdentifierResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Delete an SMTP transactional log',
      description:
        'Delete SMTP transactional log entries identified by a message ID (enclosed in angle brackets with an @ sign) or a valid email address. Optionally narrow the deletion to a specific date range using `from_date` and `to_date` query parameters (YYYY-MM-DD format). The operation also removes any associated stored email preview content.',
      operationId: 'deleteSmtpLogByIdentifier',
    },
  })
  .get('/smtp/statistics/aggregatedReport', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmtpModel.getAggregatedSmtpReportQuery,
    response: {
      200: SmtpModel.getAggregatedSmtpReportResponse200,
      400: SmtpModel.getAggregatedSmtpReportResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get your transactional email activity aggregated over a period of time',
      description:
        'This endpoint will show the aggregated stats for past 90 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days',
      operationId: 'getAggregatedSmtpReport',
    },
  })
  .get('/smtp/statistics/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmtpModel.getEmailEventReportQuery,
    response: {
      200: SmtpModel.getEmailEventReportResponse200,
      400: SmtpModel.getEmailEventReportResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get all your transactional email activity (unaggregated events)',
      description:
        'This endpoint will show the aggregated stats for past 30 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 90 days',
      operationId: 'getEmailEventReport',
    },
  })
  .get('/smtp/statistics/reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmtpModel.getSmtpReportQuery,
    response: { 200: SmtpModel.getSmtpReportResponse200, 400: SmtpModel.getSmtpReportResponse400 },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get your transactional email activity aggregated per day',
      description:
        'This endpoint will show the aggregated stats per day for the past 10 days by default if `startDate` and `endDate` OR `days` is not passed. The date range can not exceed 30 days.',
      operationId: 'getSmtpReport',
    },
  })
  .post('/smtp/template/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmtpModel.postPreviewSmtpEmailTemplatesBody,
    response: {
      200: SmtpModel.postPreviewSmtpEmailTemplatesResponse200,
      400: SmtpModel.postPreviewSmtpEmailTemplatesResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Generate the rendered preview of transactional template',
      description:
        "Generate a fully rendered preview of a transactional email template by resolving dynamic variables. Provide either an `email` address (to populate variables from the contact''s attributes) or a `params` object with key-value pairs for manual substitution; at least one of these is required alongside the mandatory `templateId`. The response includes the rendered HTML, subject, sender details, preview text, and any feed names used in the template.",
      operationId: 'postPreviewSmtpEmailTemplates',
    },
  })
  .get('/smtp/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmtpModel.getSmtpTemplatesQuery,
    response: {
      200: SmtpModel.getSmtpTemplatesResponse200,
      400: SmtpModel.getSmtpTemplatesResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Get the list of email templates',
      description:
        'Retrieve a paginated list of all transactional email templates (including automation templates) with their details such as name, subject, sender, status, HTML content, and timestamps. Results default to 50 per page (max 1000) and are sorted in descending creation order unless overridden. You can filter by active/inactive status using `templateStatus` and by editor type using `editorType` (currently only `richTextEditor` is supported).',
      operationId: 'getSmtpTemplates',
    },
  })
  .post('/smtp/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmtpModel.createSmtpTemplateBody,
    response: {
      201: SmtpModel.createSmtpTemplateResponse201,
      400: SmtpModel.createSmtpTemplateResponse400,
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Create an email template',
      description:
        'Create a new transactional email template with the specified sender, subject, and content. The `sender`, `subject`, and `templateName` fields are required. Template content can be provided via `htmlContent` (minimum 10 characters) or `htmlUrl`; at least one must be supplied. Templates are created as inactive by default unless `isActive` is explicitly set to `true`.',
      operationId: 'createSmtpTemplate',
    },
  })
  .get('/smtp/templates/:templateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.getSmtpTemplateParams,
    response: {
      200: 'GetSmtpTemplateOverview',
      400: SmtpModel.getSmtpTemplateResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Returns the template information',
      description:
        'Retrieve the full details of a specific transactional email template by its numeric ID or custom template identifier string. The response includes the template name, subject, sender information, HTML content, active status, creation and modification timestamps, reply-to address, tag, and a `doiTemplate` flag indicating whether the template is a double opt-in template (detected by the presence of optin-related tags or variables in the content).',
      operationId: 'getSmtpTemplate',
    },
  })
  .put('/smtp/templates/:templateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.updateSmtpTemplateParams,
    body: SmtpModel.updateSmtpTemplateBody,
    response: { 204: t.Void(), 400: SmtpModel.updateSmtpTemplateResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Update an email template',
      description:
        'Update an existing transactional email template by its numeric ID or custom template identifier string. All fields in the request body are optional; only the provided fields will be updated. You can update the template name, subject, sender, reply-to address, HTML content (via `htmlContent` or `htmlUrl`), active status, tag, attachment URL, and the personalized `toField`. Only one of sender email or sender ID should be provided per request.',
      operationId: 'updateSmtpTemplate',
    },
  })
  .delete('/smtp/templates/:templateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.deleteSmtpTemplateParams,
    response: { 204: t.Void(), 400: SmtpModel.deleteSmtpTemplateResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Delete an inactive email template',
      description:
        'Permanently delete a transactional email template by its numeric ID. Only inactive templates can be deleted; attempting to delete an active template returns a 405 error. To deactivate a template before deletion, use `PUT /smtp/templates/{templateId}` with `isActive` set to `false`. Deletion also removes associated newsletter template data and triggers asynchronous cleanup of shared assets.',
      operationId: 'deleteSmtpTemplate',
    },
  })
  .post('/smtp/templates/:templateId/sendTest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmtpModel.sendTestTemplateParams,
    body: 'SendTestEmail',
    response: { 204: t.Void(), 400: 'PostSendFailed', 404: 'ErrorModel' },
    detail: {
      tags: ['Transactional emails'],
      summary: 'Send a template to your test list',
      description:
        'Send a test email of the specified transactional template to one or more recipients. Provide an array of email addresses in the `emailTo` field; if left empty, the test mail is sent to your entire test list. You can send a maximum of 50 test emails per day, and all provided email addresses must be valid.',
      operationId: 'sendTestTemplate',
    },
  })
