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
    name: t.String({
      pattern: '[a-zA-Z0-9_\\-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the fleet.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'A map that contains tag keys and tag values that are attached to the fleet.',
      }),
    ),
  }),
} as const

export type CreatefleetModel = {
  [k in keyof typeof CreatefleetModel]: UnwrapSchema<(typeof CreatefleetModel)[k]>
}
