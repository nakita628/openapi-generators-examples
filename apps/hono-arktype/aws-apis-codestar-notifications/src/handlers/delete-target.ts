import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteTargetHandler = new Hono().post(
  '/deleteTarget',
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
      TargetAddress: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client to delete.',
        ),
      'ForceUnsubscribeAll?': type('boolean').describe(
        'A Boolean value that can be used to delete all associations with this Chatbot topic. The default value is FALSE. If set to TRUE, all associations between that target and every notification rule in your Amazon Web Services account are deleted.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
