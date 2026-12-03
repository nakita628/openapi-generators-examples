import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  sValidator(
    'json',
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['Designers'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description('A short description of the group.'),
        ),
      ),
      icon: v.optional(
        v.pipe(v.nullable(v.string()), v.description('An icon or emoji to use as the group icon.')),
      ),
      color: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
          v.description('The color of the group icon in hex format.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
