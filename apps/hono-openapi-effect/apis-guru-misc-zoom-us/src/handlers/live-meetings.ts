import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const liveMeetingsHandler = new Hono().patch(
  '/live_meetings/:meetingId/events',
  describeRoute({
    description:
      'Use this API to control the [in-meeting](https://support.zoom.us/hc/en-us/articles/360021921032-In-Meeting-Controls) **recording features** such as starting a recording, stopping a recording, pausing a recording, and resuming a recording. This API only works for Cloud Recordings and not for local recordings.\n\n\n**Prerequisite:**\n* The meeting must be a live meeting.\n* Cloud Recording must be enabled.\n* The user using this API must either be the host or alternative host of the meeting.\n\n**Scopes:** `meeting:write`, `meeting:write:admin`, `meeting:master`',
    operationId: 'inMeetingRecordingControl',
    responses: {
      '202': {
        content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
        description: '**HTTP Status:** `202` **Accepted**\nRequest processed successfully.',
      },
      '400': {
        description:
          '**HTTP Status:** `400` **Bad Request** <br><br>\n**Error Code:** `300`<br>\n* Meeting id does not exist.<br>\n* Invalid meeting id.<br>\n* Meeting does not exist.<br>\n* No permission.\n',
      },
      '404': {
        description:
          '**HTTP Status Code:** `404`<br>\n**Error Code:** `3001` <br> Meeting {meetingId} is not found or has expired.',
      },
    },
    summary: 'Use in-Meeting recording controls',
    tags: ['Meetings'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        method: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The method that you would like to control. The value of this field can be one of the following:\n* `recording.start`: Provide this value if you would like to start the recording.<br><br>\n* `recording.stop`: Provide this value if you would like to stop the recording.<br><br>\n* `recording.pause`: Provide this value if you would like to pause the recording.<br><br>\n* `recording.resume`: Provide this value if you would like to resume the recording that was previously paused.\n\n\n\n',
          }),
        ),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        method: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The method that you would like to control. The value of this field can be one of the following:\n* `recording.start`: Provide this value if you would like to start the recording.<br><br>\n* `recording.stop`: Provide this value if you would like to stop the recording.<br><br>\n* `recording.pause`: Provide this value if you would like to pause the recording.<br><br>\n* `recording.resume`: Provide this value if you would like to resume the recording that was previously paused.\n\n\n\n',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
