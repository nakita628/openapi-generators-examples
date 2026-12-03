import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const harvestJobsHandler = new Hono()
  .get(
    '/harvest_jobs',
    sValidator(
      'query',
      type({
        'includeChannelId?': 'string',
        'includeStatus?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/harvest_jobs',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        endTime: type('string').describe('The end of the time-window which will be harvested\n'),
        id: type('string').describe(
          'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
        ),
        originEndpointId: type('string').describe(
          'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        ),
        s3Destination: type({
          'BucketName?': type(StringSchema).and(
            type('unknown').describe(
              'The name of an S3 bucket within which harvested content will be exported\n',
            ),
          ),
          'ManifestKey?': type(StringSchema).and(
            type('unknown').describe(
              'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe('The IAM role used to write to the specified S3 bucket\n'),
          ),
        }).describe(
          'Configuration parameters for where in an S3 bucket to place the harvested content\n',
        ),
        startTime: type('string').describe(
          'The start of the time-window which will be harvested\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/harvest_jobs/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
