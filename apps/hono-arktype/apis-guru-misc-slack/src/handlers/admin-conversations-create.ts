import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsCreateHandler = new Hono().post(
  '/admin.conversations.create',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'description?': type('string').describe(
        'Description of the public or private channel to create.',
      ),
      is_private: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true`, creates a private channel instead of a public channel'),
      name: type('string').describe('Name of the public or private channel to create.'),
      'org_wide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
        ),
      'team_id?': type('string').describe(
        'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
