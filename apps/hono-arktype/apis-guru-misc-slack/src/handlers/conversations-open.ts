import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const conversationsOpenHandler = new Hono().post(
  '/conversations.open',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe(
        "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
      ),
      'return_im?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Boolean, indicates you want the full IM channel definition in the response.'),
      'users?': type('string').describe(
        'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
