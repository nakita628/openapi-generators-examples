import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsSetTeamsHandler = new Hono().post(
  '/admin.conversations.setTeams',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel_id: type('string').describe(
        'The encoded `channel_id` to add or remove to workspaces.',
      ),
      'org_channel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('True if channel has to be converted to an org channel'),
      'target_team_ids?': type('string').describe(
        'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
      ),
      'team_id?': type('string').describe(
        'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
