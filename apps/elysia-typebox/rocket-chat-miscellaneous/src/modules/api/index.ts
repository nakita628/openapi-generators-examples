import { Elysia, t } from 'elysia'
import { ContactSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ Contact: ContactSchema })
  .get('/api/v1/email-inbox.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EmailInboxListQuery,
    headers: ApiModel.getApiV1EmailInboxListHeaders,
    response: {
      200: ApiModel.getApiV1EmailInboxListResponse200,
      401: ApiModel.getApiV1EmailInboxListResponse401,
      403: ApiModel.getApiV1EmailInboxListResponse403,
    },
    detail: {
      tags: ['Email Inbox'],
      summary: 'List Email Inbox',
      description:
        'Gets Omnichannel email inbox list.\n\nPermissions required:- `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|3.11.0-rc.0         | Added       |',
      operationId: 'get-api-v1-email-inbox.list',
    },
  })
  .post('/api/v1/email-inbox', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1EmailInboxHeaders,
    body: ApiModel.postApiV1EmailInboxBody,
    response: {
      200: ApiModel.postApiV1EmailInboxResponse200,
      400: ApiModel.postApiV1EmailInboxResponse400,
      401: ApiModel.postApiV1EmailInboxResponse401,
      403: ApiModel.postApiV1EmailInboxResponse403,
    },
    detail: {
      tags: ['Email Inbox'],
      summary: 'Set Email Inbox',
      description:
        'Configure the Omnichannel email inbox for your server.\n\nPermissions required:- `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
      operationId: 'post-api-v1-email-inbox',
    },
  })
  .get('/api/v1/email-inbox/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1EmailInboxIdParams,
    headers: ApiModel.getApiV1EmailInboxIdHeaders,
    response: {
      200: ApiModel.getApiV1EmailInboxIdResponse200,
      400: ApiModel.getApiV1EmailInboxIdResponse400,
      401: ApiModel.getApiV1EmailInboxIdResponse401,
      403: ApiModel.getApiV1EmailInboxIdResponse403,
    },
    detail: {
      tags: ['Email Inbox'],
      summary: 'Get Email Inbox by ID',
      description:
        'Gets Omnichannel email inbox by ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.3.0       | Not Found Error Added       |\n|3.11.0-rc.0         | Added       |',
      operationId: 'get-api-v1-email-inbox-id',
    },
  })
  .delete('/api/v1/email-inbox/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1EmailInboxIdParams,
    headers: ApiModel.deleteApiV1EmailInboxIdHeaders,
    response: {
      200: ApiModel.deleteApiV1EmailInboxIdResponse200,
      400: ApiModel.deleteApiV1EmailInboxIdResponse400,
      401: ApiModel.deleteApiV1EmailInboxIdResponse401,
      403: ApiModel.deleteApiV1EmailInboxIdResponse403,
    },
    detail: {
      tags: ['Email Inbox'],
      summary: 'Delete Email Inbox by ID',
      description:
        'Delete Omnichannel email inbox using ID.\n\nPermissions required: `manage-email-inbox`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
      operationId: 'delete-api-v1-email-inbox-_id',
    },
  })
  .get('/api/v1/email-inbox.search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EmailInboxSearchQuery,
    headers: ApiModel.getApiV1EmailInboxSearchHeaders,
    response: {
      200: ApiModel.getApiV1EmailInboxSearchResponse200,
      401: ApiModel.getApiV1EmailInboxSearchResponse401,
      403: ApiModel.getApiV1EmailInboxSearchResponse403,
    },
    detail: {
      tags: ['Email Inbox'],
      summary: 'Search Email Inbox',
      description:
        'Searches Omnichannel email inbox by email address.\n\nPermissions required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0-rc.0         | Added       |',
      operationId: 'get-api-v1-email-inbox.search',
    },
  })
  .post('/api/v1/email-inbox.send-test/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1EmailInboxSendTestIdParams,
    headers: ApiModel.postApiV1EmailInboxSendTestIdHeaders,
    response: {
      200: ApiModel.postApiV1EmailInboxSendTestIdResponse200,
      401: ApiModel.postApiV1EmailInboxSendTestIdResponse401,
      403: ApiModel.postApiV1EmailInboxSendTestIdResponse403,
    },
    detail: {
      tags: ['Email Inbox'],
      summary: 'Send Test Email',
      description:
        "Send a test email from an Omnichannel email inbox to check its configuration. The workspace sends the email through the inbox's SMTP server to the verified email address of the authenticated user.\n\nThe authenticated user must have a verified email address.\n\nA successful response means the workspace queued the email. It doesn't confirm that the email was delivered.\n\nPermission required: `manage-email-inbox`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0         | Added       |",
      operationId: 'post-api-v1-email-inbox.send-test-id',
    },
  })
  .get('/api/v1/shield.svg', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ShieldSvgQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Shield SVG',
      description:
        'A simple method, requires no authentication, that returns the shield svg(badge) to add in your website. It must have `API_Enable_Shields` enabled.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.55.0        | Added       |',
      operationId: 'get-api-v1-shield.svg',
    },
  })
  .get('/api/v1/spotlight', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SpotlightQuery,
    headers: ApiModel.getApiV1SpotlightHeaders,
    response: {
      200: ApiModel.getApiV1SpotlightResponse200,
      401: ApiModel.getApiV1SpotlightResponse401,
    },
    detail: {
      tags: [],
      summary: 'Spotlight',
      description:
        "Searches for users or rooms that are visible to the user. It will only return rooms that user didn't join yet.\n\nIf the  <a href=\"https://docs.rocket.chat/docs/accounts\" target=\"_blank\">`Allow Anonymous Read` setting</a> is enabled, anonymous callers can use this endpoint to resolve public channels through the navbar search.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.9.0       | Changed the rate limit to 100 requests every 100 seconds per client IP address. |\n|8.6.0       | Added `usernames`, `type`, and `rid` query parameters, and allowed anonymous read when `Allow Anonymous Read` is enabled. |\n|0.64.0       | Added support to '#' and '@' searches, for channels and users respectively.       |\n|0.61.0      | Added       |",
      operationId: 'get-api-v1-spotlight',
    },
  })
  .get('/api/v1/smtp.check', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1SmtpCheckHeaders,
    response: {
      200: ApiModel.getApiV1SmtpCheckResponse200,
      401: ApiModel.getApiV1SmtpCheckResponse401,
    },
    detail: {
      tags: [],
      summary: 'Check SMTP',
      description:
        'Use this endpoint to verify whether or not SMTP has been configured in the workspace.',
      operationId: 'get-api-v1-smtp.check',
    },
  })
  .post('/api/v1/fingerprint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1FingerprintHeaders,
    body: ApiModel.postApiV1FingerprintBody,
    response: {
      200: ApiModel.postApiV1FingerprintResponse200,
      400: ApiModel.postApiV1FingerprintResponse400,
      401: ApiModel.postApiV1FingerprintResponse401,
      403: ApiModel.postApiV1FingerprintResponse403,
    },
    detail: {
      tags: [],
      summary: 'Update Fingerprint',
      description:
        'Confirms how the workspace deployment should be handled after Rocket.Chat detects a change to its deployment fingerprint.\n\nOn startup, Rocket.Chat generates a deployment fingerprint based on the configured Site_Url and MongoDB connection string. If the generated fingerprint differs from the stored value, Rocket.Chat assumes the workspace may have been duplicated, migrated, or reconfigured.\n\nUse this endpoint to confirm how the deployment should be treated:\n\n- `new-workspace`: Treats the deployment as a new workspace. This clears the existing Rocket.Chat Cloud registration data and related credentials so the workspace can register again as a new instance. Use this option for cloned environments, staging instances created from production backups, or other duplicated deployments.\n\n- `updated-configuration`: Confirms that the deployment is the same workspace and that only its configuration has changed. This preserves the existing Rocket.Chat Cloud registration and is intended for legitimate migrations, infrastructure changes, or Site_Url updates.\n\nAfter processing either option, Rocket.Chat marks the deployment fingerprint as verified and dismisses the fingerprint verification prompt.\n\nPermission required: `manage-cloud`\n  \n### Changelog\n| Version | Description | \n| ------- | ----------- | \n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.6.0 | Added an authorization check. Callers without the `manage-cloud` permission now receive a `403` error instead of a successful response. |',
      operationId: 'post-api-v1-fingerprint',
    },
  })
  .get('/api/v1/licenses.info', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1LicensesInfoHeaders,
    response: {
      200: ApiModel.getApiV1LicensesInfoResponse200,
      401: ApiModel.getApiV1LicensesInfoResponse401,
    },
    detail: {
      tags: ['Licenses'],
      summary: 'Get Licenses',
      description:
        'Retrieves a list of all registered licenses and the details in the workspace.\n\nPermission required: `view-privileged-setting`.\n\nThe `licenses.isEnterprise` and `licenses.get` endpoints have been removed from 7.0. Use this endpoint instead.',
      operationId: 'get-api-v1-licenses.info',
    },
  })
  .post('/api/v1/licenses.add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LicensesAddHeaders,
    body: ApiModel.postApiV1LicensesAddBody,
    response: {
      200: ApiModel.postApiV1LicensesAddResponse200,
      400: ApiModel.postApiV1LicensesAddResponse400,
      401: ApiModel.postApiV1LicensesAddResponse401,
      403: ApiModel.postApiV1LicensesAddResponse403,
    },
    detail: {
      tags: ['Licenses'],
      summary: 'Add License',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nYou may want to <a href="https://docs.rocket.chat/docs/rocketchat-air-gapped-deployment" target="_blank">deploy your workspace in an air-gapped environment</a>. Since the server has no internet to communicate with the cloud, we provide a license for your subscribed plan that you can apply manually to upgrade your workspace.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.10.0         | Added       |\n\nA successful response only means the license provided follows the accepted format. Check your <a href="https://docs.rocket.chat/docs/subscription" target="_blank">workspace subscription</a> to confirm if the license is valid and was applied to your workspace. Alternatively, you can check <b><a href="https://developer.rocket.chat/apidocs/get-licenses-1" target="_blank">Get Licenses</a></b> endpoint.',
      operationId: 'post-api-v1-licenses.add',
    },
  })
  .post('/api/v1/licenses.validate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1LicensesValidateHeaders,
    body: ApiModel.postApiV1LicensesValidateBody,
    response: {
      200: ApiModel.postApiV1LicensesValidateResponse200,
      400: ApiModel.postApiV1LicensesValidateResponse400,
      401: ApiModel.postApiV1LicensesValidateResponse401,
      403: ApiModel.postApiV1LicensesValidateResponse403,
    },
    detail: {
      tags: ['Licenses'],
      summary: 'Validate License',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nValidates a Rocket.Chat license against the current workspace without applying it. Use this endpoint to preview a license before applying it with the <b><a href="https://developer.rocket.chat/apidocs/add-license" target="_blank">Add License</a></b> endpoint. It accepts both V2 and V3 (JWT) license formats.\n\nA valid license returns a success response. An invalid license returns a failure response with the validation behaviors that rejected it listed in the `reasons` array.\n\nPermission required: `edit-privileged-setting`.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0         | Added       |',
      operationId: 'post-api-v1-licenses.validate',
    },
  })
  .get('/api/v1/licenses.maxActiveUsers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getLicensesMaxActiveUsersHeaders,
    response: {
      200: ApiModel.getLicensesMaxActiveUsersResponse200,
      401: ApiModel.getLicensesMaxActiveUsersResponse401,
    },
    detail: {
      tags: ['Licenses'],
      summary: 'Get Maximum Active User',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves a list of the maximum active users.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|4.0.0         | Added       |',
      operationId: 'get-licenses.maxActiveUsers',
    },
  })
  .get('/api/v1/commands.get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CommandsGetQuery,
    headers: ApiModel.getApiV1CommandsGetHeaders,
    response: {
      200: ApiModel.getApiV1CommandsGetResponse200,
      400: ApiModel.getApiV1CommandsGetResponse400,
      401: ApiModel.getApiV1CommandsGetResponse401,
    },
    detail: {
      tags: ['Commands'],
      summary: 'Get Slash Command',
      description:
        'Get details of a specific slash command.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.60.2       | Added       |',
      operationId: 'get-api-v1-commands.get',
    },
  })
  .get('/api/v1/commands.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CommandsListQuery,
    headers: ApiModel.getApiV1CommandsListHeaders,
    response: {
      200: ApiModel.getApiV1CommandsListResponse200,
      401: ApiModel.getApiV1CommandsListResponse401,
    },
    detail: {
      tags: ['Commands'],
      summary: 'List Slash Commands',
      description:
        'Lists all available slash commands.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.60.2      | Added       |',
      operationId: 'get-api-v1-commands.list',
    },
  })
  .get('/api/v1/commands.preview', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CommandsPreviewQuery,
    headers: ApiModel.getApiV1CommandsPreviewHeaders,
    response: {
      200: ApiModel.getApiV1CommandsPreviewResponse200,
      400: ApiModel.getApiV1CommandsPreviewResponse400,
      401: ApiModel.getApiV1CommandsPreviewResponse401,
      403: ApiModel.getApiV1CommandsPreviewResponse403,
    },
    detail: {
      tags: ['Commands'],
      summary: "Get Command's Preview Data",
      description:
        "Fetches the command's preview data or executes the preview item.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |",
      operationId: 'get-api-v1-commands.preview',
    },
  })
  .post('/api/v1/commands.preview', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CommandsPreviewHeaders,
    body: ApiModel.postApiV1CommandsPreviewBody,
    response: {
      200: ApiModel.postApiV1CommandsPreviewResponse200,
      400: ApiModel.postApiV1CommandsPreviewResponse400,
      401: ApiModel.postApiV1CommandsPreviewResponse401,
      403: ApiModel.postApiV1CommandsPreviewResponse403,
    },
    detail: {
      tags: ['Commands'],
      summary: "Execute command's preview item",
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `tmid` and `triggerId` fields       |\n|0.65.0      | Added|',
      operationId: 'post-api-v1-commands.preview',
    },
  })
  .post('/api/v1/commands.run', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CommandsRunHeaders,
    body: ApiModel.postApiV1CommandsRunBody,
    response: {
      200: ApiModel.postApiV1CommandsRunResponse200,
      400: ApiModel.postApiV1CommandsRunResponse400,
      401: ApiModel.postApiV1CommandsRunResponse401,
      403: ApiModel.postApiV1CommandsRunResponse403,
    },
    detail: {
      tags: ['Commands'],
      summary: 'Execute a Slash Command',
      description:
        'Execute a slash command in the specified room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|3.0.0      | Added `triggerId` property       |\n|2.0.0      | Added `tmid` property      |\n|0.60.2      | Added        |',
      operationId: 'post-api-v1-commands.run',
    },
  })
  .post('/api/v1/mailer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1MailerHeaders,
    body: ApiModel.postApiV1MailerBody,
    response: {
      200: ApiModel.postApiV1MailerResponse200,
      400: ApiModel.postApiV1MailerResponse400,
      401: ApiModel.postApiV1MailerResponse401,
    },
    detail: {
      tags: ['Mailer'],
      summary: 'Send Mailer Endpoint',
      description:
        "Send emails to users from your workspace. Make sure that you have configured the <a href='https://docs.rocket.chat/docs/configure-email' target='_blank'>email settings</a> in the workspace.\n\n| Version      | Description |\n| ---------------- | ------------|\n|5.4.0      | Added      |",
      operationId: 'post-api-v1-mailer',
    },
  })
  .post('/api/v1/mailer.unsubscribe', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1MailerUnsubscribeHeaders,
    body: ApiModel.postApiV1MailerUnsubscribeBody,
    response: {
      200: ApiModel.postApiV1MailerUnsubscribeResponse200,
      401: ApiModel.postApiV1MailerUnsubscribeResponse401,
    },
    detail: {
      tags: ['Mailer'],
      summary: 'Mailer Unsubscribe Endpoint',
      description:
        'Send emails to users from your workspace.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.4.0         | Added      |',
      operationId: 'post-api-v1-mailer.unsubscribe',
    },
  })
  .get('/api/v1/calendar-events.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CalendarEventsListQuery,
    headers: ApiModel.getApiV1CalendarEventsListHeaders,
    response: {
      200: ApiModel.getApiV1CalendarEventsListResponse200,
      400: ApiModel.getApiV1CalendarEventsListResponse400,
      401: ApiModel.getApiV1CalendarEventsListResponse401,
    },
    detail: {
      tags: ['Calendar Events'],
      summary: 'Get List of Calendar Events',
      description:
        "Use this endpoint to view the list of your calendar events for a specific date.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration runs in server-to-server mode, it imports your Outlook events with `source` set to `outlook`. The response includes these events only if the workspace license includes the `outlook-calendar` module.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | License-gated Outlook-synced events. Added `source` and `seriesMasterId`. |\n| 6.3.0   | Added |",
      operationId: 'get-api-v1-calendar-events.list',
    },
  })
  .get('/api/v1/calendar-events.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1CalendarEventsInfoQuery,
    headers: ApiModel.getApiV1CalendarEventsInfoHeaders,
    response: {
      200: ApiModel.getApiV1CalendarEventsInfoResponse200,
      400: ApiModel.getApiV1CalendarEventsInfoResponse400,
      401: ApiModel.getApiV1CalendarEventsInfoResponse401,
    },
    detail: {
      tags: ['Calendar Events'],
      summary: 'Get Calendar Event Info',
      description:
        "Use this endpoint to get information about a specific calendar event.\n\nIf the event was imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`) and the workspace license does not include the `outlook-calendar` module, the endpoint returns a `400` error.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `source` and `seriesMasterId`. License-gated Outlook-synced events. |\n| 6.3.0   | Added |",
      operationId: 'get-api-v1-calendar-events.info',
    },
  })
  .post('/api/v1/calendar-events.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CalendarEventsCreateHeaders,
    body: ApiModel.postApiV1CalendarEventsCreateBody,
    response: {
      200: ApiModel.postApiV1CalendarEventsCreateResponse200,
      400: ApiModel.postApiV1CalendarEventsCreateResponse400,
      401: ApiModel.postApiV1CalendarEventsCreateResponse401,
    },
    detail: {
      tags: ['Calendar Events'],
      summary: 'Create Calendar Event',
      description:
        "Create a new calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server. In that mode, requests that include `externalId` fail with `error-calendar-managed-by-server-sync`. Requests without `externalId` still create a Rocket.Chat event.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
      operationId: 'post-api-v1-calendar-events.create',
    },
  })
  .post('/api/v1/calendar-events.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CalendarEventsUpdateHeaders,
    body: ApiModel.postApiV1CalendarEventsUpdateBody,
    response: {
      200: ApiModel.postApiV1CalendarEventsUpdateResponse200,
      400: ApiModel.postApiV1CalendarEventsUpdateResponse400,
      401: ApiModel.postApiV1CalendarEventsUpdateResponse401,
    },
    detail: {
      tags: ['Calendar Events'],
      summary: 'Update Calendar Event',
      description:
        "Update an existing calendar event.\n\nYou can't update events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Change these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
      operationId: 'post-api-v1-calendar-events.update',
    },
  })
  .post('/api/v1/calendar-events.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CalendarEventsDeleteHeaders,
    body: ApiModel.postApiV1CalendarEventsDeleteBody,
    response: {
      200: ApiModel.postApiV1CalendarEventsDeleteResponse200,
      400: ApiModel.postApiV1CalendarEventsDeleteResponse400,
      401: ApiModel.postApiV1CalendarEventsDeleteResponse401,
    },
    detail: {
      tags: ['Calendar Events'],
      summary: 'Delete Calendar Event',
      description:
        "Delete a specific calendar event.\n\nYou can't delete events imported by the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> server-to-server sync (`source` is `outlook`). The request fails with `error-calendar-event-owned-by-outlook-sync`. Delete these events in Outlook instead.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-event-owned-by-outlook-sync`. |\n| 6.3.0   | Added |",
      operationId: 'post-api-v1-calendar-events.delete',
    },
  })
  .post('/api/v1/calendar-events.import', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CalendarEventsImportHeaders,
    body: ApiModel.postApiV1CalendarEventsImportBody,
    response: {
      200: ApiModel.postApiV1CalendarEventsImportResponse200,
      400: ApiModel.postApiV1CalendarEventsImportResponse400,
      401: ApiModel.postApiV1CalendarEventsImportResponse401,
    },
    detail: {
      tags: ['Calendar Events'],
      summary: 'Import Calendar Event',
      description:
        "Use this endpoint to import an exteral calendar event.\n\nWhen the <a href='https://docs.rocket.chat/docs/microsoft-exchange-integration' target='_blank'>Microsoft Exchange</a> integration mode is set to server-to-server, the workspace syncs Outlook events on the server and this endpoint fails with `error-calendar-managed-by-server-sync`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added `error-calendar-managed-by-server-sync`. |\n| 7.6.0   | Added `busy` parameter. |\n| 6.3.0   | Added |",
      operationId: 'post-api-v1-calendar-events.import',
    },
  })
  .post('/api/v1/exchange.testConnection', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ExchangeTestConnectionHeaders,
    response: {
      200: ApiModel.postApiV1ExchangeTestConnectionResponse200,
      400: ApiModel.postApiV1ExchangeTestConnectionResponse400,
      401: ApiModel.postApiV1ExchangeTestConnectionResponse401,
      403: ApiModel.postApiV1ExchangeTestConnectionResponse403,
      500: ApiModel.postApiV1ExchangeTestConnectionResponse500,
    },
    detail: {
      tags: ['Exchange'],
      summary: 'Test Exchange Connection',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nTest whether Rocket.Chat can connect to Microsoft Exchange with the workspace <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server settings.\n\nRequires the `outlook-calendar` license module and the `test-admin-options` permission. Server-to-server sync must be enabled (`Outlook_Calendar_Enabled` on and Integration mode set to server-to-server).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'post-api-v1-exchange.testConnection',
    },
  })
  .post('/api/v1/exchange.syncMyCalendar', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ExchangeSyncMyCalendarHeaders,
    response: {
      200: ApiModel.postApiV1ExchangeSyncMyCalendarResponse200,
      400: ApiModel.postApiV1ExchangeSyncMyCalendarResponse400,
      401: ApiModel.postApiV1ExchangeSyncMyCalendarResponse401,
      403: ApiModel.postApiV1ExchangeSyncMyCalendarResponse403,
      500: ApiModel.postApiV1ExchangeSyncMyCalendarResponse500,
    },
    detail: {
      tags: ['Exchange'],
      summary: 'Sync My Exchange Calendar',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook calendar into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync must be enabled. Rate limited to 5 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'post-api-v1-exchange.syncMyCalendar',
    },
  })
  .post('/api/v1/exchange.syncMyContacts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ExchangeSyncMyContactsHeaders,
    response: {
      200: ApiModel.postApiV1ExchangeSyncMyContactsResponse200,
      400: ApiModel.postApiV1ExchangeSyncMyContactsResponse400,
      401: ApiModel.postApiV1ExchangeSyncMyContactsResponse401,
      403: ApiModel.postApiV1ExchangeSyncMyContactsResponse403,
      500: ApiModel.postApiV1ExchangeSyncMyContactsResponse500,
    },
    detail: {
      tags: ['Exchange'],
      summary: 'Sync My Exchange Contacts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSync the authenticated user\'s Outlook contacts into Rocket.Chat through the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server integration.\n\nRequires the `outlook-calendar` license module. Server-to-server sync and contact sync must both be enabled (`Exchange_Contacts_Sync_Enabled`). Rate limited to 3 requests per minute per user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'post-api-v1-exchange.syncMyContacts',
    },
  })
  .get('/api/v1/contacts.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ContactsListQuery,
    headers: ApiModel.getApiV1ContactsListHeaders,
    response: {
      200: ApiModel.getApiV1ContactsListResponse200,
      400: ApiModel.getApiV1ContactsListResponse400,
      401: ApiModel.getApiV1ContactsListResponse401,
      403: ApiModel.getApiV1ContactsListResponse403,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'List Contacts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nList the authenticated user\'s personal contacts. Returns local contacts created in Rocket.Chat. When the workspace license includes the `outlook-calendar` module, the response also includes contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync and reports their count in `syncedTotal`.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts are omitted and `syncedTotal` is `0`.\n\nSortable fields: `displayName`, `emails.address`, `phones.raw`, `categories`, `companyName`, `officeLocation`, `favorite`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'get-api-v1-contacts.list',
    },
  })
  .get('/api/v1/contacts.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ContactsInfoQuery,
    headers: ApiModel.getApiV1ContactsInfoHeaders,
    response: {
      200: ApiModel.getApiV1ContactsInfoResponse200,
      400: ApiModel.getApiV1ContactsInfoResponse400,
      401: ApiModel.getApiV1ContactsInfoResponse401,
      403: ApiModel.getApiV1ContactsInfoResponse403,
      404: ApiModel.getApiV1ContactsInfoResponse404,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Get Contact Info',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet one of the authenticated user\'s personal contacts by ID. Returns local contacts and, when the workspace license includes the `outlook-calendar` module, contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync.\n\nWithout the `outlook-calendar` module, Outlook-synced contacts return `404`. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included in the response.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'get-api-v1-contacts.info',
    },
  })
  .post('/api/v1/contacts.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ContactsCreateHeaders,
    body: ApiModel.postApiV1ContactsCreateBody,
    response: {
      200: ApiModel.postApiV1ContactsCreateResponse200,
      400: ApiModel.postApiV1ContactsCreateResponse400,
      401: ApiModel.postApiV1ContactsCreateResponse401,
      403: ApiModel.postApiV1ContactsCreateResponse403,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Create Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nCreate a local personal contact for the authenticated user. The contact `source` is always `local`. `displayName` is built from `givenName` and optional `surname`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'post-api-v1-contacts.create',
    },
  })
  .post('/api/v1/contacts.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ContactsUpdateHeaders,
    body: ApiModel.postApiV1ContactsUpdateBody,
    response: {
      200: ApiModel.postApiV1ContactsUpdateResponse200,
      400: ApiModel.postApiV1ContactsUpdateResponse400,
      401: ApiModel.postApiV1ContactsUpdateResponse401,
      403: ApiModel.postApiV1ContactsUpdateResponse403,
      404: ApiModel.postApiV1ContactsUpdateResponse404,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Update Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nUpdate a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be updated and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'post-api-v1-contacts.update',
    },
  })
  .post('/api/v1/contacts.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ContactsDeleteHeaders,
    body: ApiModel.postApiV1ContactsDeleteBody,
    response: {
      200: ApiModel.postApiV1ContactsDeleteResponse200,
      400: ApiModel.postApiV1ContactsDeleteResponse400,
      401: ApiModel.postApiV1ContactsDeleteResponse401,
      403: ApiModel.postApiV1ContactsDeleteResponse403,
      404: ApiModel.postApiV1ContactsDeleteResponse404,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Delete Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nDelete a local personal contact owned by the authenticated user. Contacts imported by the <a href=\'https://docs.rocket.chat/docs/microsoft-exchange-integration\' target=\'_blank\'>Microsoft Exchange</a> server-to-server sync cannot be deleted here and return `404` with `error-contact-not-found`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'post-api-v1-contacts.delete',
    },
  })
  .post('/api/v1/contacts.favorite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ContactsFavoriteHeaders,
    body: ApiModel.postApiV1ContactsFavoriteBody,
    response: {
      200: ApiModel.postApiV1ContactsFavoriteResponse200,
      400: ApiModel.postApiV1ContactsFavoriteResponse400,
      401: ApiModel.postApiV1ContactsFavoriteResponse401,
      403: ApiModel.postApiV1ContactsFavoriteResponse403,
      404: ApiModel.postApiV1ContactsFavoriteResponse404,
    },
    detail: {
      tags: ['Contacts'],
      summary: 'Favorite Contact',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nMark or unmark a personal contact as favorite. Works for local contacts and for Outlook contacts synced with the Microsoft Graph provider. Contacts synced with EWS keep their favorite state in Outlook, so this endpoint returns `404` with `error-contact-not-found` for those contacts.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
      operationId: 'post-api-v1-contacts.favorite',
    },
  })
  .post('/api/apps/public/:app-id/incoming', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAppsPublicAppIdIncomingParams,
    headers: ApiModel.postApiAppsPublicAppIdIncomingHeaders,
    body: ApiModel.postApiAppsPublicAppIdIncomingBody,
    response: {
      200: ApiModel.postApiAppsPublicAppIdIncomingResponse200,
      401: ApiModel.postApiAppsPublicAppIdIncomingResponse401,
    },
    detail: {
      tags: ['Rasa App'],
      summary: 'Close Chat or Perform Handover',
      description:
        'Close a chat session or perform handover. The appropriate endpoint URL including the `appId` for  closing chat or perfoming handover in your workspace is displayed under **App Info > Details > APIs > POST incoming** section of the Rasa app.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0     | Added       |',
      operationId: 'post-api-apps-public-app-id-incoming',
    },
  })
  .post('/api/v1/video-conference/jitsi.update-timeout', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutHeaders,
    body: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutResponse200,
      401: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutResponse401,
    },
    detail: {
      tags: ['Jitsi App'],
      summary: 'Update Jitsi Timeout',
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.74.0        | Added       |',
      operationId: 'post-api-v1-video-conference-jitsi.update-timeout',
    },
  })
  .post('/api/apps/public/:appId/templateMessage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAppsPublicAppIdTemplateMessageParams,
    body: ApiModel.postApiAppsPublicAppIdTemplateMessageBody,
    response: {
      200: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse200,
      400: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse400,
      401: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse401,
      403: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse403,
    },
    detail: {
      tags: ['WhatsApp'],
      summary: 'Send a WhatsApp Template Message',
      description:
        'Use this endpoint to send WhatsApp template messages directly to specified contacts from your workspace.\n\n1. Click the **Marketplace** icon from the main menu. Select **Explore** from the drop-down menu.\n2. Locate your preferred <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>.\n3. Go to *App Info > Details > APIs* and find the `POST templateMessage` section.\n4. Copy the `POST templateMessage` endpoint URL for your WhatsApp app from the provided curl example. This URL includes the required `appId`. Send a template message request using this URL as the endpoint.\n\nBefore sending template messages from Rocket.Chat through any <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>, ensure that you have set up the templates in respective WhatsApp provider account. Refer to the official guide for details on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#set-up-template-messages-on-whatsapp" target="_blank">configuring template messages for each WhatsApp app</a>.',
      operationId: 'post-api-apps-public-app_id-templateMessage',
    },
  })
