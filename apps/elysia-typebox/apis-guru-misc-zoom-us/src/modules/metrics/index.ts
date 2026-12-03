import { Elysia, t } from 'elysia'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .get('/metrics/client/feedback', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardClientFeedbackQuery,
    response: { 200: MetricsModel.dashboardClientFeedbackResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'List Zoom meetings client feedback',
      description:
        'Retrieve survey results from [Zoom meetings client feedback](https://support.zoom.us/hc/en-us/articles/115005855266-End-of-Meeting-Feedback-Survey#h_e30d552b-6d8e-4e0a-a588-9ca8180c4dbf). <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Prerequisites:**\n* Business or higher account\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) enabled.\n\n**Scope:** `account:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'dashboardClientFeedback',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/client/feedback/:feedbackId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardClientFeedbackDetailParams,
    query: MetricsModel.dashboardClientFeedbackDetailQuery,
    response: { 200: MetricsModel.dashboardClientFeedbackDetailResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get zoom meetings client feedback',
      description:
        'Retrieve detailed information on a [Zoom meetings client feedback](https://support.zoom.us/hc/en-us/articles/115005855266-End-of-Meeting-Feedback-Survey#h_e30d552b-6d8e-4e0a-a588-9ca8180c4dbf). <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Prerequisites:**\n* Business or higher account\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) enabled.\n\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`\n\n`',
      operationId: 'dashboardClientFeedbackDetail',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/client/satisfaction', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.listMeetingSatisfactionQuery,
    response: { 200: MetricsModel.listMeetingSatisfactionResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'List client meeting satisfaction',
      description:
        "If the [End of Meeting Feedback Survey](https://support.zoom.us/hc/en-us/articles/115005855266) option is enabled, attendees will be prompted with a survey window where they can tap either the **Thumbs Up** or **Thumbs Down** button that indicates their Zoom meeting experience. With this API, you can get information on the attendees' meeting satisfaction. Specify a monthly date range for the query using the from and to query parameters. The month should fall within the last six months.\n\nTo get information on the survey results with negative experiences (indicated by **Thumbs Down**), use the [Get Zoom Meetings Client Feedback API](https://marketplace.zoom.us/docs/api-reference/zoom-api/dashboards/dashboardclientfeedbackdetail).<br>\n**Scopes:** `dashboard:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`",
      operationId: 'listMeetingSatisfaction',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/crc', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardCRCQuery,
    response: { 200: MetricsModel.dashboardCRCResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get CRC port usage',
      description:
        'A Cloud Room Connector allows H.323/SIP endpoints to connect to a Zoom meeting. \n\nUse this API to get the hour by hour CRC Port usage for a specified period of time. <aside class=\'notice\'>We will provide the report for a maximum of one month. For example, if "from" is set to "2017-08-05" and "to" is set to "2017-10-10", we will adjust "from" to "2017-09-10".</aside><br><br>\n**Prerequisites:**<br>\n* Business, Education or API Plan.\n* Room Connector must be enabled on the account.<br><br>\n**Scopes:** `dashboard_crc:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` ',
      operationId: 'dashboardCRC',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/im', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardIMQuery,
    response: { 200: MetricsModel.dashboardIMResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get IM metrics',
      description:
        'Get [metrics](https://support.zoom.us/hc/en-us/articles/204654719-Dashboard#h_cc7e9749-1c70-4afb-a9a2-9680654821e4) on how users are utilizing the Zoom Chat Client.<br><br> <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n**Scope:** `dashboard_im:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n**Prerequisites:**<br>\n* Business or a higher plan.\n\n',
      operationId: 'dashboardIM',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/issues/zoomrooms', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardIssueZoomRoomQuery,
    response: { 200: MetricsModel.dashboardIssueZoomRoomResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get top 25 Zoom Rooms with issues',
      description:
        'Get information on top 25 Zoom Rooms with issues in a month. The month specified with the "from" and "to" range should fall within the last six months.<br>\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business or a higher plan.\n* Zoom Room must be enabled in the account.',
      operationId: 'dashboardIssueZoomRoom',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/issues/zoomrooms/:zoomroomId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardIssueDetailZoomRoomParams,
    query: MetricsModel.dashboardIssueDetailZoomRoomQuery,
    response: { 200: MetricsModel.dashboardIssueDetailZoomRoomResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get issues of Zoom Rooms',
      description:
        'Get information about the issues that occured on the Top 25 **Zoom Rooms with issues** in an acount. <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Scope:** `dashboard_home:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.\n* Zoom Room must be enabled in the account.',
      operationId: 'dashboardIssueDetailZoomRoom',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/meetings', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardMeetingsQuery,
    response: { 200: MetricsModel.dashboardMeetingsResponse200, 300: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'List meetings',
      description:
        'List total live or past meetings that occurred during a specified period of time. This overview will show if features such as audio, video, screen sharing, and recording were being used in the meeting. You can also see the license types of each user on your account.<br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.<br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br><br>\n**Prerequisites:** <br>\n* Business or a higher plan.<br><br>',
      operationId: 'dashboardMeetings',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/meetings/:meetingId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardMeetingDetailParams,
    query: MetricsModel.dashboardMeetingDetailQuery,
    response: { 200: MetricsModel.dashboardMeetingDetailResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get meeting details',
      description:
        'Get details on live or past meetings. This overview will show if features such as audio, video, screen sharing, and recording were being used in the meeting. You can also see the license types of each user on your account.<br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.  <br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
      operationId: 'dashboardMeetingDetail',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/meetings/:meetingId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardMeetingParticipantsParams,
    query: MetricsModel.dashboardMeetingParticipantsQuery,
    response: {
      200: MetricsModel.dashboardMeetingParticipantsResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'List meeting participants',
      description:
        'Get a list of participants from live or past meetings.<br><br>\nIf you do not provide the `type` query parameter, the default value will be set to `live` and thus, you will only see metrics for participants in a live meeting, if any meeting is currently being conducted. To view metrics on past meeting participants, provide the appropriate value for `type`. <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.\n\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** Business or a higher plan.',
      operationId: 'dashboardMeetingParticipants',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/meetings/:meetingId/participants/qos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardMeetingParticipantsQOSParams,
    query: MetricsModel.dashboardMeetingParticipantsQOSQuery,
    response: {
      200: MetricsModel.dashboardMeetingParticipantsQOSResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'List meeting participants QoS',
      description:
        'Get a list of meeting participants from live or past meetings along with the quality of service they recieve during the meeting such as connection quality for sending/receiving video, audio, and shared content.<br>If you do not provide the `type` query parameter, the default value will be set to `live` and thus, you will only see metrics for participants in a live meeting, if any meeting is currently being conducted. To view metrics on past meeting participants, provide the appropriate value for `type`.<br> <br> You can specify a monthly date range for the dashboard data using the `from` and `to` query parameters. The month should fall within the last six months.<br><br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
      operationId: 'dashboardMeetingParticipantsQOS',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/meetings/:meetingId/participants/satisfaction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.participantFeedbackParams,
    query: MetricsModel.participantFeedbackQuery,
    response: { 200: MetricsModel.participantFeedbackResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get post meeting feedback',
      description:
        'When a meeting ends, each attendee will be prompted to share their meeting experience by clicking either thumbs up or thumbs down. Use this API to retrieve the feedback submitted for a specific meeting. Note that this API only works for meetings scheduled after December 20, 2020.\n\n**Prerequisites:**\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) setting must be enabled by the participant prior to the meeting.\n* The user making the API request must be enrolled in a Business or a higher plan.\n\n<br> **Scope:** `dashboard_meetings:read:admiin`\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>',
      operationId: 'participantFeedback',
    },
  })
  .get('/metrics/meetings/:meetingId/participants/sharing', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardMeetingParticipantShareParams,
    query: MetricsModel.dashboardMeetingParticipantShareQuery,
    response: {
      200: MetricsModel.dashboardMeetingParticipantShareResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get sharing/recording details',
      description:
        'Retrieve the sharing and recording details of participants from live or past meetings.<br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:** <br>\n* Business or a higher plan.',
      operationId: 'dashboardMeetingParticipantShare',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/meetings/:meetingId/participants/:participantId/qos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardMeetingParticipantQOSParams,
    query: MetricsModel.dashboardMeetingParticipantQOSQuery,
    response: {
      200: MetricsModel.dashboardMeetingParticipantQOSResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get meeting participant QoS',
      description:
        'Retrieve the quality of service for participants from live or past meetings. This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields. <br><br>\n**Scopes:** `dashboard_meetings:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'dashboardMeetingParticipantQOS',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/webinars', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardWebinarsQuery,
    response: { 200: MetricsModel.dashboardWebinarsResponse200, 300: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'List webinars',
      description:
        'List all the live or past webinars from a specified period of time. <br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n\n',
      operationId: 'dashboardWebinars',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/webinars/:webinarId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardWebinarDetailParams,
    query: MetricsModel.dashboardWebinarDetailQuery,
    response: { 200: MetricsModel.dashboardWebinarDetailResponse200, 300: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get webinar details',
      description:
        'Retrieve details from live or past webinars.<br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarDetail',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/webinars/:webinarId/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardWebinarParticipantsParams,
    query: MetricsModel.dashboardWebinarParticipantsQuery,
    response: {
      200: MetricsModel.dashboardWebinarParticipantsResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get webinar participants',
      description:
        'Retrieve details on participants from live or past webinars.<br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarParticipants',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/webinars/:webinarId/participants/qos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardWebinarParticipantsQOSParams,
    query: MetricsModel.dashboardWebinarParticipantsQOSQuery,
    response: {
      200: MetricsModel.dashboardWebinarParticipantsQOSResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'List webinar participant QoS',
      description:
        'Retrieve a list of participants from live or past webinars and the quality of service they received.<br>This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields.<br>\n**Scopes:** `dashboard_webinars:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarParticipantsQOS',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/webinars/:webinarId/participants/satisfaction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.participantWebinarFeedbackParams,
    query: MetricsModel.participantWebinarFeedbackQuery,
    response: {
      200: MetricsModel.participantWebinarFeedbackResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get post webinar feedback',
      description:
        'When a Webinar ends, each attendee will be prompted to share their Webinar experience by clicking either thumbs up or thumbs down. Use this API to retrieve the feedback submitted for a specific webinar. Note that this API only works for meetings scheduled after December 20, 2020.\n\n**Prerequisites:**\n* [Feedback to Zoom](https://support.zoom.us/hc/en-us/articles/115005838023) setting must be enabled by the participant prior to the meeting.\n* The user making the API request must be enrolled in a Business or a higher plan.\n\n\n<br> **Scope:** `dashboard_webinars:read:admin`\n\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>',
      operationId: 'participantWebinarFeedback',
    },
  })
  .get('/metrics/webinars/:webinarId/participants/sharing', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardWebinarParticipantShareParams,
    query: MetricsModel.dashboardWebinarParticipantShareQuery,
    response: {
      200: MetricsModel.dashboardWebinarParticipantShareResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get sharing/recording details',
      description:
        'Retrieve the sharing and recording details of participants from live or past webinars. <br><br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` <br>\n**Prerequisites:**<br>\n* Business, Education or API Plan with Webinar add-on.\n\n',
      operationId: 'dashboardWebinarParticipantShare',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/webinars/:webinarId/participants/:participantId/qos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardWebinarParticipantQOSParams,
    query: MetricsModel.dashboardWebinarParticipantQOSQuery,
    response: {
      200: MetricsModel.dashboardWebinarParticipantQOSResponse200,
      300: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get webinar participant QoS',
      description:
        'Retrieve details on the quality of service that participants from live or past webinars recieved.<br>This data indicates the connection quality for sending/receiving video, audio, and shared content. If nothing is being sent or received at that time, no information will be shown in the fields.<br>\n**Scopes:** `dashboard_webinars:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy` <br>\n**Prerequisites:** <br>\n* Business, Education or API Plan with Zoom Rooms set up.\n',
      operationId: 'dashboardWebinarParticipantQOS',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/zoomrooms', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardZoomRoomsQuery,
    response: { 200: MetricsModel.dashboardZoomRoomsResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'List Zoom Rooms',
      description:
        'List information on all Zoom Rooms in an account.<br><br>\n**Scopes:** `dashboard_zr:read:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Resource-intensive`<br>\n **Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n\n\n',
      operationId: 'dashboardZoomRooms',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/zoomrooms/issues', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.dashboardZoomRoomIssueQuery,
    response: { 200: MetricsModel.dashboardZoomRoomIssueResponse200 },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get top 25 issues of Zoom Rooms',
      description:
        'Get top 25 issues of Zoom Rooms.<br>\n**Scopes:** `dashboard_zr:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n **Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n\n',
      operationId: 'dashboardZoomRoomIssue',
      security: [{ OAuth: [] }],
    },
  })
  .get('/metrics/zoomrooms/:zoomroomId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.dashboardZoomRoomParams,
    query: MetricsModel.dashboardZoomRoomQuery,
    response: { 200: MetricsModel.dashboardZoomRoomResponse200, 300: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: 'Get Zoom Rooms details',
      description:
        'The Zoom Rooms dashboard metrics lets you know the type of configuration a Zoom room has and details on the meetings held in that room. \n\nUse this API to retrieve information on a specific room.<br><br>\n**Scopes:** `dashboard_zr:read:admin`<br> <br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`**Prerequisites:**<br>\n* Business, Education or API Plan with Zoom Rooms set up.\n',
      operationId: 'dashboardZoomRoom',
      security: [{ OAuth: [] }],
    },
  })
