import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { JobStatusSchema } from '../components'

export const v20180820Handler = new Hono()
  .get(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspoint/:name#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-acl': Type.Optional(
          Type.Union([
            Type.Literal('private'),
            Type.Literal('public-read'),
            Type.Literal('public-read-write'),
            Type.Literal('authenticated-read'),
          ]),
        ),
        'x-amz-grant-full-control': Type.Optional(Type.String()),
        'x-amz-grant-read': Type.Optional(Type.String()),
        'x-amz-grant-read-acp': Type.Optional(Type.String()),
        'x-amz-grant-write': Type.Optional(Type.String()),
        'x-amz-grant-write-acp': Type.Optional(Type.String()),
        'x-amz-bucket-object-lock-enabled': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-amz-outpost-id': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs#x-amz-account-id',
    tbValidator(
      'query',
      Type.Object({
        jobStatuses: Type.Optional(Type.Array(JobStatusSchema)),
        nextToken: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9\\+\\:\\/\\=\\?\\#-_]+$',
            minLength: 1,
            maxLength: 1024,
          }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs#x-amz-account-id',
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/create#x-amz-account-id',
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspoint/:name/policy#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/accesspointforobjectlambda/:name/policy#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/lifecycleconfiguration#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
        'x-amz-confirm-remove-self-bucket-access': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/policy#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/replication#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/bucket/:name/tagging#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '[a-zA-Z0-9\\-\\_]+', minLength: 5, maxLength: 36 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '[a-zA-Z0-9\\-\\_]+', minLength: 5, maxLength: 36 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/jobs/:id/tagging#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '[a-zA-Z0-9\\-\\_]+', minLength: 5, maxLength: 36 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/delete#x-amz-account-id',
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        storagelensid: Type.String({
          pattern: '[a-zA-Z0-9\\-\\_\\.]+',
          minLength: 1,
          maxLength: 64,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        storagelensid: Type.String({
          pattern: '[a-zA-Z0-9\\-\\_\\.]+',
          minLength: 1,
          maxLength: 64,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/storagelens/:storagelensid#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        storagelensid: Type.String({
          pattern: '[a-zA-Z0-9\\-\\_\\.]+',
          minLength: 1,
          maxLength: 64,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        storagelensid: Type.String({
          pattern: '[a-zA-Z0-9\\-\\_\\.]+',
          minLength: 1,
          maxLength: 64,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        storagelensid: Type.String({
          pattern: '[a-zA-Z0-9\\-\\_\\.]+',
          minLength: 1,
          maxLength: 64,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v20180820/storagelens/:storagelensid/tagging#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        storagelensid: Type.String({
          pattern: '[a-zA-Z0-9\\-\\_\\.]+',
          minLength: 1,
          maxLength: 64,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/jobs/:id#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '[a-zA-Z0-9\\-\\_]+', minLength: 5, maxLength: 36 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/async-requests/mrap/:request_token#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        request_token: Type.String({ pattern: 'arn:.+', minLength: 1, maxLength: 1024 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/accesspointforobjectlambda/:name/configuration#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint/:name/policyStatus#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda/:name/policyStatus#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '^[a-z0-9]([a-z0-9\\-]*[a-z0-9])?$',
          minLength: 3,
          maxLength: 45,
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v20180820/bucket/:name/versioning#x-amz-account-id',
    tbValidator('param', Type.Object({ name: Type.String({ minLength: 3, maxLength: 255 }) })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
        'x-amz-mfa': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$', maxLength: 50 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name/policy#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$', maxLength: 50 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:name/policystatus#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({ pattern: '^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$', maxLength: 50 }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({ mrap: Type.String({ pattern: '^[a-zA-Z0-9\\:.-]{3,200}$', maxLength: 200 }) }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v20180820/mrap/instances/:mrap/routes#x-amz-account-id',
    tbValidator(
      'param',
      Type.Object({ mrap: Type.String({ pattern: '^[a-zA-Z0-9\\:.-]{3,200}$', maxLength: 200 }) }),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspoint#x-amz-account-id',
    tbValidator(
      'query',
      Type.Object({
        bucket: Type.Optional(Type.String({ minLength: 3, maxLength: 255 })),
        nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/accesspointforobjectlambda#x-amz-account-id',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/mrap/instances#x-amz-account-id',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/bucket#x-amz-account-id',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
        'x-amz-outpost-id': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v20180820/storagelens#x-amz-account-id',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/async-requests/mrap/put-policy#x-amz-account-id',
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs/:id/priority#x-amz-account-id&priority',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '[a-zA-Z0-9\\-\\_]+', minLength: 5, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        priority: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v20180820/jobs/:id/status#x-amz-account-id&requestedJobStatus',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '[a-zA-Z0-9\\-\\_]+', minLength: 5, maxLength: 36 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        requestedJobStatus: Type.Union([Type.Literal('Cancelled'), Type.Literal('Ready')]),
        statusUpdateReason: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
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
        'x-amz-account-id': Type.String({ pattern: '^\\d{12}$', maxLength: 64 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
