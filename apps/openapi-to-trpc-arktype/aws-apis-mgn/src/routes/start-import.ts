import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIDSchema,
  S3BucketNameSchema,
  S3KeySchema,
  StartImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const StartImportRouter = t.router({
  postStartImport: t.procedure
    .input(
      type({
        'clientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Start import request client token.'),
        s3BucketSource: type({
          's3Bucket?': type(S3BucketNameSchema).and(
            type('unknown').describe('S3 bucket source s3 bucket.'),
          ),
          's3BucketOwner?': type(AccountIDSchema).and(
            type('unknown').describe('S3 bucket source s3 bucket owner.'),
          ),
          's3Key?': type(S3KeySchema).and(type('unknown').describe('S3 bucket source s3 key.')),
        }).describe('S3 bucket source.'),
      }),
    )
    .output(StartImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
