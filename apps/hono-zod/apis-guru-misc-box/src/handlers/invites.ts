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
