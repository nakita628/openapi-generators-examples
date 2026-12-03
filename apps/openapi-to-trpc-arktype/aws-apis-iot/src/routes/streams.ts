import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateStreamResponseSchema,
  DeleteStreamResponseSchema,
  DescribeStreamResponseSchema,
  ListStreamsResponseSchema,
  StreamFileSchema,
  TagSchema,
  UpdateStreamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsStreamId: t.procedure
    .input(
      type({
        streamId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStreamsStreamId: t.procedure
    .input(
      type({
        streamId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'description?': type('string')
          .and(/[^\p{C}]+/u)
          .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
          .describe('The description of the stream.'),
        'files?': type(type(StreamFileSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The files associated with the stream.'),
        'roleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'An IAM role that allows the IoT service principal assumes to access your S3 files.',
          ),
      }),
    )
    .output(UpdateStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsStreamId: t.procedure
    .input(
      type({
        streamId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'description?': type('string')
          .and(/[^\p{C}]+/u)
          .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
          .describe('A description of the stream.'),
        files: type(type(StreamFileSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('The files to stream.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('An IAM role that allows the IoT service principal to access your S3 files.'),
        'tags?': type(TagSchema).array().describe('Metadata which can be used to manage streams.'),
      }),
    )
    .output(CreateStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStreamsStreamId: t.procedure
    .input(
      type({
        streamId: type('string')
          .and(/[a-zA-Z0-9_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'nextToken?': 'string',
        'isAscendingOrder?': 'boolean',
      }),
    )
    .output(ListStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
