import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsSetTeamsHandler = new Hono().post(
  '/admin.conversations.setTeams',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_id: v.pipe(
        v.string(),
        v.description('The encoded `channel_id` to add or remove to workspaces.'),
      ),
      org_channel: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('True if channel has to be converted to an org channel'),
        ),
      ),
      target_team_ids: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
          ),
        ),
      ),
      team_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
