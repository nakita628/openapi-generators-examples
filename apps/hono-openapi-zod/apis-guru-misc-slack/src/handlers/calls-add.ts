import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsAddHandler = new Hono().post(
  '/calls.add',
  describeRoute({
    description: 'Registers a new Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.add',
    },
    operationId: 'calls_add',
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
    tags: ['calls'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      created_by: z
        .string()
        .meta({
          description:
            'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
        })
        .exactOptional(),
      date_start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Call start time in UTC UNIX timestamp format' })
        .exactOptional(),
      desktop_app_join_url: z
        .string()
        .meta({
          description:
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
        })
        .exactOptional(),
      external_display_id: z
        .string()
        .meta({
          description:
            'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
        })
        .exactOptional(),
      external_unique_id: z
        .string()
        .meta({
          description:
            'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
        }),
      join_url: z.string().meta({ description: 'The URL required for a client to join the Call.' }),
      title: z.string().meta({ description: 'The name of the Call.' }).exactOptional(),
      users: z
        .string()
        .meta({
          description:
            'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
