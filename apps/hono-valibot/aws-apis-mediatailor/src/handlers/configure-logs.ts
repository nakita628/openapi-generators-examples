import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LogTypeSchema } from '../components'

export const configureLogsHandler = new Hono()
  .put(
    '/configureLogs/channel',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ChannelName: v.pipe(v.string(), v.description('The name of the channel.')),
        LogTypes: v.pipe(v.array(LogTypeSchema), v.description('The types of logs to collect.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/configureLogs/playbackConfiguration',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        PercentEnabled: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
          ),
        ),
        PlaybackConfigurationName: v.pipe(
          v.string(),
          v.description('The name of the playback configuration.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
