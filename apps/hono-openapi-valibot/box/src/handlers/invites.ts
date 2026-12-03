import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        enterprise: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the enterprise.'),
              v.metadata({ examples: ['1232234'] }),
            ),
          }),
          v.description('The enterprise to invite the user to.'),
        ),
        actionable_by: v.pipe(
          v.pipe(
            v.looseObject({
              login: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The login of the invited user.'),
                  v.metadata({ examples: ['john@example.com'] }),
                ),
              ),
            }),
            v.check((input) => ['id'].every((key) => key in input)),
          ),
          v.description('The user to invite.'),
        ),
        is_auto_roll_in_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
          ),
          v.metadata({ examples: [true] }),
        ),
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
    validator('param', v.object({ invite_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
