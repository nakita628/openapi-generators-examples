import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsRestrictAccessAddGroupHandler = new Hono().post(
  '/admin.conversations.restrictAccess.addGroup',
  describeRoute({
    description: 'Add an allowlist of IDP groups for accessing a channel',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.restrictAccess.addGroup',
    },
    operationId: 'admin_conversations_restrictAccess_addGroup',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:write'] }],
    tags: ['admin.conversations.restrictAccess', 'admin'],
  }),
  validator(
    'form',
    type({
      channel_id: type('string').describe('The channel to link this group to.'),
      group_id: type('string').describe(
        'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
      ),
      'team_id?': type('string').describe(
        'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      ),
      token: type('string').describe(
        'Authentication token. Requires scope: `admin.conversations:write`',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
