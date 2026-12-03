import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateSipRuleResponseSchema,
  GetSipRuleResponseSchema,
  ListSipRulesResponseSchema,
  SipRuleTargetApplicationSchema,
  UpdateSipRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sipRulesRouter = t.router({
  getSipRules: t.procedure
    .input(
      type({
        'sip-media-application?': type('string').and(/.*\S.*/),
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'next-token?': type('string').narrow(
          (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListSipRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipRules: t.procedure
    .input(
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the SIP rule.'),
        TriggerType: type("'ToPhoneNumber' | 'RequestUriHostname'").describe(
          'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
        ),
        TriggerValue: type('string')
          .and(/.*\S.*/)
          .describe(
            'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
          ),
        'Disabled?': type('boolean').describe(
          'Enables or disables a rule. You must disable rules before you can delete them.',
        ),
        TargetApplications: type(type(SipRuleTargetApplicationSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe(
            'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
          ),
      }),
    )
    .output(CreateSipRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipRulesSipRuleId: t.procedure
    .input(type({ sipRuleId: type('string').and(/.*\S.*/) }))
    .output(GetSipRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipRulesSipRuleId: t.procedure
    .input(
      type({
        sipRuleId: type('string').and(/.*\S.*/),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new name for the specified SIP rule.'),
        'Disabled?': type('boolean').describe(
          'The new value specified to indicate whether the rule is disabled.',
        ),
        'TargetApplications?': type(type(SipRuleTargetApplicationSchema).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe('The new value of the list of target applications.'),
      }),
    )
    .output(UpdateSipRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipRulesSipRuleId: t.procedure
    .input(type({ sipRuleId: type('string').and(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
