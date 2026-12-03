import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ invite_id: v.string() })),
    sValidator(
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
