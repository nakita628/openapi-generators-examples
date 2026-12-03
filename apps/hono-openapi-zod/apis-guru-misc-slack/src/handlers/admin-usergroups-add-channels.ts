import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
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
              z
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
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
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      channel_ids: z.string().meta({ description: 'Comma separated string of channel IDs.' }),
      team_id: z
        .string()
        .meta({ description: 'The workspace to add default channels in.' })
        .exactOptional(),
      usergroup_id: z
        .string()
        .meta({ description: 'ID of the IDP group to add default channels for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
