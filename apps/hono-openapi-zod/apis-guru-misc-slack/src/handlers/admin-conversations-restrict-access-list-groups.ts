import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  describeRoute({
    description: 'List all IDP Groups linked to a channel',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.restrictAccess.listGroups',
    },
    operationId: 'admin_conversations_restrictAccess_listGroups',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { group_ids: ['YOUR_GROUP_ID'], ok: true } } },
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
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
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
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations.restrictAccess', 'admin'],
  }),
  validator(
    'query',
    z.object({ token: z.string(), channel_id: z.string(), team_id: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
