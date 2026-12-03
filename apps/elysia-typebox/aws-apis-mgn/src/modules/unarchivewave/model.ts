import { t, type UnwrapSchema } from 'elysia'

export const UnarchivewaveModel = {
  UnarchiveWaveHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnarchiveWaveBody: t.Object({
    waveID: t.String({
      pattern: '^wave-[0-9a-zA-Z]{17}$',
      minLength: 22,
      maxLength: 22,
      description: 'Wave ID.',
    }),
  }),
} as const

export type UnarchivewaveModel = {
  [k in keyof typeof UnarchivewaveModel]: UnwrapSchema<(typeof UnarchivewaveModel)[k]>
}
