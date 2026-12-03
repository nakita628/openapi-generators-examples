import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  sValidator(
    'json',
    z.object({
      name: z
        .string()
        .max(255)
        .meta({ examples: ['Designers'] }),
      description: z
        .string()
        .max(2000)
        .nullable()
        .meta({ description: 'A short description of the group.' })
        .exactOptional(),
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
