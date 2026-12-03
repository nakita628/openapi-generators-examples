import { Elysia } from 'elysia'
import {
  AccessModeSchema,
  SessionActivityEntrySchema,
  SessionActivityResponseSchema,
  ShareMessageSchema,
  ShareRecipientSchema,
  WebhookActivityAttributesV1Schema,
  WebhookActivityAttributesV2Schema,
  WebhookActivityEntrySchema,
  WebhookActivityResponseSchema,
} from '../../components/schemas'
import { ActivityModel } from './model'

export const activity = new Elysia()
  .model({
    AccessMode: AccessModeSchema,
    SessionActivityEntry: SessionActivityEntrySchema,
    SessionActivityResponse: SessionActivityResponseSchema,
    ShareMessage: ShareMessageSchema,
    ShareRecipient: ShareRecipientSchema,
    WebhookActivityAttributesV1: WebhookActivityAttributesV1Schema,
    WebhookActivityAttributesV2: WebhookActivityAttributesV2Schema,
    WebhookActivityEntry: WebhookActivityEntrySchema,
    WebhookActivityResponse: WebhookActivityResponseSchema,
  })
  .get('/activity/session', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActivityModel.getSessionLogsQuery,
    headers: ActivityModel.getSessionLogsHeaders,
    response: { 200: 'SessionActivityResponse' },
    detail: {
      tags: ['Activity'],
      summary: 'Get activity logs',
      description:
        "Returns the detailed activity logs for your account. Optional query paramaters will filter the returned results based on a number of options including usernames, activity types, or date ranges. \n\n**NOTE:** Total Results will always return as 0 to avoid quering data you're not using and stay as performant as possible. \n  \n**Operation Types**\nSession activity is logged with an operation type that is different from what is visible through the [activity log interface in the web file manager](/docs/account/10-activity-logs/00-activity-logs). Consult the table below to compare the two:\n\n| File Manager Value | API Value | Notes |\n|-----|----|---|\n| Connect | PASS | |\n| Disconnect | EXIT | |\n| Upload | STOR | |\n| Download | RETR | |\n| Delete | DELE | |\n| Create Folder | MKD | |\n| Rename | RNTO | |\n| Move | MOVE | |\n| Copy | COPY | |\n| Compress | COMPR | |\n| Extract | EXTRACT | |\n| Shared Folders | SHARE | |\n| Send Files | SEND | |\n| Receive Files | RECV | |\n| _N/A_ | EDIT\\_SEND | Update send. Not shown in file manager |\n| Update Share | EDIT\\_SHARE| | \n| Update Receive | EDIT\\_RECV | |\n| Delete Send | DELE\\_SEND | |\n| Delete Receive | DELE\\_RECV | |\n| Delete Share | DELE\\_SHARE | |\n| Create Notification | NOTIFY | |\n| Update Notification | EDIT\\_NTFY| |\n| Delete Notification | DELE\\_NTFY | |\n| Create User | USER | |\n| Update User | EDIT\\_USER | |\n| Delete User | DELE\\_USER | |\n| _N/A_ | DFA | Create direct link. Not shown in file manager |\n| _N/A_ | EDIT\\_DFA | Update direct link options. Not shown in file manager |\n| _N/A_ | DELE\\_DFA | Deactivate direct link. Not shown in file manager|\n",
      operationId: 'getSessionLogs',
    },
  })
  .get('/activity/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActivityModel.getWebhookLogsQuery,
    headers: ActivityModel.getWebhookLogsHeaders,
    response: { 200: 'WebhookActivityResponse' },
    detail: {
      tags: ['Activity'],
      summary: 'Get webhook logs',
      description:
        "Returns the webhook logs for your account. Use the available query parameters to filter the listing of activity that is returned.\n\n**NOTE:** Total Results will always return as 0 to avoid querying data you're not using and stay as performant as possible. \n\n**Event Types**\n\nWebhooks are triggered by enabled event types for your account, which are configured on the [developer settings page](/docs/account/09-settings/06-developer-settings). Not all event types may be allowed for your account type. These are the valid options for event types:\n\n- resources.upload\n- resources.download\n- resources.delete\n- resources.createFolder\n- resources.rename\n- resources.move\n- resources.copy\n- resources.compress\n- resources.extract\n- shares.formSubmit\n",
      operationId: 'getWebhookLogs',
    },
  })
