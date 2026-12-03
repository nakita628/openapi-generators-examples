import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const groupsUpdateHandler = new Hono().post(
  '/groups.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      name: Type.String({ maxLength: 255, examples: ['Designers'] }),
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
