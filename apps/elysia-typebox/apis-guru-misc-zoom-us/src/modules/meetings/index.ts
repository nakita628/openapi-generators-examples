import { Elysia, t } from 'elysia'
import { MeetingsModel } from './model'

export const meetings = new Elysia()
  .get('/meetings/:meetingId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingParams,
    query: MeetingsModel.meetingQuery,
    response: { 200: MeetingsModel.meetingResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Get a meeting',
      description:
        'Retrieve the details of a meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
      operationId: 'meeting',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/meetings/:meetingId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingDeleteParams,
    query: MeetingsModel.meetingDeleteQuery,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Delete a meeting',
      description:
        'Delete a meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
      operationId: 'meetingDelete',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/meetings/:meetingId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingUpdateParams,
    query: MeetingsModel.meetingUpdateQuery,
    body: MeetingsModel.meetingUpdateBody,
    response: { 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Update a meeting',
      description:
        'Update the details of a meeting.<br>This API has a rate limit of 100 requests per day. Therefore, a meeting can only be updated for a maximum of 100 times within a 24 hour window.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .post('/meetings/:meetingId/batch_polls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.createBatchPollsParams,
    body: MeetingsModel.createBatchPollsBody,
    response: { 201: MeetingsModel.createBatchPollsResponse201, 400: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Perform batch poll creation',
      description:
        "Polls allow the meeting host to survey attendees. Use this API to create batch [polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) for a meeting.<br><br>\n\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Polling feature must be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
      operationId: 'createBatchPolls',
    },
  })
  .get('/meetings/:meetingId/invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingInvitationParams,
    response: { 200: MeetingsModel.meetingInvitationResponse200 },
    detail: {
      tags: ['Meetings'],
      summary: 'Get meeting invitation',
      description:
        'Retrieve the meeting invite note that was sent for a specific meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingInvitation',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/livestream', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.getLiveStreamDetailsParams,
    response: { 200: MeetingsModel.getLiveStreamDetailsResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Get live stream details',
      description:
        "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to get a meeting's live stream configuration details such as Stream URL, Stream Key and Page URL.<br><br>\n**Prerequisites:**<br>\n* Meeting host must be a licensed user with a Pro or higher plan.<br>\n* Live streaming details must have been [configured](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service#h_01589a6f-a40a-4e18-a448-cb746e52ebc5) for the meeting.<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n\n",
      operationId: 'getLiveStreamDetails',
    },
  })
  .patch('/meetings/:meetingId/livestream', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingLiveStreamUpdateParams,
    body: MeetingsModel.meetingLiveStreamUpdateBody,
    response: { 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Update a live stream',
      description:
        "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to update a meeting's live stream information.<br><br>\n**Prerequisites:**<br>\n* Meeting host must have a Pro license.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n",
      operationId: 'meetingLiveStreamUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/meetings/:meetingId/livestream/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingLiveStreamStatusUpdateParams,
    body: MeetingsModel.meetingLiveStreamStatusUpdateBody,
    response: { 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Update Live Stream Status',
      description:
        "Zoom allows users to [live stream a meeting](https://support.zoom.us/hc/en-us/articles/115001777826-Live-Streaming-Meetings-or-Webinars-Using-a-Custom-Service) to a custom platform. Use this API to update the status of a meeting's live stream.<br><br>\n**Prerequisites:**<br>\n* Meeting host must have a Pro license.<br>\n**Scopes:** `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n",
      operationId: 'meetingLiveStreamStatusUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/polls', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingPollsParams,
    response: { 200: MeetingsModel.meetingPollsResponse200, 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'List meeting polls',
      description:
        'Polls allow the meeting host to survey attendees. Use this API to list [polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) of a meeting.<br><br>\n\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.',
      operationId: 'meetingPolls',
      security: [{ OAuth: [] }],
    },
  })
  .post('/meetings/:meetingId/polls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingPollCreateParams,
    body: MeetingsModel.meetingPollCreateBody,
    response: { 201: MeetingsModel.meetingPollCreateResponse201, 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Create a meeting poll',
      description:
        "Polls allow the meeting host to survey attendees. Use this API to create a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) for a meeting.<br><br>\n\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* Host user type must be **Pro** or higher plan.\n* Polling feature must be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
      operationId: 'meetingPollCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/polls/:pollId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingPollGetParams,
    response: { 200: MeetingsModel.meetingPollGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Get a meeting poll',
      description:
        'Polls allow the meeting host to survey attendees. Use this API to get information about a specific meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings).<br><br>\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n\n',
      operationId: 'meetingPollGet',
      security: [{ OAuth: [] }],
    },
  })
  .put('/meetings/:meetingId/polls/:pollId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingPollUpdateParams,
    body: MeetingsModel.meetingPollUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Update a meeting poll',
      description:
        'Polls allow the meeting host to survey attendees. Use this API to update information of a specific meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings)<br><br>\n**Scopes**: `meeting:write:admin` `meeting:write`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` \n\n',
      operationId: 'meetingPollUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/meetings/:meetingId/polls/:pollId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingPollDeleteParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Delete a meeting poll',
      description:
        "Polls allow the meeting host to survey attendees. Use this API to delete a meeting [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings).<br>\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>\n**Prerequisites**:<br>\n* Host user type must be **Pro**.\n* Polling feature should be enabled in the host's account.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.",
      operationId: 'meetingPollDelete',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/recordings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingGetParams,
    query: MeetingsModel.recordingGetQuery,
    response: { 200: MeetingsModel.recordingGetResponse200, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Get meeting recordings',
      description:
        'Get all the [recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording#h_7420acb5-1897-4061-87b4-5b76e99c03b4) from a meeting or Webinar instance.<br><br> The recording files can be downloaded via the `download_url` property listed in the response.\n\n> To access a password protected cloud recording, add an "access_token" parameter to the download URL and provide OAuth access token or [JWT](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app) as the value of the "access_token".\n<br>\n\n**Scopes:** `recording:read:admin` `recording:read`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'recordingGet',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/meetings/:meetingId/recordings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingDeleteParams,
    query: MeetingsModel.recordingDeleteQuery,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Delete meeting recordings',
      description:
        "Delete all recording files of a meeting.<br><br>\n\n**Scopes:** `recording:write:admin` `recording:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:\n* Cloud Recording should be enabled on the user's account.<br>\n",
      operationId: 'recordingDelete',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/recordings/registrants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRecordingRegistrantsParams,
    query: MeetingsModel.meetingRecordingRegistrantsQuery,
    response: { 200: MeetingsModel.meetingRecordingRegistrantsResponse200, 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'List recording registrants',
      description:
        'Cloud Recordings of past Zoom Meetings can be made [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings). Users should be [registered](https://marketplace.zoom.us/docs/api-reference/zoom-api/cloud-recording/meetingrecordingregistrantcreate) to view these recordings.\n\nUse this API to list registrants of **On-demand Cloud Recordings** of a past meeting.<br>\n**Scopes:** `recording:read:admin`, `recording:read`.<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n',
      operationId: 'meetingRecordingRegistrants',
      security: [{ OAuth: [] }],
    },
  })
  .post('/meetings/:meetingId/recordings/registrants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRecordingRegistrantCreateParams,
    body: MeetingsModel.meetingRecordingRegistrantCreateBody,
    response: { 201: MeetingsModel.meetingRecordingRegistrantCreateResponse201, 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Create a recording registrant',
      description:
        'Cloud Recordings of past Zoom Meetings can be made [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings). Users should be [registered](https://marketplace.zoom.us/docs/api-reference/zoom-api/cloud-recording/meetingrecordingregistrantcreate) to view these recordings.\n\nUse this API to register a user to gain access to **On-demand Cloud Recordings** of a past meeting.<br>\n**Scopes:** `recording:write:admin`, `recording:write`.<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingRecordingRegistrantCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/recordings/registrants/questions', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingRegistrantsQuestionsGetParams,
    response: { 200: MeetingsModel.recordingRegistrantsQuestionsGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Get registration questions',
      description:
        'For [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) meeting recordings, you can include fields with questions that will be shown to registrants when they register to view the recording.\n\nUse this API to retrieve a list of questions that are displayed for users to complete when registering to view the recording of a specific meeting.<br>\n**Scopes:** `recording:read:admin`, `recording:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n',
      operationId: 'recordingRegistrantsQuestionsGet',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/meetings/:meetingId/recordings/registrants/questions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingRegistrantQuestionUpdateParams,
    body: MeetingsModel.recordingRegistrantQuestionUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Update registration questions',
      description:
        'For [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) meeting recordings, you can include fields with questions that will be shown to registrants when they register to view the recording.\n\nUse this API to update registration questions that are to be answered by users while registering to view a recording.<br>\n**Scopes:** `recording:write:admin`, `recording:write`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n',
      operationId: 'recordingRegistrantQuestionUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .put('/meetings/:meetingId/recordings/registrants/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRecordingRegistrantStatusParams,
    body: MeetingsModel.meetingRecordingRegistrantStatusBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: "Update registrant's status",
      description:
        "A registrant can either be approved or denied from viewing the [on-demand](https://support.zoom.us/hc/en-us/articles/360000488283-On-demand-Recordings) recording. \nUse this API to update a registrant's status.\n\n**Scopes:** `recording:write:admin`, `recording:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n",
      operationId: 'meetingRecordingRegistrantStatus',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/recordings/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingSettingUpdateParams,
    response: { 200: MeetingsModel.recordingSettingUpdateResponse200, 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Get meeting recording settings',
      description:
        "Retrieve settings applied to a meeting's [Cloud Recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording).<br><br>\n**Scopes**: `recording:read:admin` `recording:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>",
      operationId: 'recordingSettingUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/meetings/:meetingId/recordings/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingSettingsUpdateParams,
    body: MeetingsModel.recordingSettingsUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Update meeting recording settings',
      description:
        "Update settings applied to a meeting's [Cloud Recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording)<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>",
      operationId: 'recordingSettingsUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .put('/meetings/:meetingId/recordings/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingStatusUpdateParams,
    body: MeetingsModel.recordingStatusUpdateBody,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Recover meeting recordings',
      description:
        'Zoom allows users to recover recordings from trash for up to 30 days from the deletion date. Use this API to recover all deleted [Cloud Recordings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording) of a specific meeting.<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites**:<br>\n* A Pro user with Cloud Recording enabled.',
      operationId: 'recordingStatusUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/meetings/:meetingId/recordings/:recordingId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingDeleteOneParams,
    query: MeetingsModel.recordingDeleteOneQuery,
    response: { 200: t.Void(), 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Delete a meeting recording file',
      description:
        'Delete a sprecific recording file from a meeting.<br><br>\n**Scopes**: `recording:write:admin` `recording:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'recordingDeleteOne',
      security: [{ OAuth: [] }],
    },
  })
  .put('/meetings/:meetingId/recordings/:recordingId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.recordingStatusUpdateOneParams,
    body: MeetingsModel.recordingStatusUpdateOneBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Cloud Recording'],
      summary: 'Recover a single recording',
      description:
        'Zoom allows users to recover recordings from trash for up to 30 days from the deletion date. Use this API to recover a single recording file from the meeting.<br>\n**Scopes:** `recording:write:admin` `recording:write`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n',
      operationId: 'recordingStatusUpdateOne',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/registrants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRegistrantsParams,
    query: MeetingsModel.meetingRegistrantsQuery,
    response: {
      200: MeetingsModel.meetingRegistrantsResponse200,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Meetings'],
      summary: 'List meeting registrants',
      description:
        'A host or a user with admin permission can require [registration for a Zoom meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings). Use this API to list users that have registered for a meeting.<br><br>\n**Scopes**: `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'meetingRegistrants',
      security: [{ OAuth: [] }],
    },
  })
  .post('/meetings/:meetingId/registrants', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRegistrantCreateParams,
    query: MeetingsModel.meetingRegistrantCreateQuery,
    body: MeetingsModel.meetingRegistrantCreateBody,
    response: {
      201: MeetingsModel.meetingRegistrantCreateResponse201,
      300: t.Void(),
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Meetings'],
      summary: 'Add meeting registrant',
      description:
        'Register a participant for a meeting.<br><br> Note that there is a maximum limit of 4999 registrants per meeting and users will see an error if the capacity has reached.\n\n**Prerequisite:**<br>\n* Host user type must be "Licensed".\n\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'meetingRegistrantCreate',
      security: [{ OAuth: [] }],
    },
  })
  .get('/meetings/:meetingId/registrants/questions', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRegistrantsQuestionsGetParams,
    response: { 200: MeetingsModel.meetingRegistrantsQuestionsGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'List registration questions ',
      description:
        'List registration questions that will be displayed to users while [registering for a meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings).<br>\n\n**Scopes:** `meeting:read`, `meeting:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
      operationId: 'meetingRegistrantsQuestionsGet',
      security: [{ OAuth: [] }],
    },
  })
  .patch('/meetings/:meetingId/registrants/questions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRegistrantQuestionUpdateParams,
    body: MeetingsModel.meetingRegistrantQuestionUpdateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Update registration questions',
      description:
        'Update registration questions that will be displayed to users while [registering for a meeting](https://support.zoom.us/hc/en-us/articles/211579443-Registration-for-Meetings).<br><br>\n**Scopes:** `meeting:write`, `meeting:write:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n \n\n',
      operationId: 'meetingRegistrantQuestionUpdate',
      security: [{ OAuth: [] }],
    },
  })
  .put('/meetings/:meetingId/registrants/status', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingRegistrantStatusParams,
    query: MeetingsModel.meetingRegistrantStatusQuery,
    body: MeetingsModel.meetingRegistrantStatusBody,
    response: { 204: t.Void(), 300: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: "Update registrant's status",
      description:
        "Update a meeting registrant's status by either approving, cancelling or denying a registrant from joining the meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'meetingRegistrantStatus',
      security: [{ OAuth: [] }],
    },
  })
  .delete('/meetings/:meetingId/registrants/:registrantId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingregistrantdeleteParams,
    query: MeetingsModel.meetingregistrantdeleteQuery,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Delete a meeting registrant',
      description:
        'Delete a meeting registrant.<br><br>\n**Scopes**: `meeting:write:admin` `meeting:write`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'meetingregistrantdelete',
    },
  })
  .put('/meetings/:meetingId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeetingsModel.meetingStatusParams,
    body: MeetingsModel.meetingStatusBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Meetings'],
      summary: 'Update meeting status',
      description:
        'Update the status of a meeting.<br><br>\n**Scopes:** `meeting:write:admin` `meeting:write`\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'meetingStatus',
      security: [{ OAuth: [] }],
    },
  })
