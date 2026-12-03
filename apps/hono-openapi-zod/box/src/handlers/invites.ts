import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, InviteSchema } from '../components'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    describeRoute({
      operationId: 'post_invites',
      summary: 'Create user invite',
      description:
        'Invites an existing external user to join an enterprise.\n\nThe user must already have a Box account and cannot be\npart of another enterprise. Once invited, the user receives\nan email and is prompted to accept the invitation in\nthe Box web application.\n\nIf `is_auto_roll_in_enabled` is set to `true`, the user does not have to\naccept the invitation and is added to the enterprise automatically after\n14 days. Only unmanaged users can be invited this way. An unmanaged user\nis a free user whose email domain matches one of the enterprise\'s\ndomains. Availability depends on the enterprise\'s plan.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
      responses: {
        '200': {
          description: 'Returns a new invite object.',
          content: { 'application/json': { schema: resolver(InviteSchema) } },
        },
        '400': {
          description:
            'Returns `bad_request` when `is_auto_roll_in_enabled` is not a boolean,\nor when it is `true` and the user does not qualify for automatic\nroll-in.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns `not_found` when user was not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
        enterprise: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the enterprise.', examples: ['1232234'] }),
          })
          .meta({ description: 'The enterprise to invite the user to.' }),
        actionable_by: z
          .looseObject({
            login: z
              .string()
              .meta({
                description: 'The login of the invited user.',
                examples: ['john@example.com'],
              })
              .exactOptional(),
          })
          .refine((val) => ['id'].every((key) => key in val))
          .meta({ description: 'The user to invite.' }),
        is_auto_roll_in_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invites/:invite_id',
    describeRoute({
      operationId: 'get_invites_id',
      summary: 'Get user invite status',
      description: 'Returns the status of a user invite.',
      responses: {
        '200': {
          description: 'Returns an invite object.',
          content: { 'application/json': { schema: resolver(InviteSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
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
