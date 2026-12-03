import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ invite_id: z.string() })),
    sValidator(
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
