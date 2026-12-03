import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsergroupsAddChannelsHandler = new Hono().post(
  '/admin.usergroups.addChannels',
  describeRoute({
    description: 'Add one or more default channels to an IDP group.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.usergroups.addChannels',
    },
    operationId: 'admin_usergroups_addChannels',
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
            examples: { response: { value: { error: 'not_an_admin', ok: false } } },
            schema: resolver(
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description:
          'Typical error response if the token provided is not associated with an Org Admin or Owner',
      },
    },
    security: [{ slackAuth: ['admin.usergroups:write'] }],
    tags: ['admin.usergroups', 'admin'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      channel_ids: type('string').describe('Comma separated string of channel IDs.'),
      'team_id?': type('string').describe('The workspace to add default channels in.'),
      usergroup_id: type('string').describe('ID of the IDP group to add default channels for.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
