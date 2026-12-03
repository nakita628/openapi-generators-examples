import { Elysia, t } from 'elysia'
import { ReportModel } from './model'

export const report = new Elysia()
  .get('/report/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.reportSignInSignOutActivitiesQuery,
    response: { 200: ReportModel.reportSignInSignOutActivitiesResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Get sign In / sign out activity report',
      description:
        'Retrieve a list of sign in / sign out activity logs [report](https://support.zoom.us/hc/en-us/articles/201363213-Getting-Started-with-Reports) of users under a Zoom account.<br>\n**Prerequisites**<br>\n* Pro or higher plan.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'reportSignInSignOutActivities',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/cloud_recording', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.reportCloudRecordingQuery,
    response: { 200: ReportModel.reportCloudRecordingResponse200, 300: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Get cloud recording usage report',
      description:
        'Retrieve cloud recording usage report for a specified period. You can only get cloud recording reports that is one day ealier than the current date and for the most recent period of 6 months. The date gap between from and to dates should be smaller or equal to 30 days. <br>\n**Prerequisites**<br>\n* Pro or higher plan.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'reportCloudRecording',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/daily', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.reportDailyQuery,
    response: { 200: ReportModel.reportDailyResponse200, 400: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Get daily usage report',
      description:
        'Retrieve daily report to access the account-wide usage of Zoom services for each day in a given month. It lists the number of new users, meetings, participants, and meeting minutes.<br>\n**Prerequisites**<br>\n* Pro or higher plan.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'reportDaily',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/meetings/:meetingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportMeetingDetailsParams,
    response: {
      200: ReportModel.reportMeetingDetailsResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get meeting detail reports',
      description:
        'Get a detailed report for a past meeting. <br>\n**Scopes:** `report:read:admin`<br>\n\\\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan.<br>\n ',
      operationId: 'reportMeetingDetails',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/meetings/:meetingId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportMeetingParticipantsParams,
    query: ReportModel.reportMeetingParticipantsQuery,
    response: {
      200: ReportModel.reportMeetingParticipantsResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get meeting participant reports',
      description:
        'Get participant report for a past meeting.<br><br>\n**Scopes:** `report:read:admin`<br>\n\\\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan.<br>\n ',
      operationId: 'reportMeetingParticipants',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/meetings/:meetingId/polls', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportMeetingPollsParams,
    response: { 200: ReportModel.reportMeetingPollsResponse200, 404: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Get meeting poll reports',
      description:
        'Retrieve a report of [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) results for a past meeting. <br><br>\n**Scopes:** `report:read:admin`<br>\n\\\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan.<br>\n ',
      operationId: 'reportMeetingPolls',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/operationlogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.reportOperationLogsQuery,
    response: { 200: ReportModel.reportOperationLogsResponse200, 300: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Get operation logs report',
      description:
        'The [Operations Logs](https://support.zoom.us/hc/en-us/articles/360032748331-Operation-Logs) report allows you to audit admin and user activity, such as adding a new user, changing account settings, and deleting recordings.<br>\nUse this API to retrieve operation logs report for a specified period of time.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportOperationLogs',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/telephone', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.reportTelephoneQuery,
    response: { 200: ReportModel.reportTelephoneResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Get telephone reports',
      description:
        'The [telephone report](https://support.zoom.us/hc/en-us/articles/206514816-Telephone-reports) allows you to view who dialed into meetings via phone (Audio Conferencing or SIP Connected Audio) and which number they dialed into and other details. Use this API to get telephone report for a specified period of time.\n\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportTelephone',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportModel.reportUsersQuery,
    response: { 200: ReportModel.reportUsersResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Get active/inactive host reports',
      description:
        'A user is considered to be an active host during the month specified in the "from" and "to" range, if the user has hosted at least one meeting during this period. If the user didn\'t host any meetings during this period, the user is considered to be inactive.<br>The Active Hosts report displays a list of meetings, participants, and meeting minutes for a specific time range, up to one month. The month should fall within the last six months.<br>The Inactive Hosts report pulls a list of users who were not active during a specific period of time. \nUse this API to retrieve an active or inactive host report for a specified period of time. The time range for the report is limited to a month and the month should fall under the past six months. <br>You can specify the type of report and date range using the query parameters.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportUsers',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/users/:userId/meetings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportMeetingsParams,
    query: ReportModel.reportMeetingsQuery,
    response: { 200: ReportModel.reportMeetingsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Get meeting reports',
      description:
        'Retrieve [report](https://support.zoom.us/hc/en-us/articles/216378603-Meeting-Reporting) on a past meeting for a specified period of time. The time range for the report is limited to a month and the month should fall under the past six months.\n\nMeetings will only be returned in the response if the meeting has two or more unique participants.  <br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportMeetings',
    },
  })
  .get('/report/webinars/:webinarId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportWebinarDetailsParams,
    response: {
      200: ReportModel.reportWebinarDetailsResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get webinar detail reports',
      description:
        'Retrieve a [report](https://support.zoom.us/hc/en-us/articles/201393719-Webinar-Reporting) containing past webinar details.  <br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan with Webinar add-on.',
      operationId: 'reportWebinarDetails',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/webinars/:webinarId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportWebinarParticipantsParams,
    query: ReportModel.reportWebinarParticipantsQuery,
    response: {
      200: ReportModel.reportWebinarParticipantsResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Reports'],
      summary: 'Get webinar participant reports',
      description:
        'Get detailed report on each attendee of a webinar.<br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with Webinar add-on enabled.',
      operationId: 'reportWebinarParticipants',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/webinars/:webinarId/polls', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportWebinarPollsParams,
    response: { 200: ReportModel.reportWebinarPollsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Get webinar poll reports',
      description:
        'Retrieve a report on past [webinar polls](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars).<br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with Webinar add-on enabled.',
      operationId: 'reportWebinarPolls',
      security: [{ OAuth: [] }],
    },
  })
  .get('/report/webinars/:webinarId/qa', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportModel.reportWebinarQAParams,
    response: { 200: ReportModel.reportWebinarQAResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Get webinar Q&A report',
      description:
        'The Question & Answer (Q&A) feature for webinars allows attendees to ask questions during the webinar and for the panelists, co-hosts and host to answer their questions.\n\nUse this API to retrieve a report on question and answers from past webinars. <br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with Webinar add-on enabled.',
      operationId: 'reportWebinarQA',
      security: [{ OAuth: [] }],
    },
  })
