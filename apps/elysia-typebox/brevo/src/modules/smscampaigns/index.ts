import { Elysia, t } from 'elysia'
import {
  ErrorModelSchema,
  GetCampaignRecipientsSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
  SendReportSchema,
  UpdateCampaignStatusSchema,
} from '../../components/schemas'
import { SmscampaignsModel } from './model'

export const smscampaigns = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    GetCampaignRecipients: GetCampaignRecipientsSchema,
    GetSmsCampaignOverview: GetSmsCampaignOverviewSchema,
    GetSmsCampaignStats: GetSmsCampaignStatsSchema,
    SendReport: SendReportSchema,
    UpdateCampaignStatus: UpdateCampaignStatusSchema,
  })
  .get('/smsCampaigns', ({ query }) => { throw new Error('Not implemented') }, {
    query: SmscampaignsModel.getSmsCampaignsQuery,
    response: {
      200: SmscampaignsModel.getSmsCampaignsResponse200,
      400: SmscampaignsModel.getSmsCampaignsResponse400,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Returns the information for all your created SMS campaigns',
      description:
        'Retrieve a paginated list of all your SMS campaigns with their statistics and recipient information. Results can be filtered by status and date range, with a default limit of 500 and maximum of 1000 per page. The sort order defaults to descending by creation date; date filters are only available when status is not passed or is set to sent.',
      operationId: 'getSmsCampaigns',
    },
  })
  .post('/smsCampaigns', ({ body }) => { throw new Error('Not implemented') }, {
    body: SmscampaignsModel.createSmsCampaignBody,
    response: {
      201: SmscampaignsModel.createSmsCampaignResponse201,
      400: SmscampaignsModel.createSmsCampaignResponse400,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Creates an SMS campaign',
      description:
        'Create a new SMS campaign with the required name, sender, and content fields. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the content should stay within 160 characters per SMS segment. If a scheduledAt date is provided, listIds in recipients become mandatory; accounts under validation are limited to 4 total campaigns and campaigns with more than 10 recipients will be saved as draft.',
      operationId: 'createSmsCampaign',
    },
  })
  .get('/smsCampaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.getSmsCampaignParams,
    response: {
      200: SmscampaignsModel.getSmsCampaignResponse200,
      400: SmscampaignsModel.getSmsCampaignResponse400,
      404: SmscampaignsModel.getSmsCampaignResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Get an SMS campaign',
      description:
        'Retrieve detailed information about a specific SMS campaign by its ID, including campaign content, sender, recipients with list names, statistics (delivered, sent, bounces, unsubscriptions, answered), and tags. Unlike the list endpoint, recipients are returned as objects with id and name fields rather than plain IDs.',
      operationId: 'getSmsCampaign',
    },
  })
  .put('/smsCampaigns/:campaignId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.updateSmsCampaignParams,
    body: SmscampaignsModel.updateSmsCampaignBody,
    response: {
      204: t.Void(),
      400: SmscampaignsModel.updateSmsCampaignResponse400,
      404: SmscampaignsModel.updateSmsCampaignResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Update an SMS campaign',
      description:
        "Update an existing SMS campaign''s properties such as name, sender, content, recipients, scheduled date, organisation prefix, and unsubscribe instructions. The request body must contain at least one valid field to update. The campaign must exist and must be of type SMS; if a scheduledAt is provided, valid recipients must be present either in the request or already configured on the campaign.",
      operationId: 'updateSmsCampaign',
    },
  })
  .delete('/smsCampaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.deleteSmsCampaignParams,
    response: {
      204: t.Void(),
      400: SmscampaignsModel.deleteSmsCampaignResponse400,
      404: SmscampaignsModel.deleteSmsCampaignResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Delete an SMS campaign',
      description:
        'Delete an SMS campaign by its campaign ID. Only campaigns that have not been scheduled or sent can be deleted; attempting to delete a campaign that is queued, in process, or has been sent with recipients will return a 403 permission denied error.',
      operationId: 'deleteSmsCampaign',
    },
  })
  .post('/smsCampaigns/:campaignId/exportRecipients', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.requestSmsRecipientExportParams,
    body: SmscampaignsModel.requestSmsRecipientExportBody,
    response: {
      202: SmscampaignsModel.requestSmsRecipientExportResponse202,
      400: SmscampaignsModel.requestSmsRecipientExportResponse400,
      404: SmscampaignsModel.requestSmsRecipientExportResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: "Export an SMS campaign's recipients",
      description:
        'It returns the background process ID which on completion calls the notify URL that you have set in the input.',
      operationId: 'requestSmsRecipientExport',
    },
  })
  .post('/smsCampaigns/:campaignId/sendNow', ({ params }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.sendSmsCampaignNowParams,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      402: 'ErrorModel',
      404: SmscampaignsModel.sendSmsCampaignNowResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Send your SMS campaign immediately',
      description:
        "Send an existing SMS campaign immediately by scheduling it for the current time. The system verifies your account''s SMS credit balance before dispatching; if credits are insufficient or the remaining credit is less than the number of recipients, a 402 error is returned. The campaign must have valid recipients and content already configured.",
      operationId: 'sendSmsCampaignNow',
    },
  })
  .post('/smsCampaigns/:campaignId/sendReport', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.sendSmsReportParams,
    body: 'SendReport',
    response: {
      204: t.Void(),
      400: SmscampaignsModel.sendSmsReportResponse400,
      404: SmscampaignsModel.sendSmsReportResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: "Send an SMS campaign's report",
      description:
        'Send report of Sent and Archived campaign, to the specified email addresses, with respective data and a pdf attachment in detail.',
      operationId: 'sendSmsReport',
    },
  })
  .post('/smsCampaigns/:campaignId/sendTest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.sendTestSmsParams,
    body: SmscampaignsModel.sendTestSmsBody,
    response: {
      204: t.Void(),
      400: SmscampaignsModel.sendTestSmsResponse400,
      404: SmscampaignsModel.sendTestSmsResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: 'Send a test SMS campaign',
      description:
        'Send a test SMS to a specified phone number to preview the campaign before sending it to all recipients. The phone number must belong to one of your existing contacts in your Brevo account and must not be blacklisted. The number should include the country code (e.g. 33689965433).',
      operationId: 'sendTestSms',
    },
  })
  .put('/smsCampaigns/:campaignId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SmscampaignsModel.updateSmsCampaignStatusParams,
    body: 'UpdateCampaignStatus',
    response: {
      204: t.Void(),
      400: SmscampaignsModel.updateSmsCampaignStatusResponse400,
      404: SmscampaignsModel.updateSmsCampaignStatusResponse404,
    },
    detail: {
      tags: ['SMS Campaigns'],
      summary: "Update a campaign's status",
      description:
        'Update the status of an SMS campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
      operationId: 'updateSmsCampaignStatus',
    },
  })
