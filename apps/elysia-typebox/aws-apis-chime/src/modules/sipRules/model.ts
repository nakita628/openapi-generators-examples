import { t, type UnwrapSchema } from 'elysia'
import { SipRuleTargetApplicationSchema } from '../../components/schemas'

export const SipRulesModel = {
  ListSipRulesQuery: t.Object({
    'sip-media-application': t.Optional(t.String({ pattern: '.*\\S.*' })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 99 })),
    'next-token': t.Optional(t.String({ maxLength: 65535 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListSipRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSipRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSipRuleBody: t.Object({
    Name: t.String({ minLength: 1, maxLength: 256, description: 'The name of the SIP rule.' }),
    TriggerType: t.UnionEnum(['ToPhoneNumber', 'RequestUriHostname'], {
      description:
        'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
      default: undefined,
    }),
    TriggerValue: t.String({
      pattern: '.*\\S.*',
      description:
        'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
    }),
    Disabled: t.Optional(
      t.Boolean({
        description:
          'Enables or disables a rule. You must disable rules before you can delete them.',
      }),
    ),
    TargetApplications: t.Array(SipRuleTargetApplicationSchema, {
      minItems: 1,
      maxItems: 25,
      description:
        'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
    }),
  }),
  GetSipRuleParams: t.Object({ sipRuleId: t.String({ pattern: '.*\\S.*' }) }),
  GetSipRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSipRuleParams: t.Object({ sipRuleId: t.String({ pattern: '.*\\S.*' }) }),
  UpdateSipRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSipRuleBody: t.Object({
    Name: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The new name for the specified SIP rule.',
    }),
    Disabled: t.Optional(
      t.Boolean({
        description: 'The new value specified to indicate whether the rule is disabled.',
      }),
    ),
    TargetApplications: t.Optional(
      t.Array(SipRuleTargetApplicationSchema, {
        minItems: 1,
        maxItems: 25,
        description: 'The new value of the list of target applications.',
      }),
    ),
  }),
  DeleteSipRuleParams: t.Object({ sipRuleId: t.String({ pattern: '.*\\S.*' }) }),
  DeleteSipRuleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SipRulesModel = {
  [k in keyof typeof SipRulesModel]: UnwrapSchema<(typeof SipRulesModel)[k]>
}
