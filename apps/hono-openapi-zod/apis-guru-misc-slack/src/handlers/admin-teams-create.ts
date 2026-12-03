import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  describeRoute({
    description: 'Create an Enterprise team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.teams.create',
    },
    operationId: 'admin_teams_create',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, team: 'T12345' } } },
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
    security: [{ slackAuth: ['admin.teams:write'] }],
    tags: ['admin.teams', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      team_description: z
        .string()
        .meta({ description: 'Description for the team.' })
        .exactOptional(),
      team_discoverability: z
        .string()
        .meta({
          description:
            "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
        })
        .exactOptional(),
      team_domain: z
        .string()
        .meta({ description: 'Team domain (for example, slacksoftballteam).' }),
      team_name: z.string().meta({ description: 'Team name (for example, Slack Softball Team).' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
