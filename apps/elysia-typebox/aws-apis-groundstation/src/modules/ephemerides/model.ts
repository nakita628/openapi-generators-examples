import { t, type UnwrapSchema } from 'elysia'
import { EphemerisStatusSchema } from '../../components/schemas'

export const EphemeridesModel = {
  ListEphemeridesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
    ),
  }),
  ListEphemeridesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEphemeridesBody: t.Object({
    endTime: t.Date({
      description:
        'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
    }),
    satelliteId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
      description: 'The AWS Ground Station satellite ID to list ephemeris for.',
    }),
    startTime: t.Date({
      description:
        'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
    }),
    statusList: t.Optional(
      t.Array(EphemerisStatusSchema, {
        minItems: 0,
        maxItems: 500,
        description: 'The list of ephemeris status to return.',
      }),
    ),
  }),
} as const

export type EphemeridesModel = {
  [k in keyof typeof EphemeridesModel]: UnwrapSchema<(typeof EphemeridesModel)[k]>
}
