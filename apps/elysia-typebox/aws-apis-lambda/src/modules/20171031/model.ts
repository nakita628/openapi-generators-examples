import { t, type UnwrapSchema } from 'elysia'

export const _20171031Model = {
  PutFunctionConcurrencyParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  PutFunctionConcurrencyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFunctionConcurrencyBody: t.Object({
    ReservedConcurrentExecutions: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The number of simultaneous executions to reserve for the function.',
    }),
  }),
  DeleteFunctionConcurrencyParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  DeleteFunctionConcurrencyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type _20171031Model = {
  [k in keyof typeof _20171031Model]: UnwrapSchema<(typeof _20171031Model)[k]>
}
