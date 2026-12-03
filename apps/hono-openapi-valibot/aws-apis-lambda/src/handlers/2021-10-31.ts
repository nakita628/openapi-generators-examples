import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceConflictExceptionSchema,
  TooManyRequestsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  CreateFunctionUrlConfigResponseSchema,
  AllowCredentialsSchema,
  HeadersListSchema,
  AllowMethodsListSchema,
  AllowOriginsListSchema,
  MaxAgeSchema,
  GetFunctionUrlConfigResponseSchema,
  ListFunctionUrlConfigsResponseSchema,
  UpdateFunctionUrlConfigResponseSchema,
} from '../components'

export const _20211031Handler = new Hono()
  .get(
    '/2021-10-31/functions/:FunctionName/url',
    describeRoute({
      operationId: 'GetFunctionUrlConfig',
      description: 'Returns details about a Lambda function URL.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetFunctionUrlConfigResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2021-10-31/functions/:FunctionName/url',
    describeRoute({
      operationId: 'UpdateFunctionUrlConfig',
      description: 'Updates the configuration for a Lambda function URL.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateFunctionUrlConfigResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    validator(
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
    validator(
      'json',
      v.partial(
        v.object({
          AuthType: v.pipe(
            v.picklist(['NONE', 'AWS_IAM']),
            v.description(
              'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
            ),
          ),
          Cors: v.pipe(
            v.partial(
              v.object({
                AllowCredentials: v.intersect([
                  AllowCredentialsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
                    ),
                  ),
                ]),
                AllowHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                AllowMethods: v.intersect([
                  AllowMethodsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
                    ),
                  ),
                ]),
                AllowOrigins: v.intersect([
                  AllowOriginsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
                    ),
                  ),
                ]),
                ExposeHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                MaxAge: v.intersect([
                  MaxAgeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
            ),
          ),
          InvokeMode: v.pipe(
            v.picklist(['BUFFERED', 'RESPONSE_STREAM']),
            v.description(
              '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2021-10-31/functions/:FunctionName/url',
    describeRoute({
      operationId: 'CreateFunctionUrlConfig',
      description:
        'Creates a Lambda function URL with the specified configuration parameters. A function URL is a dedicated HTTP(S) endpoint that you can use to invoke your function.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateFunctionUrlConfigResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    validator(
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
    validator(
      'json',
      v.object({
        AuthType: v.pipe(
          v.picklist(['NONE', 'AWS_IAM']),
          v.description(
            'The type of authentication that your function URL uses. Set to <code>AWS_IAM</code> if you want to restrict access to authenticated users only. Set to <code>NONE</code> if you want to bypass IAM authentication to create a public endpoint. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html">Security and auth model for Lambda function URLs</a>.',
          ),
        ),
        Cors: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AllowCredentials: v.intersect([
                  AllowCredentialsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Whether to allow cookies or other credentials in requests to your function URL. The default is <code>false</code>.',
                    ),
                  ),
                ]),
                AllowHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers that origins can include in requests to your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                AllowMethods: v.intersect([
                  AllowMethodsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP methods that are allowed when calling your function URL. For example: <code>GET</code>, <code>POST</code>, <code>DELETE</code>, or the wildcard character (<code>*</code>).',
                    ),
                  ),
                ]),
                AllowOrigins: v.intersect([
                  AllowOriginsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The origins that can access your function URL. You can list any number of specific origins, separated by a comma. For example: <code>https://www.example.com</code>, <code>http://localhost:60905</code>.</p> <p>Alternatively, you can grant access to all origins using the wildcard character (<code>*</code>).</p>',
                    ),
                  ),
                ]),
                ExposeHeaders: v.intersect([
                  HeadersListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The HTTP headers in your function response that you want to expose to origins that call your function URL. For example: <code>Date</code>, <code>Keep-Alive</code>, <code>X-Custom-Header</code>.',
                    ),
                  ),
                ]),
                MaxAge: v.intersect([
                  MaxAgeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The maximum amount of time, in seconds, that web browsers can cache results of a preflight request. By default, this is set to <code>0</code>, which means that the browser doesn't cache results.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">cross-origin resource sharing (CORS)</a> settings for your Lambda function URL. Use CORS to grant access to your function URL from any origin. You can also use CORS to control access for specific HTTP headers and methods in requests to your function URL.',
            ),
          ),
        ),
        InvokeMode: v.optional(
          v.pipe(
            v.picklist(['BUFFERED', 'RESPONSE_STREAM']),
            v.description(
              '<p>Use one of the following options:</p> <ul> <li> <p> <code>BUFFERED</code> – This is the default option. Lambda invokes your function using the <code>Invoke</code> API operation. Invocation results are available when the payload is complete. The maximum payload size is 6 MB.</p> </li> <li> <p> <code>RESPONSE_STREAM</code> – Your function streams payload results as they become available. Lambda invokes your function using the <code>InvokeWithResponseStream</code> API operation. The maximum response payload size is 20 MB, however, you can <a href="https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html">request a quota increase</a>.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2021-10-31/functions/:FunctionName/url',
    describeRoute({
      operationId: 'DeleteFunctionUrlConfig',
      description:
        "Deletes a Lambda function URL. When you delete a function URL, you can't recover it. Creating a new function URL results in a different URL address.",
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ResourceConflictException',
          content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Qualifier: v.pipe(
            v.string(),
            v.regex(/(^\$LATEST$)|((?!^[0-9]+$)([a-zA-Z0-9-_]+))/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2021-10-31/functions/:FunctionName/urls',
    describeRoute({
      operationId: 'ListFunctionUrlConfigs',
      description: 'Returns a list of Lambda function URLs for the specified function.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListFunctionUrlConfigsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        FunctionName: v.pipe(
          v.string(),
          v.regex(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(140),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Marker: v.string(),
          MaxItems: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
