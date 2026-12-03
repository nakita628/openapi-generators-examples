import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchPutMessageResponseSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  postInputsMessages: t.procedure
    .input(
      type({
        messages: type(type(MessageSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of messages to send. Each message has the following format: <code>\'{ "messageId": "string", "inputName": "string", "payload": "string"}\'</code> ',
          ),
      }),
    )
    .output(BatchPutMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
