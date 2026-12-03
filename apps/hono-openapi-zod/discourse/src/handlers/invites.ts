import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                num_successfully_created_invitations: z
                  .int()
                  .meta({ examples: [42] })
                  .exactOptional(),
                num_failed_invitations: z
                  .int()
                  .meta({ examples: [42] })
                  .exactOptional(),
                failed_invitations: z
                  .array(z.any())
                  .meta({ examples: [[]] })
                  .exactOptional(),
                successful_invitations: z
                  .array(z.any())
                  .meta({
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
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  validator(
    'json',
    z.object({
      email: z
        .string()
        .meta({
          description:
            'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
          examples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
        })
        .exactOptional(),
      skip_email: z.boolean().default(false).exactOptional(),
      custom_message: z
        .string()
        .meta({ description: 'optional, for email invites' })
        .exactOptional(),
      max_redemptions_allowed: z
        .int()
        .default(1)
        .meta({ description: 'optional, for link invites', examples: [5] })
        .exactOptional(),
      topic_id: z.int().exactOptional(),
      group_ids: z
        .string()
        .meta({
          description:
            'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
          examples: ['42,43'],
        })
        .exactOptional(),
      group_names: z
        .string()
        .meta({
          description:
            'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
          examples: ['foo,bar'],
        })
        .exactOptional(),
      expires_at: z
        .string()
        .meta({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
