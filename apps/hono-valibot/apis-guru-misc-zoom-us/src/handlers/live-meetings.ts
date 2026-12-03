import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const liveMeetingsHandler = new Hono().patch(
  '/live_meetings/:meetingId/events',
  sValidator('param', v.object({ meetingId: v.string() })),
  sValidator(
    'json',
    v.partial(
      v.object({
        method: v.pipe(
          v.string(),
          v.description(
            'The method that you would like to control. The value of this field can be one of the following:\n* `recording.start`: Provide this value if you would like to start the recording.<br><br>\n* `recording.stop`: Provide this value if you would like to stop the recording.<br><br>\n* `recording.pause`: Provide this value if you would like to pause the recording.<br><br>\n* `recording.resume`: Provide this value if you would like to resume the recording that was previously paused.\n\n\n\n',
          ),
        ),
      }),
    ),
  ),
  sValidator(
    'form',
    v.partial(
      v.object({
        method: v.pipe(
          v.string(),
          v.description(
            'The method that you would like to control. The value of this field can be one of the following:\n* `recording.start`: Provide this value if you would like to start the recording.<br><br>\n* `recording.stop`: Provide this value if you would like to stop the recording.<br><br>\n* `recording.pause`: Provide this value if you would like to pause the recording.<br><br>\n* `recording.resume`: Provide this value if you would like to resume the recording that was previously paused.\n\n\n\n',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
