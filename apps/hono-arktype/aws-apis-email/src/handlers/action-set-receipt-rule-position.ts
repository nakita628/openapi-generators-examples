import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionSetReceiptRulePositionHandler = new Hono()
  .get(
    '/#Action=SetReceiptRulePosition',
    sValidator(
      'query',
      type({
        RuleSetName: 'string',
        RuleName: 'string',
        'After?': 'string',
        Action: "'SetReceiptRulePosition'",
        Version: "'2010-12-01'",
      }),
    ),
    sValidator(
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
    sValidator('query', type({ Action: "'SetReceiptRulePosition'", Version: "'2010-12-01'" })),
    sValidator(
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
