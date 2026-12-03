import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ParentMessagesSend: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'message?': MessageSchema.describe('Required. Message to send.'),
        'validateOnly?': type('boolean').describe(
          'Flag for testing the request without actually delivering the message.',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
