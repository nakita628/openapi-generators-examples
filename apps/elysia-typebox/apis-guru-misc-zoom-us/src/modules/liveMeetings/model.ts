import { t, type UnwrapSchema } from 'elysia'

export const LiveMeetingsModel = {
  inMeetingRecordingControlParams: t.Object({ meetingId: t.String() }),
  inMeetingRecordingControlBody: t.Object({
    method: t.Optional(
      t.String({
        description:
          'The method that you would like to control. The value of this field can be one of the following:\n* `recording.start`: Provide this value if you would like to start the recording.<br><br>\n* `recording.stop`: Provide this value if you would like to stop the recording.<br><br>\n* `recording.pause`: Provide this value if you would like to pause the recording.<br><br>\n* `recording.resume`: Provide this value if you would like to resume the recording that was previously paused.\n\n\n\n',
      }),
    ),
  }),
  inMeetingRecordingControlResponse202: t.Unknown(),
} as const

export type LiveMeetingsModel = {
  [k in keyof typeof LiveMeetingsModel]: UnwrapSchema<(typeof LiveMeetingsModel)[k]>
}
