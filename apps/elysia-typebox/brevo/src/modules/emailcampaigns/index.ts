import { Elysia, t } from 'elysia'
import {
  AbTestVersionClicksSchema,
  AbTestVersionStatsSchema,
  ErrorModelSchema,
  GetCampaignRecipientsSchema,
  GetCampaignStatsSchema,
  GetDeviceBrowserStatsSchema,
  GetExtendedCampaignOverviewSchema,
  GetExtendedCampaignStatsSchema,
  PostSendFailedSchema,
  SendReportSchema,
  SendTestEmailSchema,
  UpdateCampaignStatusSchema,
} from '../../components/schemas'
import { EmailcampaignsModel } from './model'

export const emailcampaigns = new Elysia()
  .model({
    AbTestVersionClicks: AbTestVersionClicksSchema,
    AbTestVersionStats: AbTestVersionStatsSchema,
    ErrorModel: ErrorModelSchema,
    GetCampaignRecipients: GetCampaignRecipientsSchema,
    GetCampaignStats: GetCampaignStatsSchema,
    GetDeviceBrowserStats: GetDeviceBrowserStatsSchema,
    GetExtendedCampaignOverview: GetExtendedCampaignOverviewSchema,
    GetExtendedCampaignStats: GetExtendedCampaignStatsSchema,
    PostSendFailed: PostSendFailedSchema,
    SendReport: SendReportSchema,
    SendTestEmail: SendTestEmailSchema,
    UpdateCampaignStatus: UpdateCampaignStatusSchema,
  })
  .get('/emailCampaigns', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailcampaignsModel.getEmailCampaignsQuery,
    response: {
      200: EmailcampaignsModel.getEmailCampaignsResponse200,
      400: EmailcampaignsModel.getEmailCampaignsResponse400,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Return all your created email campaigns',
      description:
        '<Note>The response payload for this endpoint has changed\nYou now need to specify which type of statistics you would like to retrieve. For more information visit [this page](https://developers.brevo.com/changelog/get-all-marketing-campaigns).</Note>',
      operationId: 'getEmailCampaigns',
    },
  })
  .post('/emailCampaigns', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailcampaignsModel.createEmailCampaignBody,
    response: {
      201: EmailcampaignsModel.createEmailCampaignResponse201,
      400: EmailcampaignsModel.createEmailCampaignResponse400,
      405: 'ErrorModel',
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Create an email campaign',
      description:
        'Create a new email campaign. The campaign requires at minimum a name and sender details, and is created in draft status by default. You must provide email content via one of three mutually exclusive options: htmlContent (inline HTML), htmlUrl (remote URL), or templateId (existing template); additionally, A/B testing can be enabled by setting abTesting to true with subjectA and subjectB, but this is incompatible with sendAtBestTime.',
      operationId: 'createEmailCampaign',
    },
  })
  .post('/emailCampaigns/images', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailcampaignsModel.uploadImageToGalleryBody,
    response: {
      201: EmailcampaignsModel.uploadImageToGalleryResponse201,
      400: EmailcampaignsModel.uploadImageToGalleryResponse400,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: "Upload an image to your account's image gallery",
      description:
        "Upload an image to your account''s image gallery by providing an absolute URL to the image. The maximum allowed image size is 2MB and supported formats are jpeg, jpg, png, bmp, and gif; local file uploads are not supported.",
      operationId: 'uploadImageToGallery',
    },
  })
  .get('/emailCampaigns/:campaignId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.getEmailCampaignParams,
    query: EmailcampaignsModel.getEmailCampaignQuery,
    response: {
      200: EmailcampaignsModel.getEmailCampaignResponse200,
      400: EmailcampaignsModel.getEmailCampaignResponse400,
      404: EmailcampaignsModel.getEmailCampaignResponse404,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Get an email campaign report',
      description:
        'Retrieve detailed information about a specific email campaign by its ID, including recipients, statistics, and HTML content. Use the statistics query parameter to select which statistics to include (globalStats, linksStats, statsByDomain, statsByDevice, or statsByBrowser); statsByDevice and statsByBrowser are only available on this single-campaign endpoint. You can exclude HTML content from the response by setting excludeHtmlContent to true.',
      operationId: 'getEmailCampaign',
    },
  })
  .put('/emailCampaigns/:campaignId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.updateEmailCampaignParams,
    body: EmailcampaignsModel.updateEmailCampaignBody,
    response: {
      204: t.Void(),
      400: EmailcampaignsModel.updateEmailCampaignResponse400,
      404: EmailcampaignsModel.updateEmailCampaignResponse404,
      405: 'ErrorModel',
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Update an email campaign',
      description:
        "Update an existing email campaign''s properties such as name, subject, content, sender, recipients, schedule, and A/B testing configuration. The campaign must exist and the request body must contain at least one valid field to update. Only draft or scheduled campaigns can be modified; if sendAtBestTime is enabled, IP warmup will be automatically disabled.",
      operationId: 'updateEmailCampaign',
    },
  })
  .delete('/emailCampaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.deleteEmailCampaignParams,
    response: {
      204: t.Void(),
      400: EmailcampaignsModel.deleteEmailCampaignResponse400,
      403: 'ErrorModel',
      404: EmailcampaignsModel.deleteEmailCampaignResponse404,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Delete an email campaign',
      description:
        'Delete an email campaign by its campaign ID. Only campaigns that have not been scheduled can be deleted; attempting to delete a campaign that has already been scheduled will return a 403 permission denied error. Related data in templates, newsletter builder, and schedule collections is also cleaned up.',
      operationId: 'deleteEmailCampaign',
    },
  })
  .get('/emailCampaigns/:campaignId/abTestCampaignResult', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.getAbTestCampaignResultParams,
    response: {
      200: EmailcampaignsModel.getAbTestCampaignResultResponse200,
      400: EmailcampaignsModel.getAbTestCampaignResultResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Get an A/B test email campaign results',
      description: 'Obtain winning version of an A/B test email campaign',
      operationId: 'getAbTestCampaignResult',
    },
  })
  .post('/emailCampaigns/:campaignId/exportRecipients', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.emailExportRecipientsParams,
    body: EmailcampaignsModel.emailExportRecipientsBody,
    response: {
      202: EmailcampaignsModel.emailExportRecipientsResponse202,
      400: EmailcampaignsModel.emailExportRecipientsResponse400,
      404: EmailcampaignsModel.emailExportRecipientsResponse404,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Export the recipients of an email campaign',
      description:
        'Export the recipients of a sent email campaign as an asynchronous process, filtered by recipient type (e.g. openers, clickers, hardBounces). The recipientsType field is required and determines which subset of recipients to export. An optional notifyURL webhook will be called once the export is complete, and the response returns a processId to track the export status.',
      operationId: 'emailExportRecipients',
    },
  })
  .post('/emailCampaigns/:campaignId/sendNow', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.sendEmailCampaignNowParams,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      402: 'ErrorModel',
      404: EmailcampaignsModel.sendEmailCampaignNowResponse404,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Send an email campaign immediately, based on campaignId',
      description:
        "Send an existing email campaign immediately by scheduling it for the current time. The campaign must have valid recipients and content configured before sending. The system verifies your account''s send limit and credit balance before dispatching; if credits are insufficient, a 402 error is returned.",
      operationId: 'sendEmailCampaignNow',
    },
  })
  .post('/emailCampaigns/:campaignId/sendReport', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.sendReportParams,
    body: 'SendReport',
    response: {
      204: t.Void(),
      400: EmailcampaignsModel.sendReportResponse400,
      404: EmailcampaignsModel.sendReportResponse404,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Send the report of a campaign',
      description: 'A PDF will be sent to the specified email addresses',
      operationId: 'sendReport',
    },
  })
  .post('/emailCampaigns/:campaignId/sendTest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.sendTestEmailParams,
    body: 'SendTestEmail',
    response: { 204: t.Void(), 400: 'PostSendFailed', 404: 'PostSendFailed' },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Send an email campaign to your test list',
      description:
        'Send a test version of an email campaign to specified email addresses or your entire test list. If the emailTo array is left empty, the test mail will be sent to all addresses in your test list. You can send a maximum of 50 test emails per day.',
      operationId: 'sendTestEmail',
    },
  })
  .get('/emailCampaigns/:campaignId/sharedUrl', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.getSharedTemplateUrlParams,
    response: {
      200: EmailcampaignsModel.getSharedTemplateUrlResponse200,
      400: EmailcampaignsModel.getSharedTemplateUrlResponse400,
      404: 'ErrorModel',
      405: 'ErrorModel',
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Get a shared template url',
      description:
        'Get a unique URL to share & import an email template from one Brevo account to another.',
      operationId: 'getSharedTemplateUrl',
    },
  })
  .put('/emailCampaigns/:campaignId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailcampaignsModel.updateCampaignStatusParams,
    body: 'UpdateCampaignStatus',
    response: {
      204: t.Void(),
      400: EmailcampaignsModel.updateCampaignStatusResponse400,
      404: EmailcampaignsModel.updateCampaignStatusResponse404,
    },
    detail: {
      tags: ['Email Campaigns'],
      summary: 'Update an email campaign status',
      description:
        'Update the status of an email campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
      operationId: 'updateCampaignStatus',
    },
  })
