import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const appsEventAuthorizationsListHandler = new Hono().get(
  '/apps.event.authorizations.list',
  describeRoute({
    description:
      'Get a list of authorizations for the given event context. Each authorization represents an app installation that the event is visible to.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.event.authorizations.list',
    },
    operationId: 'apps_event_authorizations_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  authorizations: {
                    enterprise_id: 'string',
                    is_bot: 'string',
                    team_id: 'string',
                    user_id: 'string',
                  },
                  ok: true,
                },
              },
            },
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
    security: [{ slackAuth: ['authorizations:read'] }],
    tags: ['apps.event.authorizations', 'apps'],
  }),
  validator(
    'query',
    z.object({
      event_context: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  validator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
