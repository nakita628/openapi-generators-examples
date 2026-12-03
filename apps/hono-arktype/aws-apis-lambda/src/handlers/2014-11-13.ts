import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const _20141113Handler = new Hono().post(
  '/2014-11-13/functions/:FunctionName/invoke-async/',
  sValidator(
    'param',
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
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
      InvokeArgs: type('string').describe(
        'The JSON that you want to provide to your Lambda function as input.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
