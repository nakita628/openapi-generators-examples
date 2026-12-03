import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { S3BucketSchema, S3PrefixSchema } from '../components'

export const reportDefinitionHandler = new Hono()
  .get(
    '/reportDefinition/:reportId',
    tbValidator(
      'param',
      Type.Object({
        reportId: Type.String({ pattern: '^[0-9A-Za-z\\.\\-_]+$', minLength: 1, maxLength: 255 }),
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
    '/reportDefinition/:reportId',
    tbValidator(
      'param',
      Type.Object({
        reportId: Type.String({ pattern: '^[0-9A-Za-z\\.\\-_]+$', minLength: 1, maxLength: 255 }),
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
        reportDescription: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 1024,
          description: 'Required. Description of the report.',
        }),
        reportFrequency: Type.Union(
          [Type.Literal('MONTHLY'), Type.Literal('DAILY'), Type.Literal('ALL')],
          { description: 'Required. The cadence to generate the report.' },
        ),
        format: Type.Union([Type.Literal('CSV'), Type.Literal('PARQUET')], {
          description: 'Required. The format to use for the generated report.',
        }),
        destinationS3Location: Type.Object(
          {
            bucket: Type.Optional(
              Type.Intersect([S3BucketSchema, Type.Any({ description: 'Name of the S3 bucket.' })]),
            ),
            prefix: Type.Optional(
              Type.Intersect([
                S3PrefixSchema,
                Type.Any({ description: 'Prefix for the location to write to.' }),
              ]),
            ),
          },
          {
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reportDefinition/:reportId',
    tbValidator(
      'param',
      Type.Object({
        reportId: Type.String({ pattern: '^[0-9A-Za-z\\.\\-_]+$', minLength: 1, maxLength: 255 }),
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
  .get(
    '/reportDefinition',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({
            pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
            minLength: 1,
            maxLength: 102400,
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
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/reportDefinition',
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
        reportId: Type.String({
          pattern: '^[0-9A-Za-z\\.\\-_]+$',
          minLength: 1,
          maxLength: 255,
          description:
            'Required. ID of the report. You can choose any valid string matching the pattern for the ID.',
        }),
        reportDescription: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 1024,
          description: 'Required. Description of the report.',
        }),
        reportFrequency: Type.Union(
          [Type.Literal('MONTHLY'), Type.Literal('DAILY'), Type.Literal('ALL')],
          { description: 'Required. The cadence to generate the report.' },
        ),
        format: Type.Union([Type.Literal('CSV'), Type.Literal('PARQUET')], {
          description: 'Required. The format to use for the generated report.',
        }),
        destinationS3Location: Type.Object(
          {
            bucket: Type.Optional(
              Type.Intersect([S3BucketSchema, Type.Any({ description: 'Name of the S3 bucket.' })]),
            ),
            prefix: Type.Optional(
              Type.Intersect([
                S3PrefixSchema,
                Type.Any({ description: 'Prefix for the location to write to.' }),
              ]),
            ),
          },
          {
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where AWS Application Cost Profiler reports are generated and then written to.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
