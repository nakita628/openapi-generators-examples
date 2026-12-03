import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteReceiptRuleSetResponseSchema, CannotDeleteExceptionSchema } from '../components'

export const actionDeleteReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=DeleteReceiptRuleSet',
    describeRoute({
      operationId: 'GET_DeleteReceiptRuleSet',
      description:
        '<p>Deletes the specified receipt rule set and all of the receipt rules it contains.</p> <note> <p>The currently active rule set cannot be deleted.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteReceiptRuleSetResponseSchema) } },
        },
        '480': {
          description: 'CannotDeleteException',
          content: { 'text/xml': { schema: resolver(CannotDeleteExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ RuleSetName: 'string', Action: "'DeleteReceiptRuleSet'", Version: "'2010-12-01'" }),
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
    '/#Action=DeleteReceiptRuleSet',
    describeRoute({
      operationId: 'POST_DeleteReceiptRuleSet',
      description:
        '<p>Deletes the specified receipt rule set and all of the receipt rules it contains.</p> <note> <p>The currently active rule set cannot be deleted.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteReceiptRuleSetResponseSchema) } },
        },
        '480': {
          description: 'CannotDeleteException',
          content: { 'text/xml': { schema: resolver(CannotDeleteExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteReceiptRuleSet'", Version: "'2010-12-01'" })),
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
