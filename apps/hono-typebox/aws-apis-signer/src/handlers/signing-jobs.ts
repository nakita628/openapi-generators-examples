import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { S3SourceSchema, S3DestinationSchema } from '../components'

export const signingJobsHandler = new Hono()
  .get(
    '/signing-jobs/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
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
  .get(
    '/signing-jobs',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('InProgress'),
            Type.Literal('Failed'),
            Type.Literal('Succeeded'),
          ]),
        ),
        platformId: Type.Optional(Type.String()),
        requestedBy: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        isRevoked: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        signatureExpiresBefore: Type.Optional(Type.String({ format: 'date-time' })),
        signatureExpiresAfter: Type.Optional(Type.String({ format: 'date-time' })),
        jobInvoker: Type.Optional(
          Type.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 }),
        ),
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
  .post(
    '/signing-jobs',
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
        source: Type.Object(
          {
            s3: Type.Optional(
              Type.Intersect([
                S3SourceSchema,
                Type.Any({ description: 'The <code>S3Source</code> object.' }),
              ]),
            ),
          },
          {
            description:
              'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
          },
        ),
        destination: Type.Object(
          {
            s3: Type.Optional(
              Type.Intersect([
                S3DestinationSchema,
                Type.Any({ description: 'The <code>S3Destination</code> object.' }),
              ]),
            ),
          },
          {
            description:
              'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
          },
        ),
        profileName: Type.String({
          pattern: '^[a-zA-Z0-9_]{2,}',
          minLength: 2,
          maxLength: 64,
          description: 'The name of the signing profile.',
        }),
        clientRequestToken: Type.String({
          description:
            'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
        }),
        profileOwner: Type.Optional(
          Type.String({
            pattern: '^[0-9]{12}$',
            minLength: 12,
            maxLength: 12,
            description: 'The AWS account ID of the signing profile owner.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-jobs/:jobId/revoke',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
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
        jobOwner: Type.Optional(
          Type.String({
            pattern: '^[0-9]{12}$',
            minLength: 12,
            maxLength: 12,
            description: 'AWS account ID of the job owner.',
          }),
        ),
        reason: Type.String({
          minLength: 1,
          maxLength: 500,
          description: 'The reason for revoking the signing job.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
