import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  CreateWorldExportJobResponseSchema,
  S3BucketSchema,
  S3KeySchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createWorldExportJobRouter = t.router({
  postCreateWorldExportJob: t.procedure
    .input(
      type({
        'clientRequestToken?': type('string')
          .and(/[a-zA-Z0-9_\-=]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        worlds: type(type(ArnSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('A list of Amazon Resource Names (arns) that correspond to worlds to export.'),
        outputLocation: type({
          's3Bucket?': type(S3BucketSchema).and(
            type('unknown').describe('The S3 bucket for output.'),
          ),
          's3Prefix?': type(S3KeySchema).and(
            type('unknown').describe(
              'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
            ),
          ),
        }).describe('The output location.'),
        iamRole: type('string')
          .and(/arn:aws:iam::\w+:role\/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
          ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A map that contains tag keys and tag values that are attached to the world export job.',
        ),
      }),
    )
    .output(CreateWorldExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
