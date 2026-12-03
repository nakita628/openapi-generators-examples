import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateApiResponseSchema,
  BooleanSchema,
  CorsHeaderListSchema,
  CorsMethodListSchema,
  CorsOriginListSchema,
  IntegerWithLengthBetweenMinus1And86400Schema,
  StringWithLengthBetween1And1600Schema,
  NotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  CreateApiMappingResponseSchema,
  CreateAuthorizerResponseSchema,
  StringSchema,
  ListOfStringSchema,
  UriWithLengthBetween1And2048Schema,
  CreateDeploymentResponseSchema,
  CreateDomainNameResponseSchema,
  DomainNameConfigurationSchema,
  StringWithLengthBetween1And64Schema,
  AccessDeniedExceptionSchema,
  CreateIntegrationResultSchema,
  StringWithLengthBetween1And512Schema,
  StringWithLengthBetween0And32KSchema,
  IntegrationParametersSchema,
  CreateIntegrationResponseResponseSchema,
  CreateModelResponseSchema,
  CreateRouteResultSchema,
  StringWithLengthBetween1And128Schema,
  ParameterConstraintsSchema,
  CreateRouteResponseResponseSchema,
  CreateStageResponseSchema,
  ArnSchema,
  StringWithLengthBetween1And1024Schema,
  LoggingLevelSchema,
  IntegerSchema,
  DoubleSchema,
  RouteSettingsSchema,
  StringWithLengthBetween0And2048Schema,
  CreateVpcLinkResponseSchema,
  DeleteVpcLinkResponseSchema,
  ExportApiResponseSchema,
  GetApiResponseSchema,
  GetApiMappingResponseSchema,
  GetApiMappingsResponseSchema,
  GetApisResponseSchema,
  GetAuthorizerResponseSchema,
  GetAuthorizersResponseSchema,
  GetDeploymentResponseSchema,
  GetDeploymentsResponseSchema,
  GetDomainNameResponseSchema,
  GetDomainNamesResponseSchema,
  GetIntegrationResultSchema,
  GetIntegrationResponseResponseSchema,
  GetIntegrationResponsesResponseSchema,
  GetIntegrationsResponseSchema,
  GetModelResponseSchema,
  GetModelTemplateResponseSchema,
  GetModelsResponseSchema,
  GetRouteResultSchema,
  GetRouteResponseResponseSchema,
  GetRouteResponsesResponseSchema,
  GetRoutesResponseSchema,
  GetStageResponseSchema,
  GetStagesResponseSchema,
  GetTagsResponseSchema,
  GetVpcLinkResponseSchema,
  GetVpcLinksResponseSchema,
  ImportApiResponseSchema,
  ReimportApiResponseSchema,
  TagResourceResponseSchema,
  UpdateApiResponseSchema,
  UpdateApiMappingResponseSchema,
  UpdateAuthorizerResponseSchema,
  UpdateDeploymentResponseSchema,
  UpdateDomainNameResponseSchema,
  UpdateIntegrationResultSchema,
  UpdateIntegrationResponseResponseSchema,
  UpdateModelResponseSchema,
  UpdateRouteResultSchema,
  UpdateRouteResponseResponseSchema,
  UpdateStageResponseSchema,
  UpdateVpcLinkResponseSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/apis',
    describeRoute({
      operationId: 'GetApis',
      description: 'Gets a collection of Api resources.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApisResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/apis',
    describeRoute({
      operationId: 'ImportApi',
      description: 'Imports an API.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ImportApiResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        basepath: z.string().exactOptional(),
        failOnWarnings: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        body: z
          .string()
          .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis',
    describeRoute({
      operationId: 'CreateApi',
      description: 'Creates an Api resource.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateApiResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        apiKeySelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        corsConfiguration: z
          .object({
            AllowCredentials: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowMethods: z
              .intersection(
                CorsMethodListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowOrigins: z
              .intersection(
                CorsOriginListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            ExposeHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            MaxAge: z
              .intersection(
                IntegerWithLengthBetweenMinus1And86400Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        disableSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        disableExecuteApiEndpoint: z
          .boolean()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
        protocolType: z
          .enum(['WEBSOCKET', 'HTTP'])
          .meta({ description: 'Represents a protocol type.' }),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        routeSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings',
    describeRoute({
      operationId: 'GetApiMappings',
      description: 'Gets API mappings.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApiMappingsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domainnames/:domainName/apimappings',
    describeRoute({
      operationId: 'CreateApiMapping',
      description: 'Creates an API mapping.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateApiMappingResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        apiId: z.string().meta({ description: 'The identifier.' }),
        apiMappingKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        stage: z.string().meta({ description: 'A string with a length between [1-128].' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers',
    describeRoute({
      operationId: 'GetAuthorizers',
      description: 'Gets the Authorizers for an API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetAuthorizersResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/authorizers',
    describeRoute({
      operationId: 'CreateAuthorizer',
      description: 'Creates an Authorizer for an API.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        authorizerCredentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        authorizerPayloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        authorizerResultTtlInSeconds: z
          .int()
          .min(0)
          .max(3600)
          .meta({ description: 'An integer with a value between [0-3600].' })
          .exactOptional(),
        authorizerType: z
          .enum(['REQUEST', 'JWT'])
          .meta({
            description:
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          }),
        authorizerUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        enableSimpleResponses: z
          .boolean()
          .meta({
            description:
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          })
          .exactOptional(),
        identitySource: z
          .array(StringSchema)
          .meta({
            description:
              'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          }),
        identityValidationExpression: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        jwtConfiguration: z
          .object({
            Audience: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            Issuer: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/deployments',
    describeRoute({
      operationId: 'GetDeployments',
      description: 'Gets the Deployments for an API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDeploymentsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/deployments',
    describeRoute({
      operationId: 'CreateDeployment',
      description: 'Creates a Deployment for an API.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDeploymentResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        stageName: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames',
    describeRoute({
      operationId: 'GetDomainNames',
      description: 'Gets the domain names for an AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDomainNamesResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/domainnames',
    describeRoute({
      operationId: 'CreateDomainName',
      description: 'Creates a domain name.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDomainNameResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        domainName: z.string().meta({ description: 'A string with a length between [1-512].' }),
        domainNameConfigurations: z
          .array(DomainNameConfigurationSchema)
          .meta({ description: 'The domain name configurations.' })
          .exactOptional(),
        mutualTlsAuthentication: z
          .object({
            TruststoreUri: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                  }),
              )
              .exactOptional(),
            TruststoreVersion: z
              .intersection(
                StringWithLengthBetween1And64Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The mutual TLS authentication configuration for a custom domain name.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations',
    describeRoute({
      operationId: 'GetIntegrations',
      description: 'Gets the Integrations for an API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetIntegrationsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/integrations',
    describeRoute({
      operationId: 'CreateIntegration',
      description: 'Creates an Integration.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateIntegrationResultSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        connectionId: z
          .string()
          .meta({ description: 'A string with a length between [1-1024].' })
          .exactOptional(),
        connectionType: z
          .enum(['INTERNET', 'VPC_LINK'])
          .meta({ description: 'Represents a connection type.' })
          .exactOptional(),
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        integrationMethod: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        integrationSubtype: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        integrationType: z
          .enum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
          .meta({ description: 'Represents an API method integration type.' }),
        integrationUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        passthroughBehavior: z
          .enum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'])
          .meta({
            description:
              'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        payloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        requestTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), IntegrationParametersSchema)
          .meta({
            description:
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        timeoutInMillis: z
          .int()
          .min(50)
          .max(30000)
          .meta({ description: 'An integer with a value between [50-30000].' })
          .exactOptional(),
        tlsConfig: z
          .object({
            ServerNameToVerify: z
              .intersection(
                StringWithLengthBetween1And512Schema,
                z
                  .any()
                  .meta({
                    description:
                      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    describeRoute({
      operationId: 'GetIntegrationResponses',
      description: 'Gets the IntegrationResponses for an Integration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetIntegrationResponsesResponseSchema) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    describeRoute({
      operationId: 'CreateIntegrationResponse',
      description: 'Creates an IntegrationResponses.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateIntegrationResponseResponseSchema) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        integrationResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
        responseParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        responseTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models',
    describeRoute({
      operationId: 'GetModels',
      description: 'Gets the Models for an API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetModelsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/models',
    describeRoute({
      operationId: 'CreateModel',
      description: 'Creates a Model for an API.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateModelResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        contentType: z
          .string()
          .meta({ description: 'A string with a length between [1-256].' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
        schema: z.string().meta({ description: 'A string with a length between [0-32768].' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes',
    describeRoute({
      operationId: 'GetRoutes',
      description: 'Gets the Routes for an API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetRoutesResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/routes',
    describeRoute({
      operationId: 'CreateRoute',
      description: 'Creates a Route for an API.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateRouteResultSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        apiKeyRequired: z
          .boolean()
          .meta({
            description:
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        authorizationScopes: z
          .array(StringWithLengthBetween1And64Schema)
          .meta({
            description:
              'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          })
          .exactOptional(),
        authorizationType: z
          .enum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'])
          .meta({
            description:
              'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          })
          .exactOptional(),
        authorizerId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        operationName: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
        routeResponseSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    describeRoute({
      operationId: 'GetRouteResponses',
      description: 'Gets the RouteResponses for a Route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetRouteResponsesResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/routes/:routeId/routeresponses',
    describeRoute({
      operationId: 'CreateRouteResponse',
      description: 'Creates a RouteResponse for a Route.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateRouteResponseResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        responseModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/stages',
    describeRoute({
      operationId: 'GetStages',
      description: 'Gets the Stages for an API.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetStagesResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/apis/:apiId/stages',
    describeRoute({
      operationId: 'CreateStage',
      description: 'Creates a Stage for an API.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateStageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accessLogSettings: z
          .object({
            DestinationArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the CloudWatch Logs log group to receive access logs.',
                  }),
              )
              .exactOptional(),
            Format: z
              .intersection(
                StringWithLengthBetween1And1024Schema,
                z
                  .any()
                  .meta({
                    description:
                      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings for logging access in a stage.' })
          .exactOptional(),
        autoDeploy: z
          .boolean()
          .meta({
            description:
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          })
          .exactOptional(),
        clientCertificateId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        defaultRouteSettings: z
          .object({
            DataTraceEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            DetailedMetricsEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether detailed metrics are enabled.' }),
              )
              .exactOptional(),
            LoggingLevel: z
              .intersection(
                LoggingLevelSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            ThrottlingBurstLimit: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'Specifies the throttling burst limit.' }),
              )
              .exactOptional(),
            ThrottlingRateLimit: z
              .intersection(
                DoubleSchema,
                z.any().meta({ description: 'Specifies the throttling rate limit.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents a collection of route settings.' })
          .exactOptional(),
        deploymentId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        routeSettings: z
          .record(z.string(), RouteSettingsSchema)
          .meta({ description: 'The route settings map.' })
          .exactOptional(),
        stageName: z.string().meta({ description: 'A string with a length between [1-128].' }),
        stageVariables: z
          .record(z.string(), StringWithLengthBetween0And2048Schema)
          .meta({ description: 'The stage variable map.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks',
    describeRoute({
      operationId: 'GetVpcLinks',
      description: 'Gets a collection of VPC links.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetVpcLinksResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/vpclinks',
    describeRoute({
      operationId: 'CreateVpcLink',
      description: 'Creates a VPC link.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateVpcLinkResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'A string with a length between [1-128].' }),
        securityGroupIds: z
          .array(StringSchema)
          .meta({ description: 'A list of security group IDs for the VPC link.' })
          .exactOptional(),
        subnetIds: z
          .array(StringSchema)
          .meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/accesslogsettings',
    describeRoute({
      operationId: 'DeleteAccessLogSettings',
      description:
        'Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its AccessLogSettings.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId',
    describeRoute({
      operationId: 'GetApi',
      description: 'Gets an Api resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApiResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/apis/:apiId',
    describeRoute({
      operationId: 'ReimportApi',
      description: 'Puts an Api resource.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ReimportApiResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'query',
      z.object({
        basepath: z.string().exactOptional(),
        failOnWarnings: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        body: z
          .string()
          .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId',
    describeRoute({
      operationId: 'DeleteApi',
      description: 'Deletes an Api resource.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId',
    describeRoute({
      operationId: 'UpdateApi',
      description: 'Updates an Api resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateApiResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        apiKeySelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        corsConfiguration: z
          .object({
            AllowCredentials: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowMethods: z
              .intersection(
                CorsMethodListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            AllowOrigins: z
              .intersection(
                CorsOriginListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            ExposeHeaders: z
              .intersection(
                CorsHeaderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            MaxAge: z
              .intersection(
                IntegerWithLengthBetweenMinus1And86400Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        disableSchemaValidation: z
          .boolean()
          .meta({
            description:
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        disableExecuteApiEndpoint: z
          .boolean()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        routeSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    describeRoute({
      operationId: 'GetApiMapping',
      description: 'Gets an API mapping.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetApiMappingResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiMappingId: z.string(), domainName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    describeRoute({
      operationId: 'DeleteApiMapping',
      description: 'Deletes an API mapping.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiMappingId: z.string(), domainName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    describeRoute({
      operationId: 'UpdateApiMapping',
      description: 'The API mapping.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateApiMappingResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiMappingId: z.string(), domainName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        apiId: z.string().meta({ description: 'The identifier.' }),
        apiMappingKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        stage: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    describeRoute({
      operationId: 'GetAuthorizer',
      description: 'Gets an Authorizer.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), authorizerId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    describeRoute({
      operationId: 'DeleteAuthorizer',
      description: 'Deletes an Authorizer.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), authorizerId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/authorizers/:authorizerId',
    describeRoute({
      operationId: 'UpdateAuthorizer',
      description: 'Updates an Authorizer.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateAuthorizerResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), authorizerId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        authorizerCredentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        authorizerPayloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        authorizerResultTtlInSeconds: z
          .int()
          .min(0)
          .max(3600)
          .meta({ description: 'An integer with a value between [0-3600].' })
          .exactOptional(),
        authorizerType: z
          .enum(['REQUEST', 'JWT'])
          .meta({
            description:
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          })
          .exactOptional(),
        authorizerUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        enableSimpleResponses: z
          .boolean()
          .meta({
            description:
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          })
          .exactOptional(),
        identitySource: z
          .array(StringSchema)
          .meta({
            description:
              'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          })
          .exactOptional(),
        identityValidationExpression: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        jwtConfiguration: z
          .object({
            Audience: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
            Issuer: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/cors',
    describeRoute({
      operationId: 'DeleteCorsConfiguration',
      description: 'Deletes a CORS configuration.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/deployments/:deploymentId',
    describeRoute({
      operationId: 'GetDeployment',
      description: 'Gets a Deployment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDeploymentResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), deploymentId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/deployments/:deploymentId',
    describeRoute({
      operationId: 'DeleteDeployment',
      description: 'Deletes a Deployment.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), deploymentId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/deployments/:deploymentId',
    describeRoute({
      operationId: 'UpdateDeployment',
      description: 'Updates a Deployment.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDeploymentResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), deploymentId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/domainnames/:domainName',
    describeRoute({
      operationId: 'GetDomainName',
      description: 'Gets a domain name.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDomainNameResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/domainnames/:domainName',
    describeRoute({
      operationId: 'DeleteDomainName',
      description: 'Deletes a domain name.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/domainnames/:domainName',
    describeRoute({
      operationId: 'UpdateDomainName',
      description: 'Updates a domain name.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateDomainNameResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ domainName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        domainNameConfigurations: z
          .array(DomainNameConfigurationSchema)
          .meta({ description: 'The domain name configurations.' })
          .exactOptional(),
        mutualTlsAuthentication: z
          .object({
            TruststoreUri: z
              .intersection(
                UriWithLengthBetween1And2048Schema,
                z
                  .any()
                  .meta({
                    description:
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                  }),
              )
              .exactOptional(),
            TruststoreVersion: z
              .intersection(
                StringWithLengthBetween1And64Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The mutual TLS authentication configuration for a custom domain name.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId',
    describeRoute({
      operationId: 'GetIntegration',
      description: 'Gets an Integration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetIntegrationResultSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId',
    describeRoute({
      operationId: 'DeleteIntegration',
      description: 'Deletes an Integration.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId',
    describeRoute({
      operationId: 'UpdateIntegration',
      description: 'Updates an Integration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateIntegrationResultSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), integrationId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        connectionId: z
          .string()
          .meta({ description: 'A string with a length between [1-1024].' })
          .exactOptional(),
        connectionType: z
          .enum(['INTERNET', 'VPC_LINK'])
          .meta({ description: 'Represents a connection type.' })
          .exactOptional(),
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        credentialsArn: z
          .string()
          .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        integrationMethod: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        integrationSubtype: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        integrationType: z
          .enum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
          .meta({ description: 'Represents an API method integration type.' })
          .exactOptional(),
        integrationUri: z
          .string()
          .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
          .exactOptional(),
        passthroughBehavior: z
          .enum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'])
          .meta({
            description:
              'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        payloadFormatVersion: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        requestTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), IntegrationParametersSchema)
          .meta({
            description:
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        timeoutInMillis: z
          .int()
          .min(50)
          .max(30000)
          .meta({ description: 'An integer with a value between [50-30000].' })
          .exactOptional(),
        tlsConfig: z
          .object({
            ServerNameToVerify: z
              .intersection(
                StringWithLengthBetween1And512Schema,
                z
                  .any()
                  .meta({
                    description:
                      "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    describeRoute({
      operationId: 'GetIntegrationResponse',
      description: 'Gets an IntegrationResponses.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetIntegrationResponseResponseSchema) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    describeRoute({
      operationId: 'DeleteIntegrationResponse',
      description: 'Deletes an IntegrationResponses.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    describeRoute({
      operationId: 'UpdateIntegrationResponse',
      description: 'Updates an IntegrationResponses.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateIntegrationResponseResponseSchema) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        contentHandlingStrategy: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        integrationResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), StringWithLengthBetween1And512Schema)
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          })
          .exactOptional(),
        responseTemplates: z
          .record(z.string(), StringWithLengthBetween0And32KSchema)
          .meta({
            description:
              'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          })
          .exactOptional(),
        templateSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models/:modelId',
    describeRoute({
      operationId: 'GetModel',
      description: 'Gets a Model.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetModelResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/models/:modelId',
    describeRoute({
      operationId: 'DeleteModel',
      description: 'Deletes a Model.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/models/:modelId',
    describeRoute({
      operationId: 'UpdateModel',
      description: 'Updates a Model.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateModelResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        contentType: z
          .string()
          .meta({ description: 'A string with a length between [1-256].' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
        schema: z
          .string()
          .meta({ description: 'A string with a length between [0-32768].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId',
    describeRoute({
      operationId: 'GetRoute',
      description: 'Gets a Route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetRouteResultSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId',
    describeRoute({
      operationId: 'DeleteRoute',
      description: 'Deletes a Route.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/routes/:routeId',
    describeRoute({
      operationId: 'UpdateRoute',
      description: 'Updates a Route.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateRouteResultSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), routeId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        apiKeyRequired: z
          .boolean()
          .meta({
            description:
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          })
          .exactOptional(),
        authorizationScopes: z
          .array(StringWithLengthBetween1And64Schema)
          .meta({
            description:
              'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          })
          .exactOptional(),
        authorizationType: z
          .enum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'])
          .meta({
            description:
              'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          })
          .exactOptional(),
        authorizerId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        operationName: z
          .string()
          .meta({ description: 'A string with a length between [1-64].' })
          .exactOptional(),
        requestModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
        routeResponseSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        target: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/requestparameters/:requestParameterKey',
    describeRoute({
      operationId: 'DeleteRouteRequestParameter',
      description: 'Deletes a route request parameter.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), requestParameterKey: z.string(), routeId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    describeRoute({
      operationId: 'GetRouteResponse',
      description: 'Gets a RouteResponse.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetRouteResponseResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    describeRoute({
      operationId: 'DeleteRouteResponse',
      description: 'Deletes a RouteResponse.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    describeRoute({
      operationId: 'UpdateRouteResponse',
      description: 'Updates a RouteResponse.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateRouteResponseResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        modelSelectionExpression: z
          .string()
          .meta({
            description:
              'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          })
          .exactOptional(),
        responseModels: z
          .record(z.string(), StringWithLengthBetween1And128Schema)
          .meta({ description: 'The route models.' })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), ParameterConstraintsSchema)
          .meta({ description: 'The route parameters.' })
          .exactOptional(),
        routeResponseKey: z
          .string()
          .meta({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/routesettings/:routeKey',
    describeRoute({
      operationId: 'DeleteRouteSettings',
      description: 'Deletes the RouteSettings for a stage.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ apiId: z.string(), routeKey: z.string(), stageName: z.string() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/stages/:stageName',
    describeRoute({
      operationId: 'GetStage',
      description: 'Gets a Stage.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetStageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName',
    describeRoute({
      operationId: 'DeleteStage',
      description: 'Deletes a Stage.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/apis/:apiId/stages/:stageName',
    describeRoute({
      operationId: 'UpdateStage',
      description: 'Updates a Stage.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateStageResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accessLogSettings: z
          .object({
            DestinationArn: z
              .intersection(
                ArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the CloudWatch Logs log group to receive access logs.',
                  }),
              )
              .exactOptional(),
            Format: z
              .intersection(
                StringWithLengthBetween1And1024Schema,
                z
                  .any()
                  .meta({
                    description:
                      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings for logging access in a stage.' })
          .exactOptional(),
        autoDeploy: z
          .boolean()
          .meta({
            description:
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          })
          .exactOptional(),
        clientCertificateId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        defaultRouteSettings: z
          .object({
            DataTraceEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            DetailedMetricsEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether detailed metrics are enabled.' }),
              )
              .exactOptional(),
            LoggingLevel: z
              .intersection(
                LoggingLevelSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  }),
              )
              .exactOptional(),
            ThrottlingBurstLimit: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'Specifies the throttling burst limit.' }),
              )
              .exactOptional(),
            ThrottlingRateLimit: z
              .intersection(
                DoubleSchema,
                z.any().meta({ description: 'Specifies the throttling rate limit.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents a collection of route settings.' })
          .exactOptional(),
        deploymentId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A string with a length between [0-1024].' })
          .exactOptional(),
        routeSettings: z
          .record(z.string(), RouteSettingsSchema)
          .meta({ description: 'The route settings map.' })
          .exactOptional(),
        stageVariables: z
          .record(z.string(), StringWithLengthBetween0And2048Schema)
          .meta({ description: 'The stage variable map.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/vpclinks/:vpcLinkId',
    describeRoute({
      operationId: 'GetVpcLink',
      description: 'Gets a VPC link.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetVpcLinkResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ vpcLinkId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/vpclinks/:vpcLinkId',
    describeRoute({
      operationId: 'DeleteVpcLink',
      description: 'Deletes a VPC link.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteVpcLinkResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ vpcLinkId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/vpclinks/:vpcLinkId',
    describeRoute({
      operationId: 'UpdateVpcLink',
      description: 'Updates a VPC link.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateVpcLinkResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ vpcLinkId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'A string with a length between [1-128].' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/exports/:specification#outputType',
    describeRoute({
      operationId: 'ExportApi',
      description: '',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ExportApiResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), specification: z.string() })),
    validator(
      'query',
      z.object({
        exportVersion: z.string().exactOptional(),
        includeExtensions: z.stringbool().exactOptional(),
        outputType: z.string(),
        stageName: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/cache/authorizers',
    describeRoute({
      operationId: 'ResetAuthorizersCache',
      description: 'Resets all authorizer cache entries on a stage. Supported only for HTTP APIs.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), stageName: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/apis/:apiId/models/:modelId/template',
    describeRoute({
      operationId: 'GetModelTemplate',
      description: 'Gets a model template.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetModelTemplateResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ apiId: z.string(), modelId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tags/:resource-arn',
    describeRoute({
      operationId: 'GetTags',
      description: 'Gets a collection of Tag resources.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetTagsResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'resource-arn': z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tags/:resource-arn',
    describeRoute({
      operationId: 'TagResource',
      description: 'Creates a new Tag resource to represent a tag.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'resource-arn': z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringWithLengthBetween1And1600Schema)
          .meta({ description: 'Represents a collection of tags associated with the resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/tags/:resource-arn#tagKeys',
    describeRoute({
      operationId: 'UntagResource',
      description: 'Deletes a Tag.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ 'resource-arn': z.string() })),
    validator(
      'query',
      z.object({
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
