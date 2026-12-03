import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const _20211115Handler = new Hono().post(
  '/2021-11-15/functions/:FunctionName/response-streaming-invocations',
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
    'query',
    v.partial(
      v.object({
        Qualifier: v.pipe(
          v.string(),
          v.regex(/(|[a-zA-Z0-9$_-]+)/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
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
        'x-amz-invocation-type': v.picklist(['RequestResponse', 'DryRun']),
        'x-amz-log-type': v.picklist(['None', 'Tail']),
        'x-amz-client-context': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        Payload: v.pipe(
          v.string(),
          v.description(
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
