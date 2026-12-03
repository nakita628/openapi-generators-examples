import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const _20141113Handler = new Hono().post(
  '/2014-11-13/functions/:FunctionName/invoke-async/',
  sValidator(
    'param',
    v.object({
      FunctionName: v.pipe(
        v.string(),
        v.regex(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(170),
      ),
    }),
  ),
  sValidator(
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
  sValidator(
    'json',
    v.object({
      InvokeArgs: v.pipe(
        v.string(),
        v.description('The JSON that you want to provide to your Lambda function as input.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
