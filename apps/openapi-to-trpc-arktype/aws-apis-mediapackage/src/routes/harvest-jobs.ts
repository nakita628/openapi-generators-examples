import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateHarvestJobResponseSchema,
  DescribeHarvestJobResponseSchema,
  ListHarvestJobsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const harvestJobsRouter = t.router({
  getHarvestJobs: t.procedure
    .input(
      type({
        'includeChannelId?': 'string',
        'includeStatus?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListHarvestJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHarvestJobs: t.procedure
    .input(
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
    )
    .output(CreateHarvestJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHarvestJobsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DescribeHarvestJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
