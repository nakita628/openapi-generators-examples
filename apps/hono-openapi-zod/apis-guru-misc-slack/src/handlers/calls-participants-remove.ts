import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsParticipantsRemoveHandler = new Hono().post(
  '/calls.participants.remove',
  describeRoute({
    description: 'Registers participants removed from a Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.participants.remove',
    },
    operationId: 'calls_participants_remove',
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
    security: [{ slackAuth: ['calls:write'] }],
    tags: ['calls.participants', 'calls'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      id: z
        .string()
        .meta({ description: '`id` returned by the [`calls.add`](/methods/calls.add) method.' }),
      users: z
        .string()
        .meta({
          description:
            'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
