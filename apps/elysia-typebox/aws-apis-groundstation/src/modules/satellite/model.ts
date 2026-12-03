import { t, type UnwrapSchema } from 'elysia'

export const SatelliteModel = {
  GetSatelliteParams: t.Object({
    satelliteId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  GetSatelliteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSatellitesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
    ),
  }),
  ListSatellitesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SatelliteModel = {
  [k in keyof typeof SatelliteModel]: UnwrapSchema<(typeof SatelliteModel)[k]>
}
