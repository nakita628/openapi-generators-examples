import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v2Handler = new Hono()
  .get(
    '/v2/apis',
    describeRoute({
      operationId: 'GetApis',
      description: 'Gets a collection of Api resources.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetApisResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportApiResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          basepath: Type.Optional(Type.String()),
          failOnWarnings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          body: Type.String({
            description: 'The OpenAPI definition. Supported only for HTTP APIs.',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateApiResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          apiKeySelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          corsConfiguration: Type.Optional(
            Type.Object(
              {
                AllowCredentials: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                AllowHeaders: Type.Optional(
                  Type.Intersect([
                    CorsHeaderListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                AllowMethods: Type.Optional(
                  Type.Intersect([
                    CorsMethodListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                AllowOrigins: Type.Optional(
                  Type.Intersect([
                    CorsOriginListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                ExposeHeaders: Type.Optional(
                  Type.Intersect([
                    CorsHeaderListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                MaxAge: Type.Optional(
                  Type.Intersect([
                    IntegerWithLengthBetweenMinus1And86400Schema,
                    Type.Any({
                      description:
                        'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
              },
            ),
          ),
          credentialsArn: Type.Optional(
            Type.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          disableSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
            }),
          ),
          disableExecuteApiEndpoint: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
            }),
          ),
          name: Type.String({ description: 'A string with a length between [1-128].' }),
          protocolType: Type.Union([Type.Literal('WEBSOCKET'), Type.Literal('HTTP')], {
            description: 'Represents a protocol type.',
          }),
          routeKey: Type.Optional(
            Type.String({
              description:
                'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            }),
          ),
          routeSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And1600Schema, {
              description: 'Represents a collection of tags associated with the resource.',
            }),
          ),
          target: Type.Optional(
            Type.String({
              description: 'A string representation of a URI with a length between [1-2048].',
            }),
          ),
          version: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetApiMappingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateApiMappingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String({ description: 'The identifier.' }),
          apiMappingKey: Type.Optional(
            Type.String({
              description:
                'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            }),
          ),
          stage: Type.String({ description: 'A string with a length between [1-128].' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAuthorizersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAuthorizerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authorizerCredentialsArn: Type.Optional(
            Type.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
          ),
          authorizerPayloadFormatVersion: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          authorizerResultTtlInSeconds: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 3600,
              description: 'An integer with a value between [0-3600].',
            }),
          ),
          authorizerType: Type.Union([Type.Literal('REQUEST'), Type.Literal('JWT')], {
            description:
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          }),
          authorizerUri: Type.Optional(
            Type.String({
              description: 'A string representation of a URI with a length between [1-2048].',
            }),
          ),
          enableSimpleResponses: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
            }),
          ),
          identitySource: Type.Array(StringSchema, {
            description:
              'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          }),
          identityValidationExpression: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          jwtConfiguration: Type.Optional(
            Type.Object(
              {
                Audience: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                Issuer: Type.Optional(
                  Type.Intersect([
                    UriWithLengthBetween1And2048Schema,
                    Type.Any({
                      description:
                        'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
              },
            ),
          ),
          name: Type.String({ description: 'A string with a length between [1-128].' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDeploymentsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDeploymentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          stageName: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDomainNamesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDomainNameResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.String({ description: 'A string with a length between [1-512].' }),
          domainNameConfigurations: Type.Optional(
            Type.Array(DomainNameConfigurationSchema, {
              description: 'The domain name configurations.',
            }),
          ),
          mutualTlsAuthentication: Type.Optional(
            Type.Object(
              {
                TruststoreUri: Type.Optional(
                  Type.Intersect([
                    UriWithLengthBetween1And2048Schema,
                    Type.Any({
                      description:
                        'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                    }),
                  ]),
                ),
                TruststoreVersion: Type.Optional(
                  Type.Intersect([
                    StringWithLengthBetween1And64Schema,
                    Type.Any({
                      description:
                        'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The mutual TLS authentication configuration for a custom domain name.',
              },
            ),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And1600Schema, {
              description: 'Represents a collection of tags associated with the resource.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIntegrationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateIntegrationResultSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          connectionId: Type.Optional(
            Type.String({ description: 'A string with a length between [1-1024].' }),
          ),
          connectionType: Type.Optional(
            Type.Union([Type.Literal('INTERNET'), Type.Literal('VPC_LINK')], {
              description: 'Represents a connection type.',
            }),
          ),
          contentHandlingStrategy: Type.Optional(
            Type.Union([Type.Literal('CONVERT_TO_BINARY'), Type.Literal('CONVERT_TO_TEXT')], {
              description:
                'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            }),
          ),
          credentialsArn: Type.Optional(
            Type.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          integrationMethod: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          integrationSubtype: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
          integrationType: Type.Union(
            [
              Type.Literal('AWS'),
              Type.Literal('HTTP'),
              Type.Literal('MOCK'),
              Type.Literal('HTTP_PROXY'),
              Type.Literal('AWS_PROXY'),
            ],
            { description: 'Represents an API method integration type.' },
          ),
          integrationUri: Type.Optional(
            Type.String({
              description: 'A string representation of a URI with a length between [1-2048].',
            }),
          ),
          passthroughBehavior: Type.Optional(
            Type.Union(
              [
                Type.Literal('WHEN_NO_MATCH'),
                Type.Literal('NEVER'),
                Type.Literal('WHEN_NO_TEMPLATES'),
              ],
              {
                description:
                  'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
              },
            ),
          ),
          payloadFormatVersion: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          requestParameters: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And512Schema, {
              description:
                '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            }),
          ),
          requestTemplates: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween0And32KSchema, {
              description:
                'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            }),
          ),
          responseParameters: Type.Optional(
            Type.Record(Type.String(), IntegrationParametersSchema, {
              description:
                'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
            }),
          ),
          templateSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          timeoutInMillis: Type.Optional(
            Type.Integer({
              minimum: 50,
              maximum: 30000,
              description: 'An integer with a value between [50-30000].',
            }),
          ),
          tlsConfig: Type.Optional(
            Type.Object(
              {
                ServerNameToVerify: Type.Optional(
                  Type.Intersect([
                    StringWithLengthBetween1And512Schema,
                    Type.Any({
                      description:
                        "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
              },
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIntegrationResponsesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateIntegrationResponseResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          contentHandlingStrategy: Type.Optional(
            Type.Union([Type.Literal('CONVERT_TO_BINARY'), Type.Literal('CONVERT_TO_TEXT')], {
              description:
                'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            }),
          ),
          integrationResponseKey: Type.String({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
          responseParameters: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And512Schema, {
              description:
                '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            }),
          ),
          responseTemplates: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween0And32KSchema, {
              description:
                'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            }),
          ),
          templateSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetModelsResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateModelResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          contentType: Type.Optional(
            Type.String({ description: 'A string with a length between [1-256].' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          name: Type.String({ description: 'A string with a length between [1-128].' }),
          schema: Type.String({ description: 'A string with a length between [0-32768].' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetRoutesResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateRouteResultSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          apiKeyRequired: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
            }),
          ),
          authorizationScopes: Type.Optional(
            Type.Array(StringWithLengthBetween1And64Schema, {
              description:
                'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
            }),
          ),
          authorizationType: Type.Optional(
            Type.Union(
              [
                Type.Literal('NONE'),
                Type.Literal('AWS_IAM'),
                Type.Literal('CUSTOM'),
                Type.Literal('JWT'),
              ],
              {
                description:
                  'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
              },
            ),
          ),
          authorizerId: Type.Optional(Type.String({ description: 'The identifier.' })),
          modelSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          operationName: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          requestModels: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And128Schema, {
              description: 'The route models.',
            }),
          ),
          requestParameters: Type.Optional(
            Type.Record(Type.String(), ParameterConstraintsSchema, {
              description: 'The route parameters.',
            }),
          ),
          routeKey: Type.String({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
          routeResponseSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          target: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetRouteResponsesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), routeId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateRouteResponseResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), routeId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          modelSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          responseModels: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And128Schema, {
              description: 'The route models.',
            }),
          ),
          responseParameters: Type.Optional(
            Type.Record(Type.String(), ParameterConstraintsSchema, {
              description: 'The route parameters.',
            }),
          ),
          routeResponseKey: Type.String({
            description:
              'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetStagesResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateStageResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accessLogSettings: Type.Optional(
            Type.Object(
              {
                DestinationArn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description:
                        'The ARN of the CloudWatch Logs log group to receive access logs.',
                    }),
                  ]),
                ),
                Format: Type.Optional(
                  Type.Intersect([
                    StringWithLengthBetween1And1024Schema,
                    Type.Any({
                      description:
                        'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                    }),
                  ]),
                ),
              },
              { description: 'Settings for logging access in a stage.' },
            ),
          ),
          autoDeploy: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
            }),
          ),
          clientCertificateId: Type.Optional(Type.String({ description: 'The identifier.' })),
          defaultRouteSettings: Type.Optional(
            Type.Object(
              {
                DataTraceEnabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    }),
                  ]),
                ),
                DetailedMetricsEnabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'Specifies whether detailed metrics are enabled.' }),
                  ]),
                ),
                LoggingLevel: Type.Optional(
                  Type.Intersect([
                    LoggingLevelSchema,
                    Type.Any({
                      description:
                        'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    }),
                  ]),
                ),
                ThrottlingBurstLimit: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'Specifies the throttling burst limit.' }),
                  ]),
                ),
                ThrottlingRateLimit: Type.Optional(
                  Type.Intersect([
                    DoubleSchema,
                    Type.Any({ description: 'Specifies the throttling rate limit.' }),
                  ]),
                ),
              },
              { description: 'Represents a collection of route settings.' },
            ),
          ),
          deploymentId: Type.Optional(Type.String({ description: 'The identifier.' })),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          routeSettings: Type.Optional(
            Type.Record(Type.String(), RouteSettingsSchema, {
              description: 'The route settings map.',
            }),
          ),
          stageName: Type.String({ description: 'A string with a length between [1-128].' }),
          stageVariables: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween0And2048Schema, {
              description: 'The stage variable map.',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And1600Schema, {
              description: 'Represents a collection of tags associated with the resource.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetVpcLinksResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVpcLinkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'A string with a length between [1-128].' }),
          securityGroupIds: Type.Optional(
            Type.Array(StringSchema, {
              description: 'A list of security group IDs for the VPC link.',
            }),
          ),
          subnetIds: Type.Array(StringSchema, {
            description: 'A list of subnet IDs to include in the VPC link.',
          }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And1600Schema, {
              description: 'Represents a collection of tags associated with the resource.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), stageName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetApiResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReimportApiResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          basepath: Type.Optional(Type.String()),
          failOnWarnings: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          body: Type.String({
            description: 'The OpenAPI definition. Supported only for HTTP APIs.',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateApiResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          apiKeySelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          corsConfiguration: Type.Optional(
            Type.Object(
              {
                AllowCredentials: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                AllowHeaders: Type.Optional(
                  Type.Intersect([
                    CorsHeaderListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                AllowMethods: Type.Optional(
                  Type.Intersect([
                    CorsMethodListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                AllowOrigins: Type.Optional(
                  Type.Intersect([
                    CorsOriginListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                ExposeHeaders: Type.Optional(
                  Type.Intersect([
                    CorsHeaderListSchema,
                    Type.Any({
                      description:
                        'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                MaxAge: Type.Optional(
                  Type.Intersect([
                    IntegerWithLengthBetweenMinus1And86400Schema,
                    Type.Any({
                      description:
                        'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
              },
            ),
          ),
          credentialsArn: Type.Optional(
            Type.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          disableSchemaValidation: Type.Optional(
            Type.Boolean({
              description:
                'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
            }),
          ),
          disableExecuteApiEndpoint: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
          routeKey: Type.Optional(
            Type.String({
              description:
                'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            }),
          ),
          routeSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          target: Type.Optional(
            Type.String({
              description: 'A string representation of a URI with a length between [1-2048].',
            }),
          ),
          version: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetApiMappingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiMappingId: Type.String(), domainName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiMappingId: Type.String(), domainName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateApiMappingResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiMappingId: Type.String(), domainName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String({ description: 'The identifier.' }),
          apiMappingKey: Type.Optional(
            Type.String({
              description:
                'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            }),
          ),
          stage: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAuthorizerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), authorizerId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), authorizerId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAuthorizerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), authorizerId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authorizerCredentialsArn: Type.Optional(
            Type.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
          ),
          authorizerPayloadFormatVersion: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          authorizerResultTtlInSeconds: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 3600,
              description: 'An integer with a value between [0-3600].',
            }),
          ),
          authorizerType: Type.Optional(
            Type.Union([Type.Literal('REQUEST'), Type.Literal('JWT')], {
              description:
                'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
            }),
          ),
          authorizerUri: Type.Optional(
            Type.String({
              description: 'A string representation of a URI with a length between [1-2048].',
            }),
          ),
          enableSimpleResponses: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
            }),
          ),
          identitySource: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
            }),
          ),
          identityValidationExpression: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          jwtConfiguration: Type.Optional(
            Type.Object(
              {
                Audience: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
                Issuer: Type.Optional(
                  Type.Intersect([
                    UriWithLengthBetween1And2048Schema,
                    Type.Any({
                      description:
                        'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
              },
            ),
          ),
          name: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ apiId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDeploymentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), deploymentId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), deploymentId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDeploymentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), deploymentId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDomainNameResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDomainNameResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ domainName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          domainNameConfigurations: Type.Optional(
            Type.Array(DomainNameConfigurationSchema, {
              description: 'The domain name configurations.',
            }),
          ),
          mutualTlsAuthentication: Type.Optional(
            Type.Object(
              {
                TruststoreUri: Type.Optional(
                  Type.Intersect([
                    UriWithLengthBetween1And2048Schema,
                    Type.Any({
                      description:
                        'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                    }),
                  ]),
                ),
                TruststoreVersion: Type.Optional(
                  Type.Intersect([
                    StringWithLengthBetween1And64Schema,
                    Type.Any({
                      description:
                        'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The mutual TLS authentication configuration for a custom domain name.',
              },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIntegrationResultSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateIntegrationResultSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), integrationId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          connectionId: Type.Optional(
            Type.String({ description: 'A string with a length between [1-1024].' }),
          ),
          connectionType: Type.Optional(
            Type.Union([Type.Literal('INTERNET'), Type.Literal('VPC_LINK')], {
              description: 'Represents a connection type.',
            }),
          ),
          contentHandlingStrategy: Type.Optional(
            Type.Union([Type.Literal('CONVERT_TO_BINARY'), Type.Literal('CONVERT_TO_TEXT')], {
              description:
                'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            }),
          ),
          credentialsArn: Type.Optional(
            Type.String({ description: 'Represents an Amazon Resource Name (ARN).' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          integrationMethod: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          integrationSubtype: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
          integrationType: Type.Optional(
            Type.Union(
              [
                Type.Literal('AWS'),
                Type.Literal('HTTP'),
                Type.Literal('MOCK'),
                Type.Literal('HTTP_PROXY'),
                Type.Literal('AWS_PROXY'),
              ],
              { description: 'Represents an API method integration type.' },
            ),
          ),
          integrationUri: Type.Optional(
            Type.String({
              description: 'A string representation of a URI with a length between [1-2048].',
            }),
          ),
          passthroughBehavior: Type.Optional(
            Type.Union(
              [
                Type.Literal('WHEN_NO_MATCH'),
                Type.Literal('NEVER'),
                Type.Literal('WHEN_NO_TEMPLATES'),
              ],
              {
                description:
                  'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
              },
            ),
          ),
          payloadFormatVersion: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          requestParameters: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And512Schema, {
              description:
                '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            }),
          ),
          requestTemplates: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween0And32KSchema, {
              description:
                'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            }),
          ),
          responseParameters: Type.Optional(
            Type.Record(Type.String(), IntegrationParametersSchema, {
              description:
                'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
            }),
          ),
          templateSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          timeoutInMillis: Type.Optional(
            Type.Integer({
              minimum: 50,
              maximum: 30000,
              description: 'An integer with a value between [50-30000].',
            }),
          ),
          tlsConfig: Type.Optional(
            Type.Object(
              {
                ServerNameToVerify: Type.Optional(
                  Type.Intersect([
                    StringWithLengthBetween1And512Schema,
                    Type.Any({
                      description:
                        "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                    }),
                  ]),
                ),
              },
              {
                description:
                  'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
              },
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIntegrationResponseResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String(),
          integrationId: Type.String(),
          integrationResponseId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String(),
          integrationId: Type.String(),
          integrationResponseId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateIntegrationResponseResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String(),
          integrationId: Type.String(),
          integrationResponseId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          contentHandlingStrategy: Type.Optional(
            Type.Union([Type.Literal('CONVERT_TO_BINARY'), Type.Literal('CONVERT_TO_TEXT')], {
              description:
                'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
            }),
          ),
          integrationResponseKey: Type.Optional(
            Type.String({
              description:
                'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            }),
          ),
          responseParameters: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And512Schema, {
              description:
                '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
            }),
          ),
          responseTemplates: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween0And32KSchema, {
              description:
                'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
            }),
          ),
          templateSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetModelResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), modelId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), modelId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateModelResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), modelId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          contentType: Type.Optional(
            Type.String({ description: 'A string with a length between [1-256].' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          name: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
          schema: Type.Optional(
            Type.String({ description: 'A string with a length between [0-32768].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetRouteResultSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), routeId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), routeId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateRouteResultSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), routeId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          apiKeyRequired: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
            }),
          ),
          authorizationScopes: Type.Optional(
            Type.Array(StringWithLengthBetween1And64Schema, {
              description:
                'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
            }),
          ),
          authorizationType: Type.Optional(
            Type.Union(
              [
                Type.Literal('NONE'),
                Type.Literal('AWS_IAM'),
                Type.Literal('CUSTOM'),
                Type.Literal('JWT'),
              ],
              {
                description:
                  'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
              },
            ),
          ),
          authorizerId: Type.Optional(Type.String({ description: 'The identifier.' })),
          modelSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          operationName: Type.Optional(
            Type.String({ description: 'A string with a length between [1-64].' }),
          ),
          requestModels: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And128Schema, {
              description: 'The route models.',
            }),
          ),
          requestParameters: Type.Optional(
            Type.Record(Type.String(), ParameterConstraintsSchema, {
              description: 'The route parameters.',
            }),
          ),
          routeKey: Type.Optional(
            Type.String({
              description:
                'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            }),
          ),
          routeResponseSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          target: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String(),
          requestParameterKey: Type.String(),
          routeId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetRouteResponseResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String(),
          routeId: Type.String(),
          routeResponseId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String(),
          routeId: Type.String(),
          routeResponseId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateRouteResponseResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          apiId: Type.String(),
          routeId: Type.String(),
          routeResponseId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          modelSelectionExpression: Type.Optional(
            Type.String({
              description:
                'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
            }),
          ),
          responseModels: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And128Schema, {
              description: 'The route models.',
            }),
          ),
          responseParameters: Type.Optional(
            Type.Record(Type.String(), ParameterConstraintsSchema, {
              description: 'The route parameters.',
            }),
          ),
          routeResponseKey: Type.Optional(
            Type.String({
              description:
                'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ apiId: Type.String(), routeKey: Type.String(), stageName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetStageResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), stageName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), stageName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateStageResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), stageName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accessLogSettings: Type.Optional(
            Type.Object(
              {
                DestinationArn: Type.Optional(
                  Type.Intersect([
                    ArnSchema,
                    Type.Any({
                      description:
                        'The ARN of the CloudWatch Logs log group to receive access logs.',
                    }),
                  ]),
                ),
                Format: Type.Optional(
                  Type.Intersect([
                    StringWithLengthBetween1And1024Schema,
                    Type.Any({
                      description:
                        'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                    }),
                  ]),
                ),
              },
              { description: 'Settings for logging access in a stage.' },
            ),
          ),
          autoDeploy: Type.Optional(
            Type.Boolean({
              description:
                'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
            }),
          ),
          clientCertificateId: Type.Optional(Type.String({ description: 'The identifier.' })),
          defaultRouteSettings: Type.Optional(
            Type.Object(
              {
                DataTraceEnabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    }),
                  ]),
                ),
                DetailedMetricsEnabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'Specifies whether detailed metrics are enabled.' }),
                  ]),
                ),
                LoggingLevel: Type.Optional(
                  Type.Intersect([
                    LoggingLevelSchema,
                    Type.Any({
                      description:
                        'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                    }),
                  ]),
                ),
                ThrottlingBurstLimit: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'Specifies the throttling burst limit.' }),
                  ]),
                ),
                ThrottlingRateLimit: Type.Optional(
                  Type.Intersect([
                    DoubleSchema,
                    Type.Any({ description: 'Specifies the throttling rate limit.' }),
                  ]),
                ),
              },
              { description: 'Represents a collection of route settings.' },
            ),
          ),
          deploymentId: Type.Optional(Type.String({ description: 'The identifier.' })),
          description: Type.Optional(
            Type.String({ description: 'A string with a length between [0-1024].' }),
          ),
          routeSettings: Type.Optional(
            Type.Record(Type.String(), RouteSettingsSchema, {
              description: 'The route settings map.',
            }),
          ),
          stageVariables: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween0And2048Schema, {
              description: 'The stage variable map.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetVpcLinkResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vpcLinkId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteVpcLinkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vpcLinkId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateVpcLinkResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vpcLinkId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'A string with a length between [1-128].' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportApiResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), specification: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          exportVersion: Type.Optional(Type.String()),
          includeExtensions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          outputType: Type.String(),
          stageName: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), stageName: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetModelTemplateResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ apiId: Type.String(), modelId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTagsResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'resource-arn': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TagResourceResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'resource-arn': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(
            Type.Record(Type.String(), StringWithLengthBetween1And1600Schema, {
              description: 'Represents a collection of tags associated with the resource.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'resource-arn': Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ tagKeys: Type.Array(StringSchema) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
