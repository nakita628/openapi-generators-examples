import { t, type UnwrapSchema } from 'elysia'

export const _20141113Model = {
  InvokeAsyncParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 170,
    }),
  }),
  InvokeAsyncHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InvokeAsyncBody: t.Object({
    InvokeArgs: t.String({
      description: 'The JSON that you want to provide to your Lambda function as input.',
    }),
  }),
} as const

export type _20141113Model = {
  [k in keyof typeof _20141113Model]: UnwrapSchema<(typeof _20141113Model)[k]>
}
