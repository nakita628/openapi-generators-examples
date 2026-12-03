import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const transferCertificateHandler = new Hono().patch(
  '/transfer-certificate/:certificateId#targetAwsAccount',
  sValidator(
    'param',
    type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    }),
  ),
  sValidator(
    'query',
    type({
      targetAwsAccount: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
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
  sValidator(
    'json',
    type({
      'transferMessage?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The transfer message.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
