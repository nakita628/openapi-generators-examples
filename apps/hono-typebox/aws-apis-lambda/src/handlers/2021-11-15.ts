import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const _20211115Handler = new Hono().post(
  '/2021-11-15/functions/:FunctionName/response-streaming-invocations',
  tbValidator(
    'param',
    Type.Object({
      FunctionName: Type.String({
        pattern:
          '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
        minLength: 1,
        maxLength: 170,
      }),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      Qualifier: Type.Optional(
        Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
      ),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
      'x-amz-invocation-type': Type.Optional(
        Type.Union([Type.Literal('RequestResponse'), Type.Literal('DryRun')]),
      ),
      'x-amz-log-type': Type.Optional(Type.Union([Type.Literal('None'), Type.Literal('Tail')])),
      'x-amz-client-context': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      Payload: Type.Optional(
        Type.String({
          description:
            '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
