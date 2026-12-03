import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RuleSetDoesNotExistExceptionSchema,
  ReceiptRuleNameSchema,
  RuleDoesNotExistExceptionSchema,
  ReorderReceiptRuleSetResponseSchema,
} from '../components'

export const actionReorderReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=ReorderReceiptRuleSet',
    describeRoute({
      operationId: 'GET_ReorderReceiptRuleSet',
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReorderReceiptRuleSetResponseSchema) } },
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
        RuleNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ReceiptRuleNameSchema).array(),
        ),
        Action: "'ReorderReceiptRuleSet'",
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
    '/#Action=ReorderReceiptRuleSet',
    describeRoute({
      operationId: 'POST_ReorderReceiptRuleSet',
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ReorderReceiptRuleSetResponseSchema) } },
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
    validator('query', type({ Action: "'ReorderReceiptRuleSet'", Version: "'2010-12-01'" })),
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
