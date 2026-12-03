import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllowCredentialsSchema,
  AllowMethodsListSchema,
  AllowOriginsListSchema,
  CreateFunctionUrlConfigResponseSchema,
  GetFunctionUrlConfigResponseSchema,
  HeadersListSchema,
  ListFunctionUrlConfigsResponseSchema,
  MaxAgeSchema,
  UpdateFunctionUrlConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20211031Router = t.router({
  get20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetFunctionUrlConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'AuthType?': type("'NONE' | 'AWS_IAM'").describe(
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        ),
        'Cors?': type({
          'AllowCredentials?': type(AllowCredentialsSchema).and(
            type('unknown').describe(
              'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
            ),
          ),
          'AllowHeaders?': type(HeadersListSchema).and(
            type('unknown').describe(
              'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
            ),
          ),
          'AllowMethods?': type(AllowMethodsListSchema).and(
            type('unknown').describe(
              'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
            ),
          ),
          'AllowOrigins?': type(AllowOriginsListSchema).and(
            type('unknown').describe(
              '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
            ),
          ),
          'ExposeHeaders?': type(HeadersListSchema).and(
            type('unknown').describe(
              'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
            ),
          ),
          'MaxAge?': type(MaxAgeSchema).and(
            type('unknown').describe(
              "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
            ),
          ),
        }).describe(
          'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
        ),
        'InvokeMode?': type("'BUFFERED' | 'RESPONSE_STREAM'").describe(
          '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        ),
      }),
    )
    .output(UpdateFunctionUrlConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        AuthType: type("'NONE' | 'AWS_IAM'").describe(
          'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
        ),
        'Cors?': type({
          'AllowCredentials?': type(AllowCredentialsSchema).and(
            type('unknown').describe(
              'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
            ),
          ),
          'AllowHeaders?': type(HeadersListSchema).and(
            type('unknown').describe(
              'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
            ),
          ),
          'AllowMethods?': type(AllowMethodsListSchema).and(
            type('unknown').describe(
              'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
            ),
          ),
          'AllowOrigins?': type(AllowOriginsListSchema).and(
            type('unknown').describe(
              '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
            ),
          ),
          'ExposeHeaders?': type(HeadersListSchema).and(
            type('unknown').describe(
              'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
            ),
          ),
          'MaxAge?': type(MaxAgeSchema).and(
            type('unknown').describe(
              "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
            ),
          ),
        }).describe(
          'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
        ),
        'InvokeMode?': type("'BUFFERED' | 'RESPONSE_STREAM'").describe(
          '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
        ),
      }),
    )
    .output(CreateFunctionUrlConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20211031FunctionsFunctionNameUrl: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20211031FunctionsFunctionNameUrls: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Marker?': 'string',
        'MaxItems?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(ListFunctionUrlConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
