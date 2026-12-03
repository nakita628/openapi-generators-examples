import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsUpdateHandler = new Hono().post(
  '/groups.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(255)
        .meta({ examples: ['Designers'] }),
      icon: z
        .string()
        .nullable()
        .meta({ description: 'An icon or emoji to use as the group icon.' })
        .exactOptional(),
      color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/)
        .nullable()
        .meta({ description: 'The color of the group icon in hex format.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
