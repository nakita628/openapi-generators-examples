import { t, type UnwrapSchema } from 'elysia'
import { LogTypeSchema } from '../../components/schemas'

export const ConfigurelogsModel = {
  ConfigureLogsForChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ConfigureLogsForChannelBody: t.Object({
    ChannelName: t.String({ description: 'The name of the channel.' }),
    LogTypes: t.Array(LogTypeSchema, { description: 'The types of logs to collect.' }),
  }),
  ConfigureLogsForPlaybackConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ConfigureLogsForPlaybackConfigurationBody: t.Object({
    PercentEnabled: t.Integer({
      maximum: 9007199254740991,
      description:
        '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
    }),
    PlaybackConfigurationName: t.String({ description: 'The name of the playback configuration.' }),
  }),
} as const

export type ConfigurelogsModel = {
  [k in keyof typeof ConfigurelogsModel]: UnwrapSchema<(typeof ConfigurelogsModel)[k]>
}
