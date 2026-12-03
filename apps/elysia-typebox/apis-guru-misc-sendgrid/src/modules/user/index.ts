import { Elysia, t } from 'elysia'
import {
  EnforcedTlsRequestResponseSchema,
  EventWebhookResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  GlobalErrorResponseSchemaSchema,
  MailBatchIdSchema,
  ParseSettingSchema,
  UserProfileSchema,
  UserScheduledSendStatusSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    EnforcedTlsRequestResponse: EnforcedTlsRequestResponseSchema,
    EventWebhookResponse: EventWebhookResponseSchema,
    EventWebhookUpdateOauthRequest: EventWebhookUpdateOauthRequestSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    MailBatchId: MailBatchIdSchema,
    ParseSetting: ParseSettingSchema,
    UserProfile: UserProfileSchema,
    UserScheduledSendStatus: UserScheduledSendStatusSchema,
  })
  .get('/user/account', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserAccountHeaders,
    response: { 200: UserModel.GETUserAccountResponse200 },
    detail: {
      tags: ['Users API'],
      summary: "Get a user's account information.",
      description:
        "**This endpoint allows you to retrieve your user account details.**\n\nYour user's account information includes the user's account type and reputation.",
      operationId: 'GET_user-account',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/credits', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserCreditsHeaders,
    response: { 200: UserModel.GETUserCreditsResponse200 },
    detail: {
      tags: ['Users API'],
      summary: 'Retrieve your credit balance',
      description:
        '**This endpoint allows you to retrieve the current credit balance for your account.**\n\nEach account has a credit balance, which is a base number of emails it can send before receiving per-email charges. For more information about credits and billing, see [Billing and Plan details information](https://sendgrid.com/docs/ui/account-and-settings/billing/).',
      operationId: 'GET_user-credits',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/email', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserEmailHeaders,
    response: { 200: UserModel.GETUserEmailResponse200 },
    detail: {
      tags: ['Users API'],
      summary: 'Retrieve your account email address',
      description:
        '**This endpoint allows you to retrieve the email address currently on file for your account.**',
      operationId: 'GET_user-email',
      security: [{ Authorization: [] }],
    },
  })
  .put('/user/email', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PUTUserEmailHeaders,
    body: UserModel.PUTUserEmailBody,
    response: { 200: UserModel.PUTUserEmailResponse200 },
    detail: {
      tags: ['Users API'],
      summary: 'Update your account email address',
      description:
        '**This endpoint allows you to update the email address currently on file for your account.**',
      operationId: 'PUT_user-email',
      security: [{ Authorization: [] }],
    },
  })
  .put('/user/password', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PUTUserPasswordHeaders,
    body: UserModel.PUTUserPasswordBody,
    response: { 200: UserModel.PUTUserPasswordResponse200 },
    detail: {
      tags: ['Users API'],
      summary: 'Update your password',
      description: '**This endpoint allows you to update your password.**',
      operationId: 'PUT_user-password',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/profile', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserProfileHeaders,
    response: { 200: UserModel.GETUserProfileResponse200 },
    detail: {
      tags: ['Users API'],
      summary: "Get a user's profile",
      operationId: 'GET_user-profile',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/user/profile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PATCHUserProfileHeaders,
    body: 'UserProfile',
    response: { 200: 'UserProfile', 401: 'GlobalErrorResponseSchema' },
    detail: {
      tags: ['Users API'],
      summary: "Update a user's profile",
      description:
        '**This endpoint allows you to update your current profile details.**\n\nAny one or more of the parameters can be updated via the PATCH `/user/profile` endpoint. You must include at least one when you PATCH.',
      operationId: 'PATCH_user-profile',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/scheduled_sends', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserScheduledSendsHeaders,
    response: {
      200: UserModel.GETUserScheduledSendsResponse200,
      400: UserModel.GETUserScheduledSendsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.GETUserScheduledSendsResponse500,
    },
    detail: {
      tags: ['Cancel Scheduled Sends'],
      summary: 'Retrieve all scheduled sends',
      description:
        '**This endpoint allows you to retrieve all cancelled and paused scheduled send information.**\n\nThis endpoint will return only the scheduled sends that are associated with a `batch_id`. If you have scheduled a send using the `/mail/send` endpoint and the `send_at` field but no `batch_id`, the send will be scheduled for delivery; however, it will not be returned by this endpoint. For this reason, you should assign a `batch_id` to any scheduled send you may need to pause or cancel in the future.',
      operationId: 'GET_user-scheduled_sends',
      security: [{ Authorization: [] }],
    },
  })
  .post('/user/scheduled_sends', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.POSTUserScheduledSendsHeaders,
    body: UserModel.POSTUserScheduledSendsBody,
    response: {
      201: 'UserScheduledSendStatus',
      400: UserModel.POSTUserScheduledSendsResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.POSTUserScheduledSendsResponse500,
    },
    detail: {
      tags: ['Cancel Scheduled Sends'],
      summary: 'Cancel or pause a scheduled send',
      description:
        '**This endpoint allows you to cancel or pause a scheduled send associated with a `batch_id`.**\n\nPassing this endpoint a `batch_id` and status will cancel or pause the scheduled send.\n\nOnce a scheduled send is set to `pause` or `cancel` you must use the "Update a scheduled send" endpoint to change its status or the "Delete a cancellation or pause from a scheduled send" endpoint to remove the status. Passing a status change to a scheduled send that has already been paused or cancelled will result in a `400` level status code.\n\nIf the maximum number of cancellations/pauses are added to a send, a `400` level status code will be returned.',
      operationId: 'POST_user-scheduled_sends',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/scheduled_sends/:batch_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GETUserScheduledSendsBatchIdParams,
    headers: UserModel.GETUserScheduledSendsBatchIdHeaders,
    response: {
      200: UserModel.GETUserScheduledSendsBatchIdResponse200,
      400: UserModel.GETUserScheduledSendsBatchIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.GETUserScheduledSendsBatchIdResponse500,
    },
    detail: {
      tags: ['Cancel Scheduled Sends'],
      summary: 'Retrieve scheduled send',
      description:
        '**This endpoint allows you to retrieve the cancel/paused scheduled send information for a specific `batch_id`.**',
      operationId: 'GET_user-scheduled_sends-batch_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/user/scheduled_sends/:batch_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DELETEUserScheduledSendsBatchIdParams,
    headers: UserModel.DELETEUserScheduledSendsBatchIdHeaders,
    response: {
      204: t.Void(),
      400: UserModel.DELETEUserScheduledSendsBatchIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.DELETEUserScheduledSendsBatchIdResponse500,
    },
    detail: {
      tags: ['Cancel Scheduled Sends'],
      summary: 'Delete a cancellation or pause from a scheduled send',
      description:
        '**This endpoint allows you to delete the cancellation/pause of a scheduled send.**\n\nScheduled sends cancelled less than 10 minutes before the scheduled time are not guaranteed to be cancelled.',
      operationId: 'DELETE_user-scheduled_sends-batch_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/user/scheduled_sends/:batch_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.PATCHUserScheduledSendsBatchIdParams,
    headers: UserModel.PATCHUserScheduledSendsBatchIdHeaders,
    body: UserModel.PATCHUserScheduledSendsBatchIdBody,
    response: {
      204: UserModel.PATCHUserScheduledSendsBatchIdResponse204,
      400: UserModel.PATCHUserScheduledSendsBatchIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.PATCHUserScheduledSendsBatchIdResponse500,
    },
    detail: {
      tags: ['Cancel Scheduled Sends'],
      summary: 'Update a scheduled send',
      description:
        '**This endpoint allows you to update the status of a scheduled send for the given `batch_id`.**\n\nIf you have already set a `cancel` or `pause` status on a scheduled send using the "Cancel or pause a scheduled send" endpoint, you can update it\'s status using this endpoint. Attempting to update a status once it has been set with the "Cancel or pause a scheduled send" endpoint will result in a `400` error.',
      operationId: 'PATCH_user-scheduled_sends-batch_id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/settings/enforced_tls', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserSettingsEnforcedTlsHeaders,
    response: {
      200: 'EnforcedTlsRequestResponse',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.GETUserSettingsEnforcedTlsResponse500,
    },
    detail: {
      tags: ['Settings - Enforced TLS'],
      summary: 'Retrieve current Enforced TLS settings.',
      description:
        '**This endpoint allows you to retrieve your current Enforced TLS settings.**\n\nThe Enforced TLS settings specify whether or not the recipient is required to support TLS or have a valid certificate.\n\nIf either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.',
      operationId: 'GET_user-settings-enforced_tls',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/user/settings/enforced_tls', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PATCHUserSettingsEnforcedTlsHeaders,
    body: 'EnforcedTlsRequestResponse',
    response: {
      200: 'EnforcedTlsRequestResponse',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.PATCHUserSettingsEnforcedTlsResponse500,
    },
    detail: {
      tags: ['Settings - Enforced TLS'],
      summary: 'Update Enforced TLS settings',
      description:
        '**This endpoint allows you to update your Enforced TLS settings.**\n\nTo require TLS from recipients, set `require_tls` to `true`. If either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.\n\n> Twilio SendGrid supports TLS 1.1 and higher and does not support older versions of TLS due to security vulnerabilities.',
      operationId: 'PATCH_user-settings-enforced_tls',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/username', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserUsernameHeaders,
    response: { 200: UserModel.GETUserUsernameResponse200 },
    detail: {
      tags: ['Users API'],
      summary: 'Retrieve your username',
      description: '**This endpoint allows you to retrieve your current account username.**',
      operationId: 'GET_user-username',
      security: [{ Authorization: [] }],
    },
  })
  .put('/user/username', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PUTUserUsernameHeaders,
    body: UserModel.PUTUserUsernameBody,
    response: { 200: UserModel.PUTUserUsernameResponse200 },
    detail: {
      tags: ['Users API'],
      summary: 'Update your username',
      description: '**This endpoint allows you to update the username for your account.**',
      operationId: 'PUT_user-username',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/webhooks/event/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserWebhooksEventSettingsHeaders,
    response: { 200: 'EventWebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve Event Webhook settings',
      description:
        '**This endpoint allows you to retrieve your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
      operationId: 'GET_user-webhooks-event-settings',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/user/webhooks/event/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PATCHUserWebhooksEventSettingsHeaders,
    body: 'EventWebhookUpdateOauthRequest',
    response: { 200: 'EventWebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update Event Notification Settings',
      description:
        '**This endpoint allows you to update your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
      operationId: 'PATCH_user-webhooks-event-settings',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/webhooks/event/settings/signed', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserWebhooksEventSettingsSignedHeaders,
    response: { 200: UserModel.GETUserWebhooksEventSettingsSignedResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve Signed Webhook Public Key',
      description:
        "**This endpoint allows you to retrieve your signed webhook's public key.**\n\nOnce you have enabled signing of the Event Webhook, you will need the public key provided to verify the signatures on requests coming from Twilio SendGrid. You can retrieve the public key from this endpoint at any time.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).",
      operationId: 'GET_user-webhooks-event-settings-signed',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/user/webhooks/event/settings/signed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PATCHUserWebhooksEventSettingsSignedHeaders,
    body: UserModel.PATCHUserWebhooksEventSettingsSignedBody,
    response: {
      200: UserModel.PATCHUserWebhooksEventSettingsSignedResponse200,
      400: UserModel.PATCHUserWebhooksEventSettingsSignedResponse400,
      401: UserModel.PATCHUserWebhooksEventSettingsSignedResponse401,
      500: UserModel.PATCHUserWebhooksEventSettingsSignedResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Enable/Disable Signed Webhook',
      description:
        '**This endpoint allows you to enable or disable signing of the Event Webhook.**\n\nThis endpoint takes a single boolean request parameter, `enabled`. You may either enable or disable signing of the Event Webhook using this endpoint. Once enabled, you can retrieve your public key using the `/webhooks/event/settings/signed` endpoint.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).',
      operationId: 'PATCH_user-webhooks-event-settings-signed',
      security: [{ Authorization: [] }],
    },
  })
  .post('/user/webhooks/event/test', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.POSTUserWebhooksEventTestHeaders,
    body: UserModel.POSTUserWebhooksEventTestBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Test Event Notification Settings',
      description:
        '**This endpoint allows you to test your event webhook by sending a fake event notification post to the provided URL.**\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.\n\n>**Tip**: Retry logic for this endpoint differs from other endpoints, which use a rolling 24-hour retry.\n\nIf your web server does not return a 2xx response type, we will retry a POST request until we receive a 2xx response or the maximum time of 10 minutes has expired.',
      operationId: 'POST_user-webhooks-event-test',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/webhooks/parse/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GETUserWebhooksParseSettingsHeaders,
    response: {
      200: UserModel.GETUserWebhooksParseSettingsResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.GETUserWebhooksParseSettingsResponse500,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve all parse settings',
      description:
        '**This endpoint allows you to retrieve all of your current inbound parse settings.**',
      operationId: 'GET_user-webhooks-parse-settings',
      security: [{ Authorization: [] }],
    },
  })
  .post('/user/webhooks/parse/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.POSTUserWebhooksParseSettingsHeaders,
    body: 'ParseSetting',
    response: {
      201: 'ParseSetting',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.POSTUserWebhooksParseSettingsResponse500,
    },
    detail: {
      tags: ['Settings - Inbound Parse'],
      summary: 'Create a parse setting',
      description:
        '**This endpoint allows you to create a new inbound parse setting.**\n\nCreating an Inbound Parse setting requires two pieces of information: a `url` and a `hostname`.\n\nThe `hostname` must correspond to a domain authenticated by Twilio SendGrid on your account. If you need to complete domain authentication, you can use the [Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth) or the "Authenticate a domain" endpoint. See "[How to Set Up Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/)" for instructions.\n\nAny email received by the `hostname` will be parsed when you complete this setup. You must also add a Twilio SendGrid MX record to this domain\'s DNS records. See "[Setting up the Inbound Parse Webhook](https://sendgrid.com/docs/for-developers/parsing-email/setting-up-the-inbound-parse-webhook/)" for full instructions.\n\nThe `url` represents a location where the parsed message data will be delivered. Twilio SendGrid will make an HTTP POST request to this `url` with the message data. The `url` must be publicly reachable, and your application must return a `200` status code to signal that the message data has been received.',
      operationId: 'POST_user-webhooks-parse-settings',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/webhooks/parse/settings/:hostname', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GETUserWebhooksParseSettingsHostnameParams,
    headers: UserModel.GETUserWebhooksParseSettingsHostnameHeaders,
    response: {
      200: 'ParseSetting',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.GETUserWebhooksParseSettingsHostnameResponse500,
    },
    detail: {
      tags: ['Settings - Inbound Parse'],
      summary: 'Retrieve a specific parse setting',
      description:
        '**This endpoint allows you to retrieve a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
      operationId: 'GET_user-webhooks-parse-settings-hostname',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/user/webhooks/parse/settings/:hostname', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DELETEUserWebhooksParseSettingsHostnameParams,
    headers: UserModel.DELETEUserWebhooksParseSettingsHostnameHeaders,
    response: {
      204: UserModel.DELETEUserWebhooksParseSettingsHostnameResponse204,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.DELETEUserWebhooksParseSettingsHostnameResponse500,
    },
    detail: {
      tags: ['Settings - Inbound Parse'],
      summary: 'Delete a parse setting',
      description:
        '**This endpoint allows you to delete a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
      operationId: 'DELETE_user-webhooks-parse-settings-hostname',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/user/webhooks/parse/settings/:hostname', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.PATCHUserWebhooksParseSettingsHostnameParams,
    headers: UserModel.PATCHUserWebhooksParseSettingsHostnameHeaders,
    body: 'ParseSetting',
    response: {
      200: 'ParseSetting',
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: UserModel.PATCHUserWebhooksParseSettingsHostnameResponse500,
    },
    detail: {
      tags: ['Settings - Inbound Parse'],
      summary: 'Update a parse setting',
      description:
        '**This endpoint allows you to update a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
      operationId: 'PATCH_user-webhooks-parse-settings-hostname',
      security: [{ Authorization: [] }],
    },
  })
  .get('/user/webhooks/parse/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UserModel.GETUserWebhooksParseStatsQuery,
    headers: UserModel.GETUserWebhooksParseStatsHeaders,
    response: { 200: UserModel.GETUserWebhooksParseStatsResponse200 },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieves Inbound Parse Webhook statistics.',
      description:
        "**This endpoint allows you to retrieve the statistics for your Parse Webhook useage.**\n\nSendGrid's Inbound Parse Webhook allows you to parse the contents and attachments of incomming emails. The Parse API can then POST the parsed emails to a URL that you specify. The Inbound Parse Webhook cannot parse messages greater than 30MB in size, including all attachments.\n\nThere are a number of pre-made integrations for the SendGrid Parse Webhook which make processing events easy. You can find these integrations in the [Library Index](https://sendgrid.com/docs/Integrate/libraries.html#-Webhook-Libraries).",
      operationId: 'GET_user-webhooks-parse-stats',
      security: [{ Authorization: [] }],
    },
  })
