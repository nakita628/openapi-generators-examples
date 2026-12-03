import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RuleSetDoesNotExistExceptionSchema,
  SetActiveReceiptRuleSetResponseSchema,
} from '../components'

export const actionSetActiveReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=SetActiveReceiptRuleSet',
    describeRoute({
      operationId: 'GET_SetActiveReceiptRuleSet',
      description:
        '<p>Sets the specified receipt rule set as the active receipt rule set.</p> <note> <p>To disable your email-receiving through Amazon SES completely, you can call this API with RuleSetName set to null.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetActiveReceiptRuleSetResponseSchema) } },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: { 'text/xml': { schema: resolver(RuleSetDoesNotExistExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        RuleSetName: v.optional(v.string()),
        Action: v.literal('SetActiveReceiptRuleSet'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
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
    '/#Action=SetActiveReceiptRuleSet',
    describeRoute({
      operationId: 'POST_SetActiveReceiptRuleSet',
      description:
        '<p>Sets the specified receipt rule set as the active receipt rule set.</p> <note> <p>To disable your email-receiving through Amazon SES completely, you can call this API with RuleSetName set to null.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetActiveReceiptRuleSetResponseSchema) } },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: { 'text/xml': { schema: resolver(RuleSetDoesNotExistExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('SetActiveReceiptRuleSet'), Version: v.literal('2010-12-01') }),
    ),
    validator(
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
