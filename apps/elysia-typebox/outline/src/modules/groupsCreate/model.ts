import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema, PolicySchema } from '../../components/schemas'

export const GroupsCreateModel = {
  groupsCreateBody: t.Object({
    name: t.String({ maxLength: 255, example: 'Designers' }),
    description: t.Optional(
      t.Union([
        t.String({ maxLength: 2000, description: 'A short description of the group.' }),
        t.Null(),
      ]),
    ),
    icon: t.Optional(
      t.Union([t.String({ description: 'An icon or emoji to use as the group icon.' }), t.Null()]),
    ),
    color: t.Optional(
      t.Union([
        t.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          description: 'The color of the group icon in hex format.',
        }),
        t.Null(),
      ]),
    ),
  }),
  groupsCreateResponse200: t.Object({
    data: t.Optional(GroupSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  groupsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsCreateModel = {
  [k in keyof typeof GroupsCreateModel]: UnwrapSchema<(typeof GroupsCreateModel)[k]>
}
