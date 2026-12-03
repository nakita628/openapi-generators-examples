import { t, type UnwrapSchema } from 'elysia'

export const UpdatewaveModel = {
  UpdateWaveHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWaveBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '^[^\\x00]*$',
        minLength: 0,
        maxLength: 600,
        description: 'Wave description.',
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
        minLength: 1,
        maxLength: 256,
        description: 'Wave name.',
      }),
    ),
    waveID: t.String({
      pattern: '^wave-[0-9a-zA-Z]{17}$',
      minLength: 22,
      maxLength: 22,
      description: 'Wave ID.',
    }),
  }),
} as const

export type UpdatewaveModel = {
  [k in keyof typeof UpdatewaveModel]: UnwrapSchema<(typeof UpdatewaveModel)[k]>
}
