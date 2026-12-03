import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, InviteSchema } from '../components'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    describeRoute({
      description:
        'Invites an existing external user to join an enterprise.\n\nThe existing user can not be part of another enterprise and\nmust already have a Box account. Once invited, the user will receive an\nemail and are prompted to accept the invitation within the\nBox web application.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
      operationId: 'post_invites',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InviteSchema) } },
          description: 'Returns a new invite object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create user invite',
      tags: ['Invites'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        actionable_by: z
          .looseObject({
            login: z
              .string()
              .meta({
                description: 'The login of the invited user',
                examples: ['john@example.com'],
              })
              .exactOptional(),
          })
          .refine((val) => ['id'].every((key) => key in val))
          .meta({ description: 'The user to invite' }),
        enterprise: z
          .object({
            id: z.string().meta({ description: 'The ID of the enterprise', examples: ['1232234'] }),
          })
          .meta({ description: 'The enterprise to invite the user to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invites/:invite_id',
    describeRoute({
      description: 'Returns the status of a user invite.',
      operationId: 'get_invites_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InviteSchema) } },
          description: 'Returns an invite object',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get user invite status',
      tags: ['Invites'],
    }),
    validator('param', z.object({ invite_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
