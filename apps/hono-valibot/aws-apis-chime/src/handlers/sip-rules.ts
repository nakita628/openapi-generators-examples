import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SipRuleTargetApplicationSchema } from '../components'

export const sipRulesHandler = new Hono()
  .get(
    '/sip-rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          'sip-media-application': v.pipe(v.string(), v.regex(/.*\S.*/)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(99),
          ),
          'next-token': v.pipe(v.string(), v.maxCodePoints(65535)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-rules',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the SIP rule.'),
        ),
        TriggerType: v.pipe(
          v.picklist(['ToPhoneNumber', 'RequestUriHostname']),
          v.description(
            'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
          ),
        ),
        TriggerValue: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
          ),
        ),
        Disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables or disables a rule. You must disable rules before you can delete them.',
            ),
          ),
        ),
        TargetApplications: v.pipe(
          v.pipe(v.array(SipRuleTargetApplicationSchema), v.minLength(1), v.maxLength(25)),
          v.description(
            'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sip-rules/:sipRuleId',
    sValidator('param', v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sip-rules/:sipRuleId',
    sValidator('param', v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The new name for the specified SIP rule.'),
        ),
        Disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('The new value specified to indicate whether the rule is disabled.'),
          ),
        ),
        TargetApplications: v.optional(
          v.pipe(
            v.pipe(v.array(SipRuleTargetApplicationSchema), v.minLength(1), v.maxLength(25)),
            v.description('The new value of the list of target applications.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sip-rules/:sipRuleId',
    sValidator('param', v.object({ sipRuleId: v.pipe(v.string(), v.regex(/.*\S.*/)) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
