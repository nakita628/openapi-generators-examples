import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchDeleteDetectorResponseSchema,
  BatchUpdateDetectorResponseSchema,
  DeleteDetectorRequestSchema,
  DescribeDetectorResponseSchema,
  ListDetectorsResponseSchema,
  UpdateDetectorRequestSchema,
} from '../components'

const t = initTRPC.create()

export const detectorsRouter = t.router({
  postDetectorsDelete: t.procedure
    .input(
      type({
        detectors: type(type(DeleteDetectorRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The list of one or more detectors to be deleted.'),
      }),
    )
    .output(BatchDeleteDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectors: t.procedure
    .input(
      type({
        detectors: type(type(UpdateDetectorRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'The list of detectors (instances) to update, along with the values to update.',
          ),
      }),
    )
    .output(BatchUpdateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelNameKeyValues: t.procedure
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'keyValue?': type('string')
          .and(/^[a-zA-Z0-9\-_:]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeDetectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorsDetectorModelName: t.procedure
    .input(
      type({
        detectorModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'stateName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListDetectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
