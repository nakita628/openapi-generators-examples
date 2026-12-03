import { t, type UnwrapSchema } from 'elysia'

export const GroundstationModel = {
  ListGroundStationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
    ),
    satelliteId: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 1,
        maxLength: 128,
      }),
    ),
  }),
  ListGroundStationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type GroundstationModel = {
  [k in keyof typeof GroundstationModel]: UnwrapSchema<(typeof GroundstationModel)[k]>
}
