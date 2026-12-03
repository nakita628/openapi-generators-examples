import { t, type UnwrapSchema } from 'elysia'
import { OnFailureSchema, OnSuccessSchema } from '../../components/schemas'

export const _20190925Model = {
  GetFunctionEventInvokeConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  GetFunctionEventInvokeConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  GetFunctionEventInvokeConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFunctionEventInvokeConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  PutFunctionEventInvokeConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  PutFunctionEventInvokeConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFunctionEventInvokeConfigBody: t.Object({
    MaximumRetryAttempts: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2,
        description: 'The maximum number of times to retry when the function returns an error.',
      }),
    ),
    MaximumEventAgeInSeconds: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 21600,
        description: 'The maximum age of a request that Lambda sends to a function for processing.',
      }),
    ),
    DestinationConfig: t.Optional(
      t.Object(
        {
          OnSuccess: t.Optional(t.Intersect([OnSuccessSchema, t.Unknown()])),
          OnFailure: t.Optional(t.Intersect([OnFailureSchema, t.Unknown()])),
        },
        {
          description:
            'A configuration object that specifies the destination of an event after Lambda processes it.',
        },
      ),
    ),
  }),
  UpdateFunctionEventInvokeConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  UpdateFunctionEventInvokeConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  UpdateFunctionEventInvokeConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFunctionEventInvokeConfigBody: t.Object({
    MaximumRetryAttempts: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2,
        description: 'The maximum number of times to retry when the function returns an error.',
      }),
    ),
    MaximumEventAgeInSeconds: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 21600,
        description: 'The maximum age of a request that Lambda sends to a function for processing.',
      }),
    ),
    DestinationConfig: t.Optional(
      t.Object(
        {
          OnSuccess: t.Optional(t.Intersect([OnSuccessSchema, t.Unknown()])),
          OnFailure: t.Optional(t.Intersect([OnFailureSchema, t.Unknown()])),
        },
        {
          description:
            'A configuration object that specifies the destination of an event after Lambda processes it.',
        },
      ),
    ),
  }),
  DeleteFunctionEventInvokeConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  DeleteFunctionEventInvokeConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
    ),
  }),
  DeleteFunctionEventInvokeConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFunctionEventInvokeConfigsParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  ListFunctionEventInvokeConfigsQuery: t.Object({
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListFunctionEventInvokeConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type _20190925Model = {
  [k in keyof typeof _20190925Model]: UnwrapSchema<(typeof _20190925Model)[k]>
}
