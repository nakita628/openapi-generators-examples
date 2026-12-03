import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsCreateHandler = new Hono().post(
  '/admin.conversations.create',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the public or private channel to create.'),
        ),
      ),
      is_private: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('When `true`, creates a private channel instead of a public channel'),
      ),
      name: v.pipe(v.string(), v.description('Name of the public or private channel to create.')),
      org_wide: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
          ),
        ),
      ),
      team_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
