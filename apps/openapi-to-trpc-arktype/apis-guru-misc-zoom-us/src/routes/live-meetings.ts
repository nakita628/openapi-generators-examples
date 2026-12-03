import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const liveMeetingsRouter = t.router({
  patchLiveMeetingsMeetingIdEvents: t.procedure
    .input(
      type({
        meetingId: 'string',
        'method?': type('string').describe(
          'The method that you would like to control. The value of this field can be one of the following:\n* `recording.start`: Provide this value if you would like to start the recording.<br><br>\n* `recording.stop`: Provide this value if you would like to stop the recording.<br><br>\n* `recording.pause`: Provide this value if you would like to pause the recording.<br><br>\n* `recording.resume`: Provide this value if you would like to resume the recording that was previously paused.\n\n\n\n',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
