import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const topicsRouter = t.router({
  postTopicsTopic: t.procedure
    .input(
      type({
        topic: 'string',
        'qos?': 'number.integer >= 0 & number.integer <= 1',
        'retain?': 'boolean',
        'contentType?': 'string',
        'responseTopic?': 'string',
        'messageExpiry?': 'number.integer',
        'payload?': type('string').describe(
          '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
