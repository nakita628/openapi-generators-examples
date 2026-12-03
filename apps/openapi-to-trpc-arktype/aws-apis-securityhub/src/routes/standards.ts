import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchDisableStandardsResponseSchema,
  BatchEnableStandardsResponseSchema,
  DescribeStandardsControlsResponseSchema,
  DescribeStandardsResponseSchema,
  GetEnabledStandardsResponseSchema,
  NonEmptyStringSchema,
  StandardsSubscriptionRequestSchema,
  UpdateStandardsControlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const standardsRouter = t.router({
  postStandardsDeregister: t.procedure
    .input(
      type({
        StandardsSubscriptionArns: type(type(NonEmptyStringSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The ARNs of the standards subscriptions to disable.'),
      }),
    )
    .output(BatchDisableStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsRegister: t.procedure
    .input(
      type({
        StandardsSubscriptionRequests: type(type(StandardsSubscriptionRequestSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The list of standards checks to enable.'),
      }),
    )
    .output(BatchEnableStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandards: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(DescribeStandardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsControlsStandardsSubscriptionArn: t.procedure
    .input(
      type({
        StandardsSubscriptionArn: type('string').and(/.*\S.*/),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(DescribeStandardsControlsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsGet: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StandardsSubscriptionArns?': type(type(NonEmptyStringSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The list of the standards subscription ARNs for the standards to retrieve.'),
      }),
    )
    .output(GetEnabledStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStandardsControlStandardsControlArn: t.procedure
    .input(
      type({
        StandardsControlArn: type('string').and(/.*\S.*/),
        'ControlStatus?': type("'ENABLED' | 'DISABLED'").describe(
          'The updated status of the security standard control.',
        ),
        'DisabledReason?': type('string')
          .and(/.*\S.*/)
          .describe(
            'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
          ),
      }),
    )
    .output(UpdateStandardsControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
