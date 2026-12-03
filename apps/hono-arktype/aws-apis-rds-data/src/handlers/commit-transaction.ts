import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commitTransactionHandler = new Hono().post(
  '/CommitTransaction',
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
  sValidator(
    'json',
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      secretArn: type('string')
        .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name or ARN of the secret that enables access to the DB cluster.'),
      transactionId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
        .describe('The identifier of the transaction to end and commit.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
