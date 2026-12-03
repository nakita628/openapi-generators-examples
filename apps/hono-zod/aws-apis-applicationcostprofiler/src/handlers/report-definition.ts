import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3BucketSchema, S3PrefixSchema } from '../components'

export const reportDefinitionHandler = new Hono()
  .get(
    '/reportDefinition/:reportId',
    sValidator(
      'param',
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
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
  .put(
    '/reportDefinition/:reportId',
    sValidator(
      'param',
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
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
    sValidator(
      'json',
      z.object({
        reportDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .meta({ description: 'Required. Description of the report.' }),
        reportFrequency: z
          .enum(['MONTHLY', 'DAILY', 'ALL'])
          .meta({ description: 'Required. The cadence to generate the report.' }),
        format: z
          .enum(['CSV', 'PARQUET'])
          .meta({ description: 'Required. The format to use for the generated report.' }),
        destinationS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
              .exactOptional(),
            prefix: z
              .intersection(
                S3PrefixSchema,
                z.any().meta({ description: 'Prefix for the location to write to.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reportDefinition/:reportId',
    sValidator(
      'param',
      z.object({
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255),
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
  .get(
    '/reportDefinition',
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .min(1)
          .max(102400)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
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
    '/reportDefinition',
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
        reportId: z
          .string()
          .regex(/^[0-9A-Za-z\.\-_]+$/)
          .min(1)
          .max(255)
          .meta({
            description:
              'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          }),
        reportDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(1024)
          .meta({ description: 'Required. Description of the report.' }),
        reportFrequency: z
          .enum(['MONTHLY', 'DAILY', 'ALL'])
          .meta({ description: 'Required. The cadence to generate the report.' }),
        format: z
          .enum(['CSV', 'PARQUET'])
          .meta({ description: 'Required. The format to use for the generated report.' }),
        destinationS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the S3 bucket.' }))
              .exactOptional(),
            prefix: z
              .intersection(
                S3PrefixSchema,
                z.any().meta({ description: 'Prefix for the location to write to.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
