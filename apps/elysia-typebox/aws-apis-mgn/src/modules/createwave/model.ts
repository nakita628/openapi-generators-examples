import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const CreatewaveModel = {
  CreateWaveHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWaveBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '^[^\\x00]*$',
        minLength: 0,
        maxLength: 600,
        description: 'Wave description.',
      }),
    ),
    name: t.String({
      pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
      minLength: 1,
      maxLength: 256,
      description: 'Wave name.',
    }),
    tags: t.Optional(t.Record(t.String(), TagValueSchema, { description: 'Wave tags.' })),
  }),
} as const

export type CreatewaveModel = {
  [k in keyof typeof CreatewaveModel]: UnwrapSchema<(typeof CreatewaveModel)[k]>
}
