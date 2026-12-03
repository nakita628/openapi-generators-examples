import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema } from '../components'

export const harvestJobsHandler = new Hono()
  .get(
    '/harvest_jobs',
    tbValidator(
      'query',
      Type.Object({
        includeChannelId: Type.Optional(Type.String()),
        includeStatus: Type.Optional(Type.String()),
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/harvest_jobs',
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
        endTime: Type.String({
          description: 'The end of the time-window which will be harvested\n',
        }),
        id: Type.String({
          description:
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
        }),
        originEndpointId: Type.String({
          description:
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        }),
        s3Destination: Type.Object(
          {
            BucketName: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The name of an S3 bucket within which harvested content will be exported\n',
                }),
              ]),
            ),
            ManifestKey: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description:
                    'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
                }),
              ]),
            ),
            RoleArn: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description: 'The IAM role used to write to the specified S3 bucket\n',
                }),
              ]),
            ),
          },
          {
            description:
              'Configuration parameters for where in an S3 bucket to place the harvested content\n',
          },
        ),
        startTime: Type.String({
          description: 'The start of the time-window which will be harvested\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/harvest_jobs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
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
