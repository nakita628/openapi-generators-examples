import { t, type UnwrapSchema } from 'elysia'
import { OEMEphemerisSchema, StringSchema, TLEEphemerisSchema } from '../../components/schemas'

export const EphemerisModel = {
  CreateEphemerisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateEphemerisBody: t.Object({
    enabled: t.Optional(
      t.Boolean({
        description:
          '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
      }),
    ),
    ephemeris: t.Optional(
      t.Object(
        { oem: t.Optional(OEMEphemerisSchema), tle: t.Optional(TLEEphemerisSchema) },
        { description: 'Ephemeris data.' },
      ),
    ),
    expirationTime: t.Optional(
      t.Date({
        description:
          'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
      }),
    ),
    kmsKeyArn: t.Optional(
      t.String({
        description: 'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
      }),
    ),
    name: t.String({
      pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
      minLength: 1,
      maxLength: 256,
      description:
        'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
    }),
    priority: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 99999,
        description:
          '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
      }),
    ),
    satelliteId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
      description: 'AWS Ground Station satellite ID for this ephemeris.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Tags assigned to an ephemeris.' }),
    ),
  }),
  DescribeEphemerisParams: t.Object({
    ephemerisId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DescribeEphemerisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEphemerisParams: t.Object({
    ephemerisId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  UpdateEphemerisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEphemerisBody: t.Object({
    enabled: t.Boolean({
      description:
        'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
    }),
    name: t.Optional(
      t.String({
        pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
        minLength: 1,
        maxLength: 256,
        description:
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 99999,
        description:
          '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
      }),
    ),
  }),
  DeleteEphemerisParams: t.Object({
    ephemerisId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeleteEphemerisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type EphemerisModel = {
  [k in keyof typeof EphemerisModel]: UnwrapSchema<(typeof EphemerisModel)[k]>
}
