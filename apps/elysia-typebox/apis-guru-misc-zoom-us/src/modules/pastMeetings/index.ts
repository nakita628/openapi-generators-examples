import { Elysia, t } from 'elysia'
import { PastMeetingsModel } from './model'

export const pastMeetings = new Elysia()
  .get('/past_meetings/:meetingUUID/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastMeetingsModel.listPastMeetingFilesParams,
    response: {
      200: PastMeetingsModel.listPastMeetingFilesResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Deprecated API Endpoints'],
      summary: "List past meeting's files",
      description:
        '**Note: This API has been deprecated and is no longer supported due to GCM encryption updates for security purposes.** To learn about saving the in-meeting chat files via Zoom Client, refer to the [Saving in-meeting chat](https://support.zoom.us/hc/en-us/articles/115004792763-Saving-in-meeting-chat) guide.\n\nList files sent via in-meeting chat during a meeting. The in-meeting files are deleted after 24 hours of the meeting completion time. \n<br><br>\n**Scope:** `meeting:read`, `meeting:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
      operationId: 'listPastMeetingFiles',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_meetings/:meetingUUID/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastMeetingsModel.pastMeetingsParams,
    response: { 200: PastMeetingsModel.pastMeetingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'List ended meeting instances',
      description:
        'Get a list of ended meeting instances<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
      operationId: 'pastMeetings',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_meetings/:meetingUUID/polls', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastMeetingsModel.listPastMeetingPollsParams,
    response: { 200: PastMeetingsModel.listPastMeetingPollsResponse200 },
    detail: {
      tags: ['Meetings'],
      summary: "List past meeting's poll results",
      description:
        '[Polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) allow the meeting host to survey attendees. Use this API to list poll results of a meeting.<br><br>\n\n**Scopes**: `meeting:read:admin`, `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n**Prerequisites**:<br>\n* Host user type must be **Pro**.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.',
      operationId: 'listPastMeetingPolls',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_meetings/:meetingUUID', ({ params }) => { throw new Error('Not implemented') }, {
    params: PastMeetingsModel.pastMeetingDetailsParams,
    response: {
      200: PastMeetingsModel.pastMeetingDetailsResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Meetings'],
      summary: 'Get past meeting details',
      description:
        "Get details on a past meeting. <br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n> **Note**: Please double encode your UUID when using this API if the UUID begins with a '/'or contains '//' in it.",
      operationId: 'pastMeetingDetails',
      security: [{ OAuth: [] }],
    },
  })
  .get('/past_meetings/:meetingUUID/participants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PastMeetingsModel.pastMeetingParticipantsParams,
    query: PastMeetingsModel.pastMeetingParticipantsQuery,
    response: {
      200: PastMeetingsModel.pastMeetingParticipantsResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Meetings'],
      summary: 'Get past meeting participants',
      description:
        "Retrieve information on participants from a past meeting. <br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**<br>\n* Paid account on a Pro or higher plan.\n\n<br> <br>  **Note**: Please double encode your UUID when using this API if the UUID begins with a '/'or contains '//' in it.\n",
      operationId: 'pastMeetingParticipants',
      security: [{ OAuth: [] }],
    },
  })
