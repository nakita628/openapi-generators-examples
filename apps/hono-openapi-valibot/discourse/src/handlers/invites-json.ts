import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  describeRoute({
    summary: 'Create an invite',
    tags: ['Invites'],
    operationId: 'createInvite',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
                invite_key: v.string(),
                link: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
                  }),
                ),
                description: v.nullable(v.string()),
                email: v.pipe(v.string(), v.metadata({ examples: ['not-a-user-yet@example.com'] })),
                domain: v.nullable(v.string()),
                emailed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                can_delete_invite: v.boolean(),
                custom_message: v.pipe(
                  v.nullable(v.string()),
                  v.metadata({ examples: ['Hello world!'] }),
                ),
                created_at: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] }),
                ),
                updated_at: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] }),
                ),
                expires_at: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2021-02-01T12:00:00.000Z'] }),
                ),
                expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                grants_admin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                grants_moderator: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                topics: v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
                groups: v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  validator(
    'json',
    v.strictObject({
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('required for email invites only'),
          v.metadata({ examples: ['not-a-user-yet@example.com'] }),
        ),
      ),
      skip_email: v.optional(v.boolean(), false),
      custom_message: v.optional(v.pipe(v.string(), v.description('optional, for email invites'))),
      max_redemptions_allowed: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 1),
        v.description('optional, for link invites'),
        v.metadata({ examples: [5] }),
      ),
      topic_id: v.optional(v.pipe(v.number(), v.integer())),
      group_ids: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
          ),
          v.metadata({ examples: ['42,43'] }),
        ),
      ),
      group_names: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
          ),
          v.metadata({ examples: ['foo,bar'] }),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.string(),
          v.description('optional, if not supplied, the invite_expiry_days site\nsetting is used'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
