import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  describeRoute({
    operationId: 'createInvite',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                created_at: z
                  .string()
                  .meta({ examples: ['2021-01-01T12:00:00.000Z'] })
                  .exactOptional(),
                custom_message: z
                  .string()
                  .nullable()
                  .meta({ examples: ['Hello world!'] })
                  .exactOptional(),
                email: z
                  .string()
                  .meta({ examples: ['not-a-user-yet@example.com'] })
                  .exactOptional(),
                emailed: z
                  .boolean()
                  .meta({ examples: [false] })
                  .exactOptional(),
                expired: z
                  .boolean()
                  .meta({ examples: [false] })
                  .exactOptional(),
                expires_at: z
                  .string()
                  .meta({ examples: ['2021-02-01T12:00:00.000Z'] })
                  .exactOptional(),
                groups: z
                  .array(z.any())
                  .meta({ examples: [[]] })
                  .exactOptional(),
                id: z
                  .int()
                  .meta({ examples: [42] })
                  .exactOptional(),
                link: z
                  .string()
                  .meta({
                    examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
                  })
                  .exactOptional(),
                topics: z
                  .array(z.any())
                  .meta({ examples: [[]] })
                  .exactOptional(),
                updated_at: z
                  .string()
                  .meta({ examples: ['2021-01-01T12:00:00.000Z'] })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Create an invite',
    tags: ['Invites'],
  }),
  validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  validator(
    'json',
    z.object({
      custom_message: z
        .string()
        .meta({ description: 'optional, for email invites' })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description: 'required for email invites only',
          examples: ['not-a-user-yet@example.com'],
        })
        .exactOptional(),
      expires_at: z
        .string()
        .meta({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        })
        .exactOptional(),
      group_id: z
        .int()
        .meta({ description: 'optional, either this or `group_names`' })
        .exactOptional(),
      group_names: z
        .string()
        .meta({ description: 'optional, either this or `group_id`' })
        .exactOptional(),
      max_redemptions_allowed: z
        .int()
        .default(1)
        .meta({ description: 'optional, for link invites', examples: [5] })
        .exactOptional(),
      skip_email: z.boolean().default(false).exactOptional(),
      topic_id: z.int().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
