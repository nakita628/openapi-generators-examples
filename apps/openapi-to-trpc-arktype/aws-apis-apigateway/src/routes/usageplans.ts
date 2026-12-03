import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiStageSchema,
  DoubleSchema,
  IntegerSchema,
  PatchOperationSchema,
  QuotaPeriodTypeSchema,
  StringSchema,
  UsagePlanKeySchema,
  UsagePlanKeysSchema,
  UsagePlanSchema,
  UsagePlansSchema,
  UsageSchema,
} from '../components'

const t = initTRPC.create()

export const usageplansRouter = t.router({
  getUsageplans: t.procedure
    .input(type({ 'position?': 'string', 'keyId?': 'string', 'limit?': 'number.integer' }))
    .output(UsagePlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplans: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the usage plan.'),
        'description?': type('string').describe('The description of the usage plan.'),
        'apiStages?': type(ApiStageSchema)
          .array()
          .describe('The associated API stages of the usage plan.'),
        'throttle?': type({
          'burstLimit?': type(IntegerSchema).and(
            type('unknown').describe(
              'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
            ),
          ),
          'rateLimit?': type(DoubleSchema).and(
            type('unknown').describe('The API target request rate limit.'),
          ),
        }).describe(' The API request rate limits.'),
        'quota?': type({
          'limit?': type(IntegerSchema).and(
            type('unknown').describe(
              'The target maximum number of requests that can be made in a given time period.',
            ),
          ),
          'offset?': type(IntegerSchema).and(
            type('unknown').describe(
              'The number of requests subtracted from the given limit in the initial time period.',
            ),
          ),
          'period?': type(QuotaPeriodTypeSchema).and(
            type('unknown').describe(
              'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
            ),
          ),
        }).describe('Quotas configured for a usage plan.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(UsagePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeys: t.procedure
    .input(
      type({
        usageplanId: 'string',
        'position?': 'string',
        'limit?': 'number.integer',
        'name?': 'string',
      }),
    )
    .output(UsagePlanKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplansUsageplanIdKeys: t.procedure
    .input(
      type({
        usageplanId: 'string',
        keyId: type('string').describe(
          'The identifier of a UsagePlanKey resource for a plan customer.',
        ),
        keyType: type('string').describe(
          'The type of a UsagePlanKey resource for a plan customer.',
        ),
      }),
    )
    .output(UsagePlanKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanId: t.procedure
    .input(type({ usageplanId: 'string' }))
    .output(UsagePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanId: t.procedure.input(type({ usageplanId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsageplansUsageplanId: t.procedure
    .input(
      type({
        usageplanId: 'string',
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(UsagePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(type({ usageplanId: 'string', keyId: 'string' }))
    .output(UsagePlanKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(type({ usageplanId: 'string', keyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdUsageStartDateEndDate: t.procedure
    .input(
      type({
        usageplanId: 'string',
        'keyId?': 'string',
        startDate: 'string',
        endDate: 'string',
        'position?': 'string',
        'limit?': 'number.integer',
      }),
    )
    .output(UsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsageplansUsageplanIdKeysKeyIdUsage: t.procedure
    .input(
      type({
        usageplanId: 'string',
        keyId: 'string',
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(UsageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
