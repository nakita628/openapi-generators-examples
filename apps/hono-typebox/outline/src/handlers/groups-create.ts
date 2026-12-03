import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  tbValidator(
    'json',
    Type.Object({
      name: Type.String({ maxLength: 255, examples: ['Designers'] }),
      description: Type.Optional(
        Type.Union([
          Type.String({ maxLength: 2000, description: 'A short description of the group.' }),
          Type.Null(),
        ]),
      ),
      icon: Type.Optional(
        Type.Union([
          Type.String({ description: 'An icon or emoji to use as the group icon.' }),
          Type.Null(),
        ]),
      ),
      color: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^#[0-9A-Fa-f]{6}$',
            description: 'The color of the group icon in hex format.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
