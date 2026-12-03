import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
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
      ResourceArn: type('string')
        .and(/^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        ),
      Policy: type('string')
        .and(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The policy document to set; formatted in JSON.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
