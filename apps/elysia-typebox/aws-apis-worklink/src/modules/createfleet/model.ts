import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const CreatefleetModel = {
  CreateFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFleetBody: t.Object({
    FleetName: t.String({
      pattern: '^[a-z0-9](?:[a-z0-9\\-]{0,46}[a-z0-9])?$',
      minLength: 1,
      maxLength: 48,
      description: 'A unique name for the fleet.',
    }),
    DisplayName: t.Optional(
      t.String({ maxLength: 100, description: 'The fleet name to display.' }),
    ),
    OptimizeForEndUserLocation: t.Optional(
      t.Boolean({
        description:
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: ' The tags to add to the resource. A tag is a key-value pair.',
      }),
    ),
  }),
} as const

export type CreatefleetModel = {
  [k in keyof typeof CreatefleetModel]: UnwrapSchema<(typeof CreatefleetModel)[k]>
}
