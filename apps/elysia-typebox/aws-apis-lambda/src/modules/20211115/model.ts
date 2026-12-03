import { t, type UnwrapSchema } from 'elysia'

export const _20211115Model = {
  InvokeWithResponseStreamParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 170,
    }),
  }),
  InvokeWithResponseStreamQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  InvokeWithResponseStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-invocation-type': t.Optional(
      t.UnionEnum(['RequestResponse', 'DryRun'], { default: undefined }),
    ),
    'x-amz-log-type': t.Optional(t.UnionEnum(['None', 'Tail'], { default: undefined })),
    'x-amz-client-context': t.Optional(t.String()),
  }),
  InvokeWithResponseStreamBody: t.Object({
    Payload: t.Optional(
      t.String({
        description:
          '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
      }),
    ),
  }),
} as const

export type _20211115Model = {
  [k in keyof typeof _20211115Model]: UnwrapSchema<(typeof _20211115Model)[k]>
}
