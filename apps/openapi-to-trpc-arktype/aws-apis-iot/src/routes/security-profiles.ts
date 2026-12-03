import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlertTargetSchema,
  AttachSecurityProfileResponseSchema,
  BehaviorMetricSchema,
  BehaviorSchema,
  CreateSecurityProfileResponseSchema,
  DeleteSecurityProfileResponseSchema,
  DescribeSecurityProfileResponseSchema,
  DetachSecurityProfileResponseSchema,
  ListSecurityProfilesResponseSchema,
  ListTargetsForSecurityProfileResponseSchema,
  MetricToRetainSchema,
  TagSchema,
  UpdateSecurityProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const securityProfilesRouter = t.router({
  putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: t.procedure
    .input(
      type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        securityProfileTargetArn: 'string',
      }),
    )
    .output(AttachSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: t.procedure
    .input(
      type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        securityProfileTargetArn: 'string',
      }),
    )
    .output(DetachSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileName: t.procedure
    .input(
      type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeSecurityProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityProfilesSecurityProfileName: t.procedure
    .input(
      type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'securityProfileDescription?': type('string')
          .and(/[\p{Graph}\x20]*/u)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('A description of the security profile.'),
        'behaviors?': type(type(BehaviorSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          ),
        'alertTargets?': type({ '[string]': AlertTargetSchema }).describe(
          'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
        ),
        'additionalMetricsToRetain?': type(BehaviorMetricSchema)
          .array()
          .describe(
            "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          ),
        'additionalMetricsToRetainV2?': type(MetricToRetainSchema)
          .array()
          .describe(
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata that can be used to manage the security profile.'),
      }),
    )
    .output(CreateSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityProfilesSecurityProfileName: t.procedure
    .input(
      type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'expectedVersion?': 'number.integer',
      }),
    )
    .output(DeleteSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityProfilesSecurityProfileName: t.procedure
    .input(
      type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'expectedVersion?': 'number.integer',
        'securityProfileDescription?': type('string')
          .and(/[\p{Graph}\x20]*/u)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('A description of the security profile.'),
        'behaviors?': type(type(BehaviorSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          ),
        'alertTargets?': type({ '[string]': AlertTargetSchema }).describe(
          'Where the alerts are sent. (Alerts are always sent to the console.)',
        ),
        'additionalMetricsToRetain?': type(BehaviorMetricSchema)
          .array()
          .describe(
            "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          ),
        'additionalMetricsToRetainV2?': type(MetricToRetainSchema)
          .array()
          .describe(
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          ),
        'deleteBehaviors?': type('boolean').describe(
          'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
        ),
        'deleteAlertTargets?': type('boolean').describe(
          'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
        ),
        'deleteAdditionalMetricsToRetain?': type('boolean').describe(
          'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
        ),
      }),
    )
    .output(UpdateSecurityProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfiles: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'dimensionName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'metricName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(ListSecurityProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityProfilesSecurityProfileNameTargets: t.procedure
    .input(
      type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListTargetsForSecurityProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
