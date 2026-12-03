import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { FileSchema, BucketSchema, StringSchema, FileFormatSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 }),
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('ALL'),
            Type.Literal('PENDING'),
            Type.Literal('RUNNING'),
            Type.Literal('CANCELLED'),
            Type.Literal('FAILED'),
            Type.Literal('COMPLETED_WITH_FAILURES'),
            Type.Literal('COMPLETED'),
          ]),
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
    '/jobs',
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
        jobName: Type.String({
          pattern: '[^\\u0000-\\u001F\\u007F]+',
          minLength: 1,
          maxLength: 256,
          description: 'The unique name that helps identify the job request.',
        }),
        jobRoleArn: Type.String({
          pattern: '.*',
          minLength: 1,
          maxLength: 1600,
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
        }),
        files: Type.Array(FileSchema, {
          description: 'The files in the specified Amazon S3 bucket that contain your data.',
        }),
        errorReportLocation: Type.Object(
          {
            bucket: Type.Optional(
              Type.Intersect([
                BucketSchema,
                Type.Any({
                  description:
                    'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
                }),
              ]),
            ),
            prefix: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
                }),
              ]),
            ),
          },
          {
            description:
              'The Amazon S3 destination where errors associated with the job creation request are saved.',
          },
        ),
        jobConfiguration: Type.Object(
          {
            fileFormat: Type.Optional(
              Type.Intersect([
                FileFormatSchema,
                Type.Any({ description: 'The file format of the data in Amazon S3.' }),
              ]),
            ),
          },
          {
            description:
              'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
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
