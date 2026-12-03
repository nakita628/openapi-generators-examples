import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const dndTeamInfoHandler = new Hono().get(
  '/dnd.teamInfo',
  describeRoute({
    description: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/dnd.teamInfo',
    },
    operationId: 'dnd_teamInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  users: {
                    U023BECGF: {
                      dnd_enabled: true,
                      next_dnd_end_ts: 1450423800,
                      next_dnd_start_ts: 1450387800,
                    },
                    W058CJVAA: { dnd_enabled: false, next_dnd_end_ts: 1, next_dnd_start_ts: 1 },
                  },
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
    security: [{ slackAuth: ['dnd:read'] }],
    tags: ['dnd'],
  }),
  validator(
    'query',
    z.object({ token: z.string().exactOptional(), users: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
