import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeSigningJobResponseSchema,
  ListSigningJobsResponseSchema,
  S3DestinationSchema,
  S3SourceSchema,
  StartSigningJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const signingJobsRouter = t.router({
  getSigningJobsJobId: t.procedure
    .input(type({ jobId: 'string' }))
    .output(DescribeSigningJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningJobs: t.procedure
    .input(
      type({
        'status?': "'InProgress' | 'Failed' | 'Succeeded'",
        'platformId?': 'string',
        'requestedBy?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 25',
        'nextToken?': 'string',
        'isRevoked?': 'boolean',
        'signatureExpiresBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'signatureExpiresAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'jobInvoker?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      }),
    )
    .output(ListSigningJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSigningJobs: t.procedure
    .input(
      type({
        source: type({
          's3?': type(S3SourceSchema).and(
            type('unknown').describe('The <code>S3Source</code> object.'),
          ),
        }).describe(
          'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
        ),
        destination: type({
          's3?': type(S3DestinationSchema).and(
            type('unknown').describe('The <code>S3Destination</code> object.'),
          ),
        }).describe(
          'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
        ),
        profileName: type('string')
          .and(/^[a-zA-Z0-9_]{2,}/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the signing profile.'),
        clientRequestToken: type('string').describe(
          'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
        ),
        'profileOwner?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe('The AWS account ID of the signing profile owner.'),
      }),
    )
    .output(StartSigningJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningJobsJobIdRevoke: t.procedure
    .input(
      type({
        jobId: 'string',
        'jobOwner?': type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe('AWS account ID of the job owner.'),
        reason: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The reason for revoking the signing job.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
