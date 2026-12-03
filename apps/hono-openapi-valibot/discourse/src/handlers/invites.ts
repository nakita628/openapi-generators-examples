import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
  describeRoute({
    summary: 'Create multiple invites',
    tags: ['Invites'],
    operationId: 'createMultipleInvites',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  num_successfully_created_invitations: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [42] }),
                  ),
                  num_failed_invitations: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [42] }),
                  ),
                  failed_invitations: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
                  successful_invitations: v.pipe(
                    v.array(v.any()),
                    v.metadata({
                      examples: [
                        [
                          {
                            id: 42,
                            link: 'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
                            email: 'not-a-user-yet-1@example.com',
                            emailed: true,
                            custom_message: 'Hello world!',
                            topics: [],
                            groups: [],
                            created_at: '2021-01-01T12:00:00.000Z',
                            updated_at: '2021-01-01T12:00:00.000Z',
                            expires_at: '2021-02-01T12:00:00.000Z',
                            expired: false,
                          },
                          {
                            id: 42,
                            link: 'http://example.com/invites/c6658bcf141589045fd767efe201ca60',
                            email: 'not-a-user-yet-2@example.com',
                            emailed: true,
                            custom_message: 'Hello world!',
                            topics: [],
                            groups: [],
                            created_at: '2021-01-01T12:00:00.000Z',
                            updated_at: '2021-01-01T12:00:00.000Z',
                            expires_at: '2021-02-01T12:00:00.000Z',
                            expired: false,
                          },
                        ],
                      ],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  validator(
    'json',
    v.object({
      email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
          ),
          v.metadata({
            examples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
          }),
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
