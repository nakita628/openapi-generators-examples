import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BucketSchema,
  CreateBulkImportJobResponseSchema,
  DescribeBulkImportJobResponseSchema,
  FileFormatSchema,
  FileSchema,
  ListBulkImportJobsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'filter?':
          "'ALL' | 'PENDING' | 'RUNNING' | 'CANCELLED' | 'FAILED' | 'COMPLETED_WITH_FAILURES' | 'COMPLETED'",
      }),
    )
    .output(ListBulkImportJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(
      type({
        jobName: type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The unique name that helps identify the job request.'),
        jobRoleArn: type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows IoT SiteWise to read Amazon S3 data.',
          ),
        files: type(FileSchema)
          .array()
          .describe('The files in the specified Amazon S3 bucket that contain your data.'),
        errorReportLocation: type({
          'bucket?': type(BucketSchema).and(
            type('unknown').describe(
              'The name of the Amazon S3 bucket to which errors associated with the bulk import job are sent.',
            ),
          ),
          'prefix?': type(StringSchema).and(
            type('unknown').describe(
              'Amazon S3 uses the prefix as a folder name to organize data in the bucket. Each Amazon S3 object has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html">Organizing objects using prefixes</a> in the <i>Amazon Simple Storage Service User Guide</i>.',
            ),
          ),
        }).describe(
          'The Amazon S3 destination where errors associated with the job creation request are saved.',
        ),
        jobConfiguration: type({
          'fileFormat?': type(FileFormatSchema).and(
            type('unknown').describe('The file format of the data in Amazon S3.'),
          ),
        }).describe(
          'Contains the configuration information of a job, such as the file format used to save data in Amazon S3.',
        ),
      }),
    )
    .output(CreateBulkImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
    .input(
      type({
        jobId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DescribeBulkImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
