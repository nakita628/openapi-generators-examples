import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const forwardMessageRouter = t.router({
  postForwardMessage: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
        'disable_notification?': type('boolean').describe(
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        ),
        from_chat_id: type('number.integer | string').describe(
          'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
        ),
        message_id: type('number.integer').describe(
          'Message identifier in the chat specified in *from\\_chat\\_id*',
        ),
      }),
    )
    .output(type({ ok: 'boolean', result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
