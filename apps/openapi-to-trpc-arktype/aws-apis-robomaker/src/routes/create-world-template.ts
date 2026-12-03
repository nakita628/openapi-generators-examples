import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateWorldTemplateResponseSchema,
  S3BucketSchema,
  S3KeySchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createWorldTemplateRouter = t.router({
  postCreateWorldTemplate: t.procedure
    .input(
      type({
        'clientRequestToken?': type('string')
          .and(/[a-zA-Z0-9_\-=]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        'name?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the world template.'),
        'templateBody?': type('string')
          .and(/[\S\s]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
          )
          .describe('The world template body.'),
        'templateLocation?': type({
          's3Bucket?': type(S3BucketSchema).and(
            type('unknown').describe('The Amazon S3 bucket name.'),
          ),
          's3Key?': type(S3KeySchema).and(
            type('unknown').describe('The list of S3 keys identifying the data source files.'),
          ),
        }).describe('Information about a template location.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A map that contains tag keys and tag values that are attached to the world template.',
        ),
      }),
    )
    .output(CreateWorldTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
