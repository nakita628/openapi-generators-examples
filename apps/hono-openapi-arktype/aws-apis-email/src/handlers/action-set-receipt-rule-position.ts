import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RuleSetDoesNotExistExceptionSchema,
  RuleDoesNotExistExceptionSchema,
  SetReceiptRulePositionResponseSchema,
} from '../components'

export const actionSetReceiptRulePositionHandler = new Hono()
  .get(
    '/#Action=SetReceiptRulePosition',
    describeRoute({
      operationId: 'GET_SetReceiptRulePosition',
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetReceiptRulePositionResponseSchema) } },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: { 'text/xml': { schema: resolver(RuleSetDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'RuleDoesNotExistException',
          content: { 'text/xml': { schema: resolver(RuleDoesNotExistExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        RuleSetName: 'string',
        RuleName: 'string',
        'After?': 'string',
        Action: "'SetReceiptRulePosition'",
        Version: "'2010-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetReceiptRulePosition',
    describeRoute({
      operationId: 'POST_SetReceiptRulePosition',
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetReceiptRulePositionResponseSchema) } },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: { 'text/xml': { schema: resolver(RuleSetDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'RuleDoesNotExistException',
          content: { 'text/xml': { schema: resolver(RuleDoesNotExistExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'SetReceiptRulePosition'", Version: "'2010-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
