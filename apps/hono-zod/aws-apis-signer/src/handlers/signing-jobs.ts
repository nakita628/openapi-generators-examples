import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3SourceSchema, S3DestinationSchema } from '../components'

export const signingJobsHandler = new Hono()
  .get(
    '/signing-jobs/:jobId',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signing-jobs',
    sValidator(
      'query',
      z.object({
        status: z.enum(['InProgress', 'Failed', 'Succeeded']).exactOptional(),
        platformId: z.string().exactOptional(),
        requestedBy: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        isRevoked: z.stringbool().exactOptional(),
        signatureExpiresBefore: z.iso.datetime({ offset: true }).exactOptional(),
        signatureExpiresAfter: z.iso.datetime({ offset: true }).exactOptional(),
        jobInvoker: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signing-jobs',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        source: z
          .object({
            s3: z
              .intersection(
                S3SourceSchema,
                z.any().meta({ description: 'The <code>S3Source</code> object.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
          }),
        destination: z
          .object({
            s3: z
              .intersection(
                S3DestinationSchema,
                z.any().meta({ description: 'The <code>S3Destination</code> object.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
          }),
        profileName: z
          .string()
          .regex(/^[a-zA-Z0-9_]{2,}/)
          .min(2)
          .max(64)
          .meta({ description: 'The name of the signing profile.' }),
        clientRequestToken: z
          .string()
          .meta({
            description:
              'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
          }),
        profileOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: 'The AWS account ID of the signing profile owner.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signing-jobs/:jobId/revoke',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        jobOwner: z
          .string()
          .regex(/^[0-9]{12}$/)
          .length(12)
          .meta({ description: 'AWS account ID of the job owner.' })
          .exactOptional(),
        reason: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'The reason for revoking the signing job.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
