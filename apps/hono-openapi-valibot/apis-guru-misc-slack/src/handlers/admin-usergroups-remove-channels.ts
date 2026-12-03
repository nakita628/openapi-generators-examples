import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsergroupsRemoveChannelsHandler = new Hono().post(
  '/admin.usergroups.removeChannels',
  describeRoute({
    description: 'Remove one or more default channels from an org-level IDP group (user group).',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.usergroups.removeChannels',
    },
    operationId: 'admin_usergroups_removeChannels',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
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
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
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
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      channel_ids: v.pipe(v.string(), v.description('Comma-separated string of channel IDs')),
      usergroup_id: v.pipe(v.string(), v.description('ID of the IDP Group')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
