import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const CreateapplicationModel = {
  CreateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateApplicationBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '^[^\\x00]*$',
        minLength: 0,
        maxLength: 600,
        description: 'Application description.',
      }),
    ),
    name: t.String({
      pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
      minLength: 1,
      maxLength: 256,
      description: 'Application name.',
    }),
    tags: t.Optional(t.Record(t.String(), TagValueSchema, { description: 'Application tags.' })),
  }),
} as const

export type CreateapplicationModel = {
  [k in keyof typeof CreateapplicationModel]: UnwrapSchema<(typeof CreateapplicationModel)[k]>
}
