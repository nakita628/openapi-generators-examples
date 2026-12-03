import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema, OEMEphemerisSchema, TLEEphemerisSchema } from '../components'

export const ephemerisHandler = new Hono()
  .post(
    '/ephemeris',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Optional(
          Type.Boolean({
            description:
              '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
          }),
        ),
        ephemeris: Type.Optional(
          Type.Object(
            { oem: Type.Optional(OEMEphemerisSchema), tle: Type.Optional(TLEEphemerisSchema) },
            { description: 'Ephemeris data.' },
          ),
        ),
        expirationTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
          }),
        ),
        kmsKeyArn: Type.Optional(
          Type.String({
            description: 'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
          }),
        ),
        name: Type.String({
          pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
          minLength: 1,
          maxLength: 256,
          description:
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        }),
        priority: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 99999,
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          }),
        ),
        satelliteId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
          description: 'AWS Ground Station satellite ID for this ephemeris.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Tags assigned to an ephemeris.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ephemeris/:ephemerisId',
    tbValidator(
      'param',
      Type.Object({
        ephemerisId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ephemeris/:ephemerisId',
    tbValidator(
      'param',
      Type.Object({
        ephemerisId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enabled: Type.Boolean({
          description:
            'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
        }),
        name: Type.Optional(
          Type.String({
            pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
            minLength: 1,
            maxLength: 256,
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          }),
        ),
        priority: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 99999,
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ephemeris/:ephemerisId',
    tbValidator(
      'param',
      Type.Object({
        ephemerisId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
