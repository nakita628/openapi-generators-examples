import { t, type UnwrapSchema } from 'elysia'
import {
  AllowCredentialsSchema,
  AllowMethodsListSchema,
  AllowOriginsListSchema,
  HeadersListSchema,
  MaxAgeSchema,
} from '../../components/schemas'

export const _20211031Model = {
  GetFunctionUrlConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  GetFunctionUrlConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({
        pattern: '(^\\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))',
        minLength: 1,
        maxLength: 128,
      }),
    ),
  }),
  GetFunctionUrlConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFunctionUrlConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  UpdateFunctionUrlConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({
        pattern: '(^\\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))',
        minLength: 1,
        maxLength: 128,
      }),
    ),
  }),
  UpdateFunctionUrlConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFunctionUrlConfigBody: t.Object({
    AuthType: t.Optional(
      t.UnionEnum(['NONE', 'AWS_IAM'], {
        description:
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        default: undefined,
      }),
    ),
    Cors: t.Optional(
      t.Object(
        {
          AllowCredentials: t.Optional(t.Intersect([AllowCredentialsSchema, t.Unknown()])),
          AllowHeaders: t.Optional(t.Intersect([HeadersListSchema, t.Unknown()])),
          AllowMethods: t.Optional(t.Intersect([AllowMethodsListSchema, t.Unknown()])),
          AllowOrigins: t.Optional(t.Intersect([AllowOriginsListSchema, t.Unknown()])),
          ExposeHeaders: t.Optional(t.Intersect([HeadersListSchema, t.Unknown()])),
          MaxAge: t.Optional(t.Intersect([MaxAgeSchema, t.Unknown()])),
        },
        {
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
        },
      ),
    ),
    InvokeMode: t.Optional(
      t.UnionEnum(['BUFFERED', 'RESPONSE_STREAM'], {
        description:
          '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        default: undefined,
      }),
    ),
  }),
  CreateFunctionUrlConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  CreateFunctionUrlConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({
        pattern: '(^\\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))',
        minLength: 1,
        maxLength: 128,
      }),
    ),
  }),
  CreateFunctionUrlConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFunctionUrlConfigBody: t.Object({
    AuthType: t.UnionEnum(['NONE', 'AWS_IAM'], {
      description:
        'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
      default: undefined,
    }),
    Cors: t.Optional(
      t.Object(
        {
          AllowCredentials: t.Optional(t.Intersect([AllowCredentialsSchema, t.Unknown()])),
          AllowHeaders: t.Optional(t.Intersect([HeadersListSchema, t.Unknown()])),
          AllowMethods: t.Optional(t.Intersect([AllowMethodsListSchema, t.Unknown()])),
          AllowOrigins: t.Optional(t.Intersect([AllowOriginsListSchema, t.Unknown()])),
          ExposeHeaders: t.Optional(t.Intersect([HeadersListSchema, t.Unknown()])),
          MaxAge: t.Optional(t.Intersect([MaxAgeSchema, t.Unknown()])),
        },
        {
          description:
            'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
        },
      ),
    ),
    InvokeMode: t.Optional(
      t.UnionEnum(['BUFFERED', 'RESPONSE_STREAM'], {
        description:
          '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        default: undefined,
      }),
    ),
  }),
  DeleteFunctionUrlConfigParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  DeleteFunctionUrlConfigQuery: t.Object({
    Qualifier: t.Optional(
      t.String({
        pattern: '(^\\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))',
        minLength: 1,
        maxLength: 128,
      }),
    ),
  }),
  DeleteFunctionUrlConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListFunctionUrlConfigsParams: t.Object({
    FunctionName: t.String({
      pattern:
        '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
      minLength: 1,
      maxLength: 140,
    }),
  }),
  ListFunctionUrlConfigsQuery: t.Object({
    Marker: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListFunctionUrlConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type _20211031Model = {
  [k in keyof typeof _20211031Model]: UnwrapSchema<(typeof _20211031Model)[k]>
}
