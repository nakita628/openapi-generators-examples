import { Elysia, t } from 'elysia'
import { LiveMeetingsModel } from './model'

export const liveMeetings = new Elysia().patch(
  '/live_meetings/:meetingId/events',
  ({ params, body }) => { throw new Error('Not implemented') },
  {
    params: LiveMeetingsModel.inMeetingRecordingControlParams,
    body: LiveMeetingsModel.inMeetingRecordingControlBody,
    response: {
      202: LiveMeetingsModel.inMeetingRecordingControlResponse202,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Meetings'],
      summary: 'Use in-Meeting recording controls',
      description:
        'Use this API to control the [in-meeting](https://support.zoom.us/hc/en-us/articles/360021921032-In-Meeting-Controls) **recording features** such as starting a recording, stopping a recording, pausing a recording, and resuming a recording. This API only works for Cloud Recordings and not for local recordings.\n\n\n**Prerequisite:**\n* The meeting must be a live meeting.\n* Cloud Recording must be enabled.\n* The user using this API must either be the host or alternative host of the meeting.\n\n**Scopes:** `meeting:write`, `meeting:write:admin`, `meeting:master`',
      operationId: 'inMeetingRecordingControl',
    },
  },
)
