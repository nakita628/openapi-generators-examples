import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3BucketSchema, S3PrefixSchema } from '../components'

export const reportDefinitionHandler = new Hono()
  .get(
    '/reportDefinition/:reportId',
    sValidator(
      'param',
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reportDefinition/:reportId',
    sValidator(
      'param',
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reportDefinition/:reportId',
    sValidator(
      'param',
      v.object({
        reportId: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z\.\-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reportDefinition',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.minCodePoints(1),
            v.maxCodePoints(102400),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reportDefinition',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        reportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9A-Za-z\.\-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
          ),
        ),
        reportDescription: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Required. Description of the report.'),
        ),
        reportFrequency: v.pipe(
          v.picklist(['MONTHLY', 'DAILY', 'ALL']),
          v.description('Required. The cadence to generate the report.'),
        ),
        format: v.pipe(
          v.picklist(['CSV', 'PARQUET']),
          v.description('Required. The format to use for the generated report.'),
        ),
        destinationS3Location: v.pipe(
          v.partial(
            v.object({
              bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('Name of the S3 bucket.')),
              ]),
              prefix: v.intersect([
                S3PrefixSchema,
                v.pipe(v.any(), v.description('Prefix for the location to write to.')),
              ]),
            }),
          ),
          v.description(
            'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
