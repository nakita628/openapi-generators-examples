import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    security: [{ slackAuth: ['authorizations:read'] }],
    tags: ['apps.event.authorizations', 'apps'],
  }),
  validator(
    'query',
    type({
      event_context: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
