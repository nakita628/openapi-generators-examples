import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const IdSchema = Type.String({ ref: 'Id', description: 'The identifier.' })

export type Id = Static<typeof IdSchema>

export const SelectionExpressionSchema = Type.String({
  ref: 'SelectionExpression',
  description:
    'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
})

export type SelectionExpression = Static<typeof SelectionExpressionSchema>

export const CorsHeaderListSchema = Type.Array(StringSchema, {
  ref: 'CorsHeaderList',
  description: 'Represents a collection of allowed headers. Supported only for HTTP APIs.',
})

export type CorsHeaderList = Static<typeof CorsHeaderListSchema>

export const StringWithLengthBetween1And64Schema = Type.String({
  ref: 'StringWithLengthBetween1And64',
  description: 'A string with a length between [1-64].',
})

export type StringWithLengthBetween1And64 = Static<typeof StringWithLengthBetween1And64Schema>

export const CorsMethodListSchema = Type.Array(StringWithLengthBetween1And64Schema, {
  ref: 'CorsMethodList',
  description: 'Represents a collection of methods. Supported only for HTTP APIs.',
})

export type CorsMethodList = Static<typeof CorsMethodListSchema>

export const CorsOriginListSchema = Type.Array(StringSchema, {
  ref: 'CorsOriginList',
  description: 'Represents a collection of origins. Supported only for HTTP APIs.',
})

export type CorsOriginList = Static<typeof CorsOriginListSchema>

export const IntegerWithLengthBetweenMinus1And86400Schema = Type.Integer({
  ref: 'IntegerWithLengthBetweenMinus1And86400',
  minimum: -1,
  maximum: 86400,
  description: 'An integer with a value between -1 and 86400. Supported only for HTTP APIs.',
})

export type IntegerWithLengthBetweenMinus1And86400 = Static<
  typeof IntegerWithLengthBetweenMinus1And86400Schema
>

export const CorsSchema = Type.Object(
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
          description: 'Represents a collection of allowed headers. Supported only for HTTP APIs.',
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
          description: 'Represents a collection of allowed origins. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    ExposeHeaders: Type.Optional(
      Type.Intersect([
        CorsHeaderListSchema,
        Type.Any({
          description: 'Represents a collection of exposed headers. Supported only for HTTP APIs.',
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
    ref: 'Cors',
    description:
      'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
  },
)

export type Cors = Static<typeof CorsSchema>

export const TimestampIso8601Schema = Type.String({
  ref: '__timestampIso8601',
  format: 'date-time',
})

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const StringWithLengthBetween0And1024Schema = Type.String({
  ref: 'StringWithLengthBetween0And1024',
  description: 'A string with a length between [0-1024].',
})

export type StringWithLengthBetween0And1024 = Static<typeof StringWithLengthBetween0And1024Schema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const StringWithLengthBetween1And128Schema = Type.String({
  ref: 'StringWithLengthBetween1And128',
  description: 'A string with a length between [1-128].',
})

export type StringWithLengthBetween1And128 = Static<typeof StringWithLengthBetween1And128Schema>

export const ProtocolTypeSchema = Type.Union([Type.Literal('WEBSOCKET'), Type.Literal('HTTP')], {
  ref: 'ProtocolType',
  description: 'Represents a protocol type.',
})

export type ProtocolType = Static<typeof ProtocolTypeSchema>

export const StringWithLengthBetween1And1600Schema = Type.String({
  ref: 'StringWithLengthBetween1And1600',
  description: 'A string with a length between [0-1600].',
})

export type StringWithLengthBetween1And1600 = Static<typeof StringWithLengthBetween1And1600Schema>

export const TagsSchema = Type.Record(Type.String(), StringWithLengthBetween1And1600Schema, {
  ref: 'Tags',
  description: 'Represents a collection of tags associated with the resource.',
})

export type Tags = Static<typeof TagsSchema>

export const CreateApiResponseSchema = Type.Object(
  {
    ApiEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
      ]),
    ),
    ApiId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The API ID.' })])),
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the API was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    ImportInfo: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the API.' }),
      ]),
    ),
    ProtocolType: Type.Optional(
      Type.Intersect([ProtocolTypeSchema, Type.Any({ description: 'The API protocol.' })]),
    ),
    RouteSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A collection of tags associated with the API.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApiResponse' },
)

export type CreateApiResponse = Static<typeof CreateApiResponseSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const SelectionKeySchema = Type.String({
  ref: 'SelectionKey',
  description:
    'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
})

export type SelectionKey = Static<typeof SelectionKeySchema>

export const CreateApiMappingResponseSchema = Type.Object(
  {
    ApiId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The API identifier.' })]),
    ),
    ApiMappingId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The API mapping identifier.' })]),
    ),
    ApiMappingKey: Type.Optional(
      Type.Intersect([SelectionKeySchema, Type.Any({ description: 'The API mapping key.' })]),
    ),
    Stage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The API stage.' }),
      ]),
    ),
  },
  { ref: 'CreateApiMappingResponse' },
)

export type CreateApiMappingResponse = Static<typeof CreateApiMappingResponseSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  description: 'Represents an Amazon Resource Name (ARN).',
})

export type Arn = Static<typeof ArnSchema>

export const IntegerWithLengthBetween0And3600Schema = Type.Integer({
  ref: 'IntegerWithLengthBetween0And3600',
  minimum: 0,
  maximum: 3600,
  description: 'An integer with a value between [0-3600].',
})

export type IntegerWithLengthBetween0And3600 = Static<typeof IntegerWithLengthBetween0And3600Schema>

export const AuthorizerTypeSchema = Type.Union([Type.Literal('REQUEST'), Type.Literal('JWT')], {
  ref: 'AuthorizerType',
  description:
    'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
})

export type AuthorizerType = Static<typeof AuthorizerTypeSchema>

export const UriWithLengthBetween1And2048Schema = Type.String({
  ref: 'UriWithLengthBetween1And2048',
  description: 'A string representation of a URI with a length between [1-2048].',
})

export type UriWithLengthBetween1And2048 = Static<typeof UriWithLengthBetween1And2048Schema>

export const IdentitySourceListSchema = Type.Array(StringSchema, {
  ref: 'IdentitySourceList',
  description:
    'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
})

export type IdentitySourceList = Static<typeof IdentitySourceListSchema>

export const JWTConfigurationSchema = Type.Object(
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
    ref: 'JWTConfiguration',
    description:
      'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
  },
)

export type JWTConfiguration = Static<typeof JWTConfigurationSchema>

export const CreateAuthorizerResponseSchema = Type.Object(
  {
    AuthorizerCredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The authorizer identifier.' })]),
    ),
    AuthorizerPayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween0And3600Schema,
        Type.Any({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
      ]),
    ),
    AuthorizerType: Type.Optional(
      Type.Intersect([
        AuthorizerTypeSchema,
        Type.Any({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
      ]),
    ),
    AuthorizerUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    EnableSimpleResponses: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
      ]),
    ),
    IdentitySource: Type.Optional(
      Type.Intersect([
        IdentitySourceListSchema,
        Type.Any({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
      ]),
    ),
    IdentityValidationExpression: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({
          description: 'The validation expression does not apply to the REQUEST authorizer.',
        }),
      ]),
    ),
    JwtConfiguration: Type.Optional(
      Type.Intersect([
        JWTConfigurationSchema,
        Type.Any({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the authorizer.' }),
      ]),
    ),
  },
  { ref: 'CreateAuthorizerResponse' },
)

export type CreateAuthorizerResponse = Static<typeof CreateAuthorizerResponseSchema>

export const DeploymentStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('FAILED'), Type.Literal('DEPLOYED')],
  { ref: 'DeploymentStatus', description: 'Represents a deployment status.' },
)

export type DeploymentStatus = Static<typeof DeploymentStatusSchema>

export const CreateDeploymentResponseSchema = Type.Object(
  {
    AutoDeployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether a deployment was automatically released.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The date and time when the Deployment resource was created.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier for the deployment.' })]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
      ]),
    ),
    DeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'May contain additional feedback on the status of an API deployment.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the deployment.' }),
      ]),
    ),
  },
  { ref: 'CreateDeploymentResponse' },
)

export type CreateDeploymentResponse = Static<typeof CreateDeploymentResponseSchema>

export const StringWithLengthBetween1And512Schema = Type.String({
  ref: 'StringWithLengthBetween1And512',
  description: 'A string with a length between [1-512].',
})

export type StringWithLengthBetween1And512 = Static<typeof StringWithLengthBetween1And512Schema>

export const DomainNameStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('UPDATING'),
    Type.Literal('PENDING_CERTIFICATE_REIMPORT'),
    Type.Literal('PENDING_OWNERSHIP_VERIFICATION'),
  ],
  {
    ref: 'DomainNameStatus',
    description:
      'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
  },
)

export type DomainNameStatus = Static<typeof DomainNameStatusSchema>

export const EndpointTypeSchema = Type.Union([Type.Literal('REGIONAL'), Type.Literal('EDGE')], {
  ref: 'EndpointType',
  description: 'Represents an endpoint type.',
})

export type EndpointType = Static<typeof EndpointTypeSchema>

export const SecurityPolicySchema = Type.Union([Type.Literal('TLS_1_0'), Type.Literal('TLS_1_2')], {
  ref: 'SecurityPolicy',
  description:
    'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
})

export type SecurityPolicy = Static<typeof SecurityPolicySchema>

export const DomainNameConfigurationSchema = Type.Object(
  {
    ApiGatewayDomainName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A domain name for the API.' })]),
    ),
    CertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'An AWS-managed certificate that will be used by the edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        }),
      ]),
    ),
    CertificateName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description:
            'The user-friendly name of the certificate that will be used by the edge-optimized endpoint for this domain name.',
        }),
      ]),
    ),
    CertificateUploadDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description:
            'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
        }),
      ]),
    ),
    DomainNameStatus: Type.Optional(
      Type.Intersect([
        DomainNameStatusSchema,
        Type.Any({
          description:
            'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
        }),
      ]),
    ),
    DomainNameStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional text message containing detailed information about status of the domain name migration.',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([EndpointTypeSchema, Type.Any({ description: 'The endpoint type.' })]),
    ),
    HostedZoneId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Route 53 Hosted Zone ID of the endpoint.' }),
      ]),
    ),
    SecurityPolicy: Type.Optional(
      Type.Intersect([
        SecurityPolicySchema,
        Type.Any({
          description:
            'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
        }),
      ]),
    ),
    OwnershipVerificationCertificateArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn',
        }),
      ]),
    ),
  },
  { ref: 'DomainNameConfiguration', description: 'The domain name configuration.' },
)

export type DomainNameConfiguration = Static<typeof DomainNameConfigurationSchema>

export const DomainNameConfigurationsSchema = Type.Array(DomainNameConfigurationSchema, {
  ref: 'DomainNameConfigurations',
  description: 'The domain name configurations.',
})

export type DomainNameConfigurations = Static<typeof DomainNameConfigurationsSchema>

export const MutualTlsAuthenticationSchema = Type.Object(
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
    TruststoreWarnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of warnings that API Gateway returns while processing your truststore. Invalid certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able to access your API. To resolve warnings, upload a new truststore to S3, and then update you domain name to use the new version.',
        }),
      ]),
    ),
  },
  { ref: 'MutualTlsAuthentication' },
)

export type MutualTlsAuthentication = Static<typeof MutualTlsAuthenticationSchema>

export const CreateDomainNameResponseSchema = Type.Object(
  {
    ApiMappingSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({ description: 'The API mapping selection expression.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And512Schema,
        Type.Any({ description: 'The name of the DomainName resource.' }),
      ]),
    ),
    DomainNameConfigurations: Type.Optional(
      Type.Intersect([
        DomainNameConfigurationsSchema,
        Type.Any({ description: 'The domain name configurations.' }),
      ]),
    ),
    MutualTlsAuthentication: Type.Optional(
      Type.Intersect([
        MutualTlsAuthenticationSchema,
        Type.Any({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The collection of tags associated with a domain name.' }),
      ]),
    ),
  },
  { ref: 'CreateDomainNameResponse' },
)

export type CreateDomainNameResponse = Static<typeof CreateDomainNameResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const StringWithLengthBetween1And1024Schema = Type.String({
  ref: 'StringWithLengthBetween1And1024',
  description: 'A string with a length between [1-1024].',
})

export type StringWithLengthBetween1And1024 = Static<typeof StringWithLengthBetween1And1024Schema>

export const ConnectionTypeSchema = Type.Union(
  [Type.Literal('INTERNET'), Type.Literal('VPC_LINK')],
  { ref: 'ConnectionType', description: 'Represents a connection type.' },
)

export type ConnectionType = Static<typeof ConnectionTypeSchema>

export const ContentHandlingStrategySchema = Type.Union(
  [Type.Literal('CONVERT_TO_BINARY'), Type.Literal('CONVERT_TO_TEXT')],
  {
    ref: 'ContentHandlingStrategy',
    description:
      'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
  },
)

export type ContentHandlingStrategy = Static<typeof ContentHandlingStrategySchema>

export const IntegrationTypeSchema = Type.Union(
  [
    Type.Literal('AWS'),
    Type.Literal('HTTP'),
    Type.Literal('MOCK'),
    Type.Literal('HTTP_PROXY'),
    Type.Literal('AWS_PROXY'),
  ],
  { ref: 'IntegrationType', description: 'Represents an API method integration type.' },
)

export type IntegrationType = Static<typeof IntegrationTypeSchema>

export const PassthroughBehaviorSchema = Type.Union(
  [Type.Literal('WHEN_NO_MATCH'), Type.Literal('NEVER'), Type.Literal('WHEN_NO_TEMPLATES')],
  {
    ref: 'PassthroughBehavior',
    description:
      'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
  },
)

export type PassthroughBehavior = Static<typeof PassthroughBehaviorSchema>

export const IntegrationParametersSchema = Type.Record(
  Type.String(),
  StringWithLengthBetween1And512Schema,
  {
    ref: 'IntegrationParameters',
    description:
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
  },
)

export type IntegrationParameters = Static<typeof IntegrationParametersSchema>

export const StringWithLengthBetween0And32KSchema = Type.String({
  ref: 'StringWithLengthBetween0And32K',
  description: 'A string with a length between [0-32768].',
})

export type StringWithLengthBetween0And32K = Static<typeof StringWithLengthBetween0And32KSchema>

export const TemplateMapSchema = Type.Record(Type.String(), StringWithLengthBetween0And32KSchema, {
  ref: 'TemplateMap',
  description:
    'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
})

export type TemplateMap = Static<typeof TemplateMapSchema>

export const ResponseParametersSchema = Type.Record(Type.String(), IntegrationParametersSchema, {
  ref: 'ResponseParameters',
  description:
    'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
})

export type ResponseParameters = Static<typeof ResponseParametersSchema>

export const IntegerWithLengthBetween50And30000Schema = Type.Integer({
  ref: 'IntegerWithLengthBetween50And30000',
  minimum: 50,
  maximum: 30000,
  description: 'An integer with a value between [50-30000].',
})

export type IntegerWithLengthBetween50And30000 = Static<
  typeof IntegerWithLengthBetween50And30000Schema
>

export const TlsConfigSchema = Type.Object(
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
    ref: 'TlsConfig',
    description:
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
  },
)

export type TlsConfig = Static<typeof TlsConfigSchema>

export const CreateIntegrationResultSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        }),
      ]),
    ),
    ConnectionId: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And1024Schema,
        Type.Any({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
      ]),
    ),
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'Represents the description of an integration.' }),
      ]),
    ),
    IntegrationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of an integration.' }),
      ]),
    ),
    IntegrationMethod: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: "Specifies the integration's HTTP method type." }),
      ]),
    ),
    IntegrationResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        }),
      ]),
    ),
    IntegrationSubtype: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
      ]),
    ),
    IntegrationType: Type.Optional(
      Type.Intersect([
        IntegrationTypeSchema,
        Type.Any({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
      ]),
    ),
    IntegrationUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
      ]),
    ),
    PassthroughBehavior: Type.Optional(
      Type.Intersect([
        PassthroughBehaviorSchema,
        Type.Any({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
      ]),
    ),
    PayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
      ]),
    ),
    RequestTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        ResponseParametersSchema,
        Type.Any({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    TimeoutInMillis: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween50And30000Schema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
      ]),
    ),
    TlsConfig: Type.Optional(
      Type.Intersect([
        TlsConfigSchema,
        Type.Any({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIntegrationResult' },
)

export type CreateIntegrationResult = Static<typeof CreateIntegrationResultSchema>

export const CreateIntegrationResponseResponseSchema = Type.Object(
  {
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    IntegrationResponseId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The integration response ID.' })]),
    ),
    IntegrationResponseKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The integration response key.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        }),
      ]),
    ),
    ResponseTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description: 'The template selection expressions for the integration response.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIntegrationResponseResponse' },
)

export type CreateIntegrationResponseResponse = Static<
  typeof CreateIntegrationResponseResponseSchema
>

export const StringWithLengthBetween1And256Schema = Type.String({
  ref: 'StringWithLengthBetween1And256',
  description: 'A string with a length between [1-256].',
})

export type StringWithLengthBetween1And256 = Static<typeof StringWithLengthBetween1And256Schema>

export const CreateModelResponseSchema = Type.Object(
  {
    ContentType: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And256Schema,
        Type.Any({
          description: 'The content-type for the model, for example, "application/json".',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the model.' }),
      ]),
    ),
    ModelId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The model identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the model. Must be alphanumeric.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And32KSchema,
        Type.Any({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
      ]),
    ),
  },
  { ref: 'CreateModelResponse' },
)

export type CreateModelResponse = Static<typeof CreateModelResponseSchema>

export const AuthorizationScopesSchema = Type.Array(StringWithLengthBetween1And64Schema, {
  ref: 'AuthorizationScopes',
  description:
    'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
})

export type AuthorizationScopes = Static<typeof AuthorizationScopesSchema>

export const AuthorizationTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('AWS_IAM'), Type.Literal('CUSTOM'), Type.Literal('JWT')],
  {
    ref: 'AuthorizationType',
    description:
      'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
  },
)

export type AuthorizationType = Static<typeof AuthorizationTypeSchema>

export const RouteModelsSchema = Type.Record(Type.String(), StringWithLengthBetween1And128Schema, {
  ref: 'RouteModels',
  description: 'The route models.',
})

export type RouteModels = Static<typeof RouteModelsSchema>

export const ParameterConstraintsSchema = Type.Object(
  {
    Required: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether or not the parameter is required.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterConstraints',
    description:
      'Validation constraints imposed on parameters of a request (path, query string, headers).',
  },
)

export type ParameterConstraints = Static<typeof ParameterConstraintsSchema>

export const RouteParametersSchema = Type.Record(Type.String(), ParameterConstraintsSchema, {
  ref: 'RouteParameters',
  description: 'The route parameters.',
})

export type RouteParameters = Static<typeof RouteParametersSchema>

export const CreateRouteResultSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        }),
      ]),
    ),
    ApiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    AuthorizationScopes: Type.Optional(
      Type.Intersect([
        AuthorizationScopesSchema,
        Type.Any({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        AuthorizationTypeSchema,
        Type.Any({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
      ]),
    ),
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    OperationName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'The operation name for the route.' }),
      ]),
    ),
    RequestModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RouteId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The route ID.' })])),
    RouteKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The route key for the route.' }),
      ]),
    ),
    RouteResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The target for the route.' }),
      ]),
    ),
  },
  { ref: 'CreateRouteResult' },
)

export type CreateRouteResult = Static<typeof CreateRouteResultSchema>

export const CreateRouteResponseResponseSchema = Type.Object(
  {
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({ description: 'Represents the response models of a route response.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({ description: 'Represents the response parameters of a route response.' }),
      ]),
    ),
    RouteResponseId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of a route response.' }),
      ]),
    ),
    RouteResponseKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'Represents the route response key of a route response.' }),
      ]),
    ),
  },
  { ref: 'CreateRouteResponseResponse' },
)

export type CreateRouteResponseResponse = Static<typeof CreateRouteResponseResponseSchema>

export const AccessLogSettingsSchema = Type.Object(
  {
    DestinationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the CloudWatch Logs log group to receive access logs.',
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
  { ref: 'AccessLogSettings', description: 'Settings for logging access in a stage.' },
)

export type AccessLogSettings = Static<typeof AccessLogSettingsSchema>

export const LoggingLevelSchema = Type.Union(
  [Type.Literal('ERROR'), Type.Literal('INFO'), Type.Literal('OFF')],
  { ref: 'LoggingLevel', description: 'The logging level.' },
)

export type LoggingLevel = Static<typeof LoggingLevelSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const DoubleSchema = Type.Number({ ref: '__double' })

export type Double = Static<typeof DoubleSchema>

export const RouteSettingsSchema = Type.Object(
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
  { ref: 'RouteSettings', description: 'Represents a collection of route settings.' },
)

export type RouteSettings = Static<typeof RouteSettingsSchema>

export const RouteSettingsMapSchema = Type.Record(Type.String(), RouteSettingsSchema, {
  ref: 'RouteSettingsMap',
  description: 'The route settings map.',
})

export type RouteSettingsMap = Static<typeof RouteSettingsMapSchema>

export const StringWithLengthBetween0And2048Schema = Type.String({
  ref: 'StringWithLengthBetween0And2048',
  description: 'A string with a length between [0-2048].',
})

export type StringWithLengthBetween0And2048 = Static<typeof StringWithLengthBetween0And2048Schema>

export const StageVariablesMapSchema = Type.Record(
  Type.String(),
  StringWithLengthBetween0And2048Schema,
  { ref: 'StageVariablesMap', description: 'The stage variable map.' },
)

export type StageVariablesMap = Static<typeof StageVariablesMapSchema>

export const CreateStageResponseSchema = Type.Object(
  {
    AccessLogSettings: Type.Optional(
      Type.Intersect([
        AccessLogSettingsSchema,
        Type.Any({ description: 'Settings for logging access in this stage.' }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        }),
      ]),
    ),
    AutoDeploy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
      ]),
    ),
    ClientCertificateId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was created.' }),
      ]),
    ),
    DefaultRouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsSchema,
        Type.Any({ description: 'Default route settings for the stage.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the stage.' }),
      ]),
    ),
    LastDeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        }),
      ]),
    ),
    LastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was last updated.' }),
      ]),
    ),
    RouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsMapSchema,
        Type.Any({ description: 'Route settings for the stage, by routeKey.' }),
      ]),
    ),
    StageName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the stage.' }),
      ]),
    ),
    StageVariables: Type.Optional(
      Type.Intersect([
        StageVariablesMapSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStageResponse' },
)

export type CreateStageResponse = Static<typeof CreateStageResponseSchema>

export const SecurityGroupIdListSchema = Type.Array(StringSchema, {
  ref: 'SecurityGroupIdList',
  description: 'A list of security group IDs for the VPC link.',
})

export type SecurityGroupIdList = Static<typeof SecurityGroupIdListSchema>

export const SubnetIdListSchema = Type.Array(StringSchema, {
  ref: 'SubnetIdList',
  description: 'A list of subnet IDs to include in the VPC link.',
})

export type SubnetIdList = Static<typeof SubnetIdListSchema>

export const VpcLinkStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('INACTIVE'),
  ],
  { ref: 'VpcLinkStatus', description: 'The status of the VPC link.' },
)

export type VpcLinkStatus = Static<typeof VpcLinkStatusSchema>

export const VpcLinkVersionSchema = Type.Literal('V2', {
  ref: 'VpcLinkVersion',
  description: 'The version of the VPC link.',
})

export type VpcLinkVersion = Static<typeof VpcLinkVersionSchema>

export const CreateVpcLinkResponseSchema = Type.Object(
  {
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the VPC link was created.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the VPC link.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdListSchema,
        Type.Any({ description: 'A list of security group IDs for the VPC link.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({ description: 'A list of subnet IDs to include in the VPC link.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'Tags for the VPC link.' })]),
    ),
    VpcLinkId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the VPC link.' })]),
    ),
    VpcLinkStatus: Type.Optional(
      Type.Intersect([
        VpcLinkStatusSchema,
        Type.Any({ description: 'The status of the VPC link.' }),
      ]),
    ),
    VpcLinkStatusMessage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'A message summarizing the cause of the status of the VPC link.' }),
      ]),
    ),
    VpcLinkVersion: Type.Optional(
      Type.Intersect([
        VpcLinkVersionSchema,
        Type.Any({ description: 'The version of the VPC link.' }),
      ]),
    ),
  },
  { ref: 'CreateVpcLinkResponse' },
)

export type CreateVpcLinkResponse = Static<typeof CreateVpcLinkResponseSchema>

export const DeleteVpcLinkResponseSchema = Type.Object({}, { ref: 'DeleteVpcLinkResponse' })

export type DeleteVpcLinkResponse = Static<typeof DeleteVpcLinkResponseSchema>

export const ExportedApiSchema = Type.String({
  ref: 'ExportedApi',
  description:
    'Represents an exported definition of an API in a particular output format, for example, YAML. The API is serialized to the requested specification, for example, OpenAPI 3.0.',
})

export type ExportedApi = Static<typeof ExportedApiSchema>

export const ExportApiResponseSchema = Type.Object(
  { body: Type.Optional(ExportedApiSchema) },
  { ref: 'ExportApiResponse' },
)

export type ExportApiResponse = Static<typeof ExportApiResponseSchema>

export const GetApiResponseSchema = Type.Object(
  {
    ApiEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
      ]),
    ),
    ApiId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The API ID.' })])),
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the API was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    ImportInfo: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the API.' }),
      ]),
    ),
    ProtocolType: Type.Optional(
      Type.Intersect([ProtocolTypeSchema, Type.Any({ description: 'The API protocol.' })]),
    ),
    RouteSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A collection of tags associated with the API.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
      ]),
    ),
  },
  { ref: 'GetApiResponse' },
)

export type GetApiResponse = Static<typeof GetApiResponseSchema>

export const GetApiMappingResponseSchema = Type.Object(
  {
    ApiId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The API identifier.' })]),
    ),
    ApiMappingId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The API mapping identifier.' })]),
    ),
    ApiMappingKey: Type.Optional(
      Type.Intersect([SelectionKeySchema, Type.Any({ description: 'The API mapping key.' })]),
    ),
    Stage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The API stage.' }),
      ]),
    ),
  },
  { ref: 'GetApiMappingResponse' },
)

export type GetApiMappingResponse = Static<typeof GetApiMappingResponseSchema>

export const ApiMappingSchema = Type.Object(
  {
    ApiId: Type.Intersect([IdSchema, Type.Any({ description: 'The API identifier.' })]),
    ApiMappingId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The API mapping identifier.' })]),
    ),
    ApiMappingKey: Type.Optional(
      Type.Intersect([SelectionKeySchema, Type.Any({ description: 'The API mapping key.' })]),
    ),
    Stage: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The API stage.' }),
    ]),
  },
  { ref: 'ApiMapping', description: 'Represents an API mapping.' },
)

export type ApiMapping = Static<typeof ApiMappingSchema>

export const ListOfApiMappingSchema = Type.Array(ApiMappingSchema, { ref: '__listOfApiMapping' })

export type ListOfApiMapping = Static<typeof ListOfApiMappingSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  description:
    'The next page of elements from this collection. Not valid for the last element of the collection.',
})

export type NextToken = Static<typeof NextTokenSchema>

export const GetApiMappingsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfApiMappingSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetApiMappingsResponse' },
)

export type GetApiMappingsResponse = Static<typeof GetApiMappingsResponseSchema>

export const ApiSchema = Type.Object(
  {
    ApiEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
      ]),
    ),
    ApiId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The API ID.' })])),
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the API was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    ImportInfo: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the API.' }),
    ]),
    ProtocolType: Type.Intersect([
      ProtocolTypeSchema,
      Type.Any({ description: 'The API protocol.' }),
    ]),
    RouteSelectionExpression: Type.Intersect([
      SelectionExpressionSchema,
      Type.Any({
        description:
          'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A collection of tags associated with the API.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
      ]),
    ),
  },
  { ref: 'Api', description: 'Represents an API.' },
)

export type Api = Static<typeof ApiSchema>

export const ListOfApiSchema = Type.Array(ApiSchema, { ref: '__listOfApi' })

export type ListOfApi = Static<typeof ListOfApiSchema>

export const GetApisResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfApiSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetApisResponse' },
)

export type GetApisResponse = Static<typeof GetApisResponseSchema>

export const GetAuthorizerResponseSchema = Type.Object(
  {
    AuthorizerCredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The authorizer identifier.' })]),
    ),
    AuthorizerPayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween0And3600Schema,
        Type.Any({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
      ]),
    ),
    AuthorizerType: Type.Optional(
      Type.Intersect([
        AuthorizerTypeSchema,
        Type.Any({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
      ]),
    ),
    AuthorizerUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    EnableSimpleResponses: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
      ]),
    ),
    IdentitySource: Type.Optional(
      Type.Intersect([
        IdentitySourceListSchema,
        Type.Any({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
      ]),
    ),
    IdentityValidationExpression: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({
          description: 'The validation expression does not apply to the REQUEST authorizer.',
        }),
      ]),
    ),
    JwtConfiguration: Type.Optional(
      Type.Intersect([
        JWTConfigurationSchema,
        Type.Any({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the authorizer.' }),
      ]),
    ),
  },
  { ref: 'GetAuthorizerResponse' },
)

export type GetAuthorizerResponse = Static<typeof GetAuthorizerResponseSchema>

export const AuthorizerSchema = Type.Object(
  {
    AuthorizerCredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The authorizer identifier.' })]),
    ),
    AuthorizerPayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween0And3600Schema,
        Type.Any({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
      ]),
    ),
    AuthorizerType: Type.Optional(
      Type.Intersect([
        AuthorizerTypeSchema,
        Type.Any({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
      ]),
    ),
    AuthorizerUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    EnableSimpleResponses: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
      ]),
    ),
    IdentitySource: Type.Optional(
      Type.Intersect([
        IdentitySourceListSchema,
        Type.Any({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
      ]),
    ),
    IdentityValidationExpression: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({
          description: 'The validation expression does not apply to the REQUEST authorizer.',
        }),
      ]),
    ),
    JwtConfiguration: Type.Optional(
      Type.Intersect([
        JWTConfigurationSchema,
        Type.Any({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the authorizer.' }),
    ]),
  },
  { ref: 'Authorizer', description: 'Represents an authorizer.' },
)

export type Authorizer = Static<typeof AuthorizerSchema>

export const ListOfAuthorizerSchema = Type.Array(AuthorizerSchema, { ref: '__listOfAuthorizer' })

export type ListOfAuthorizer = Static<typeof ListOfAuthorizerSchema>

export const GetAuthorizersResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfAuthorizerSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetAuthorizersResponse' },
)

export type GetAuthorizersResponse = Static<typeof GetAuthorizersResponseSchema>

export const GetDeploymentResponseSchema = Type.Object(
  {
    AutoDeployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether a deployment was automatically released.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The date and time when the Deployment resource was created.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier for the deployment.' })]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
      ]),
    ),
    DeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'May contain additional feedback on the status of an API deployment.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the deployment.' }),
      ]),
    ),
  },
  { ref: 'GetDeploymentResponse' },
)

export type GetDeploymentResponse = Static<typeof GetDeploymentResponseSchema>

export const DeploymentSchema = Type.Object(
  {
    AutoDeployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether a deployment was automatically released.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The date and time when the Deployment resource was created.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier for the deployment.' })]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
      ]),
    ),
    DeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'May contain additional feedback on the status of an API deployment.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the deployment.' }),
      ]),
    ),
  },
  {
    ref: 'Deployment',
    description:
      'An immutable representation of an API that can be called by users. A Deployment must be associated with a Stage for it to be callable over the internet.',
  },
)

export type Deployment = Static<typeof DeploymentSchema>

export const ListOfDeploymentSchema = Type.Array(DeploymentSchema, { ref: '__listOfDeployment' })

export type ListOfDeployment = Static<typeof ListOfDeploymentSchema>

export const GetDeploymentsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfDeploymentSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeploymentsResponse' },
)

export type GetDeploymentsResponse = Static<typeof GetDeploymentsResponseSchema>

export const GetDomainNameResponseSchema = Type.Object(
  {
    ApiMappingSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({ description: 'The API mapping selection expression.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And512Schema,
        Type.Any({ description: 'The name of the DomainName resource.' }),
      ]),
    ),
    DomainNameConfigurations: Type.Optional(
      Type.Intersect([
        DomainNameConfigurationsSchema,
        Type.Any({ description: 'The domain name configurations.' }),
      ]),
    ),
    MutualTlsAuthentication: Type.Optional(
      Type.Intersect([
        MutualTlsAuthenticationSchema,
        Type.Any({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The collection of tags associated with a domain name.' }),
      ]),
    ),
  },
  { ref: 'GetDomainNameResponse' },
)

export type GetDomainNameResponse = Static<typeof GetDomainNameResponseSchema>

export const DomainNameSchema = Type.Object(
  {
    ApiMappingSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({ description: 'The API mapping selection expression.' }),
      ]),
    ),
    DomainName: Type.Intersect([
      StringWithLengthBetween1And512Schema,
      Type.Any({ description: 'The name of the DomainName resource.' }),
    ]),
    DomainNameConfigurations: Type.Optional(
      Type.Intersect([
        DomainNameConfigurationsSchema,
        Type.Any({ description: 'The domain name configurations.' }),
      ]),
    ),
    MutualTlsAuthentication: Type.Optional(
      Type.Intersect([
        MutualTlsAuthenticationSchema,
        Type.Any({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The collection of tags associated with a domain name.' }),
      ]),
    ),
  },
  { ref: 'DomainName', description: 'Represents a domain name.' },
)

export type DomainName = Static<typeof DomainNameSchema>

export const ListOfDomainNameSchema = Type.Array(DomainNameSchema, { ref: '__listOfDomainName' })

export type ListOfDomainName = Static<typeof ListOfDomainNameSchema>

export const GetDomainNamesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfDomainNameSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetDomainNamesResponse' },
)

export type GetDomainNamesResponse = Static<typeof GetDomainNamesResponseSchema>

export const GetIntegrationResultSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        }),
      ]),
    ),
    ConnectionId: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And1024Schema,
        Type.Any({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
      ]),
    ),
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'Represents the description of an integration.' }),
      ]),
    ),
    IntegrationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of an integration.' }),
      ]),
    ),
    IntegrationMethod: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: "Specifies the integration's HTTP method type." }),
      ]),
    ),
    IntegrationResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        }),
      ]),
    ),
    IntegrationSubtype: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
      ]),
    ),
    IntegrationType: Type.Optional(
      Type.Intersect([
        IntegrationTypeSchema,
        Type.Any({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
      ]),
    ),
    IntegrationUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
      ]),
    ),
    PassthroughBehavior: Type.Optional(
      Type.Intersect([
        PassthroughBehaviorSchema,
        Type.Any({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
      ]),
    ),
    PayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
      ]),
    ),
    RequestTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        ResponseParametersSchema,
        Type.Any({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    TimeoutInMillis: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween50And30000Schema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
      ]),
    ),
    TlsConfig: Type.Optional(
      Type.Intersect([
        TlsConfigSchema,
        Type.Any({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
      ]),
    ),
  },
  { ref: 'GetIntegrationResult' },
)

export type GetIntegrationResult = Static<typeof GetIntegrationResultSchema>

export const GetIntegrationResponseResponseSchema = Type.Object(
  {
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    IntegrationResponseId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The integration response ID.' })]),
    ),
    IntegrationResponseKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The integration response key.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        }),
      ]),
    ),
    ResponseTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description: 'The template selection expressions for the integration response.',
        }),
      ]),
    ),
  },
  { ref: 'GetIntegrationResponseResponse' },
)

export type GetIntegrationResponseResponse = Static<typeof GetIntegrationResponseResponseSchema>

export const IntegrationResponseSchema = Type.Object(
  {
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    IntegrationResponseId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The integration response ID.' })]),
    ),
    IntegrationResponseKey: Type.Intersect([
      SelectionKeySchema,
      Type.Any({ description: 'The integration response key.' }),
    ]),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        }),
      ]),
    ),
    ResponseTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description: 'The template selection expressions for the integration response.',
        }),
      ]),
    ),
  },
  { ref: 'IntegrationResponse', description: 'Represents an integration response.' },
)

export type IntegrationResponse = Static<typeof IntegrationResponseSchema>

export const ListOfIntegrationResponseSchema = Type.Array(IntegrationResponseSchema, {
  ref: '__listOfIntegrationResponse',
})

export type ListOfIntegrationResponse = Static<typeof ListOfIntegrationResponseSchema>

export const GetIntegrationResponsesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfIntegrationResponseSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetIntegrationResponsesResponse' },
)

export type GetIntegrationResponsesResponse = Static<typeof GetIntegrationResponsesResponseSchema>

export const IntegrationSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        }),
      ]),
    ),
    ConnectionId: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And1024Schema,
        Type.Any({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
      ]),
    ),
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'Represents the description of an integration.' }),
      ]),
    ),
    IntegrationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of an integration.' }),
      ]),
    ),
    IntegrationMethod: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: "Specifies the integration's HTTP method type." }),
      ]),
    ),
    IntegrationResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        }),
      ]),
    ),
    IntegrationSubtype: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
      ]),
    ),
    IntegrationType: Type.Optional(
      Type.Intersect([
        IntegrationTypeSchema,
        Type.Any({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
      ]),
    ),
    IntegrationUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
      ]),
    ),
    PassthroughBehavior: Type.Optional(
      Type.Intersect([
        PassthroughBehaviorSchema,
        Type.Any({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
      ]),
    ),
    PayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
      ]),
    ),
    RequestTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        ResponseParametersSchema,
        Type.Any({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    TimeoutInMillis: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween50And30000Schema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
      ]),
    ),
    TlsConfig: Type.Optional(
      Type.Intersect([
        TlsConfigSchema,
        Type.Any({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
      ]),
    ),
  },
  { ref: 'Integration', description: 'Represents an integration.' },
)

export type Integration = Static<typeof IntegrationSchema>

export const ListOfIntegrationSchema = Type.Array(IntegrationSchema, { ref: '__listOfIntegration' })

export type ListOfIntegration = Static<typeof ListOfIntegrationSchema>

export const GetIntegrationsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfIntegrationSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetIntegrationsResponse' },
)

export type GetIntegrationsResponse = Static<typeof GetIntegrationsResponseSchema>

export const GetModelResponseSchema = Type.Object(
  {
    ContentType: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And256Schema,
        Type.Any({
          description: 'The content-type for the model, for example, "application/json".',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the model.' }),
      ]),
    ),
    ModelId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The model identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the model. Must be alphanumeric.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And32KSchema,
        Type.Any({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
      ]),
    ),
  },
  { ref: 'GetModelResponse' },
)

export type GetModelResponse = Static<typeof GetModelResponseSchema>

export const GetModelTemplateResponseSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The template value.' })]),
    ),
  },
  { ref: 'GetModelTemplateResponse' },
)

export type GetModelTemplateResponse = Static<typeof GetModelTemplateResponseSchema>

export const ModelSchema = Type.Object(
  {
    ContentType: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And256Schema,
        Type.Any({
          description: 'The content-type for the model, for example, "application/json".',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the model.' }),
      ]),
    ),
    ModelId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The model identifier.' })]),
    ),
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the model. Must be alphanumeric.' }),
    ]),
    Schema: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And32KSchema,
        Type.Any({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
      ]),
    ),
  },
  {
    ref: 'Model',
    description:
      'Represents a data model for an API. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html">Create Models and Mapping Templates for Request and Response Mappings</a>.',
  },
)

export type Model = Static<typeof ModelSchema>

export const ListOfModelSchema = Type.Array(ModelSchema, { ref: '__listOfModel' })

export type ListOfModel = Static<typeof ListOfModelSchema>

export const GetModelsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfModelSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetModelsResponse' },
)

export type GetModelsResponse = Static<typeof GetModelsResponseSchema>

export const GetRouteResultSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        }),
      ]),
    ),
    ApiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    AuthorizationScopes: Type.Optional(
      Type.Intersect([
        AuthorizationScopesSchema,
        Type.Any({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        AuthorizationTypeSchema,
        Type.Any({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
      ]),
    ),
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    OperationName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'The operation name for the route.' }),
      ]),
    ),
    RequestModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RouteId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The route ID.' })])),
    RouteKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The route key for the route.' }),
      ]),
    ),
    RouteResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The target for the route.' }),
      ]),
    ),
  },
  { ref: 'GetRouteResult' },
)

export type GetRouteResult = Static<typeof GetRouteResultSchema>

export const GetRouteResponseResponseSchema = Type.Object(
  {
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({ description: 'Represents the response models of a route response.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({ description: 'Represents the response parameters of a route response.' }),
      ]),
    ),
    RouteResponseId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of a route response.' }),
      ]),
    ),
    RouteResponseKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'Represents the route response key of a route response.' }),
      ]),
    ),
  },
  { ref: 'GetRouteResponseResponse' },
)

export type GetRouteResponseResponse = Static<typeof GetRouteResponseResponseSchema>

export const RouteResponseSchema = Type.Object(
  {
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({ description: 'Represents the response models of a route response.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({ description: 'Represents the response parameters of a route response.' }),
      ]),
    ),
    RouteResponseId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of a route response.' }),
      ]),
    ),
    RouteResponseKey: Type.Intersect([
      SelectionKeySchema,
      Type.Any({ description: 'Represents the route response key of a route response.' }),
    ]),
  },
  { ref: 'RouteResponse', description: 'Represents a route response.' },
)

export type RouteResponse = Static<typeof RouteResponseSchema>

export const ListOfRouteResponseSchema = Type.Array(RouteResponseSchema, {
  ref: '__listOfRouteResponse',
})

export type ListOfRouteResponse = Static<typeof ListOfRouteResponseSchema>

export const GetRouteResponsesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfRouteResponseSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetRouteResponsesResponse' },
)

export type GetRouteResponsesResponse = Static<typeof GetRouteResponsesResponseSchema>

export const RouteSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        }),
      ]),
    ),
    ApiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    AuthorizationScopes: Type.Optional(
      Type.Intersect([
        AuthorizationScopesSchema,
        Type.Any({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        AuthorizationTypeSchema,
        Type.Any({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
      ]),
    ),
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    OperationName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'The operation name for the route.' }),
      ]),
    ),
    RequestModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RouteId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The route ID.' })])),
    RouteKey: Type.Intersect([
      SelectionKeySchema,
      Type.Any({ description: 'The route key for the route.' }),
    ]),
    RouteResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The target for the route.' }),
      ]),
    ),
  },
  { ref: 'Route', description: 'Represents a route.' },
)

export type Route = Static<typeof RouteSchema>

export const ListOfRouteSchema = Type.Array(RouteSchema, { ref: '__listOfRoute' })

export type ListOfRoute = Static<typeof ListOfRouteSchema>

export const GetRoutesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfRouteSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetRoutesResponse' },
)

export type GetRoutesResponse = Static<typeof GetRoutesResponseSchema>

export const GetStageResponseSchema = Type.Object(
  {
    AccessLogSettings: Type.Optional(
      Type.Intersect([
        AccessLogSettingsSchema,
        Type.Any({ description: 'Settings for logging access in this stage.' }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        }),
      ]),
    ),
    AutoDeploy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
      ]),
    ),
    ClientCertificateId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was created.' }),
      ]),
    ),
    DefaultRouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsSchema,
        Type.Any({ description: 'Default route settings for the stage.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the stage.' }),
      ]),
    ),
    LastDeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        }),
      ]),
    ),
    LastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was last updated.' }),
      ]),
    ),
    RouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsMapSchema,
        Type.Any({ description: 'Route settings for the stage, by routeKey.' }),
      ]),
    ),
    StageName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the stage.' }),
      ]),
    ),
    StageVariables: Type.Optional(
      Type.Intersect([
        StageVariablesMapSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  { ref: 'GetStageResponse' },
)

export type GetStageResponse = Static<typeof GetStageResponseSchema>

export const StageSchema = Type.Object(
  {
    AccessLogSettings: Type.Optional(
      Type.Intersect([
        AccessLogSettingsSchema,
        Type.Any({ description: 'Settings for logging access in this stage.' }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        }),
      ]),
    ),
    AutoDeploy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
      ]),
    ),
    ClientCertificateId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was created.' }),
      ]),
    ),
    DefaultRouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsSchema,
        Type.Any({ description: 'Default route settings for the stage.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the stage.' }),
      ]),
    ),
    LastDeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        }),
      ]),
    ),
    LastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was last updated.' }),
      ]),
    ),
    RouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsMapSchema,
        Type.Any({ description: 'Route settings for the stage, by routeKey.' }),
      ]),
    ),
    StageName: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the stage.' }),
    ]),
    StageVariables: Type.Optional(
      Type.Intersect([
        StageVariablesMapSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  { ref: 'Stage', description: 'Represents an API stage.' },
)

export type Stage = Static<typeof StageSchema>

export const ListOfStageSchema = Type.Array(StageSchema, { ref: '__listOfStage' })

export type ListOfStage = Static<typeof ListOfStageSchema>

export const GetStagesResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfStageSchema,
        Type.Any({ description: 'The elements from this collection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetStagesResponse' },
)

export type GetStagesResponse = Static<typeof GetStagesResponseSchema>

export const GetTagsResponseSchema = Type.Object(
  { Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any()])) },
  { ref: 'GetTagsResponse' },
)

export type GetTagsResponse = Static<typeof GetTagsResponseSchema>

export const GetVpcLinkResponseSchema = Type.Object(
  {
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the VPC link was created.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the VPC link.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdListSchema,
        Type.Any({ description: 'A list of security group IDs for the VPC link.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({ description: 'A list of subnet IDs to include in the VPC link.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'Tags for the VPC link.' })]),
    ),
    VpcLinkId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the VPC link.' })]),
    ),
    VpcLinkStatus: Type.Optional(
      Type.Intersect([
        VpcLinkStatusSchema,
        Type.Any({ description: 'The status of the VPC link.' }),
      ]),
    ),
    VpcLinkStatusMessage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'A message summarizing the cause of the status of the VPC link.' }),
      ]),
    ),
    VpcLinkVersion: Type.Optional(
      Type.Intersect([
        VpcLinkVersionSchema,
        Type.Any({ description: 'The version of the VPC link.' }),
      ]),
    ),
  },
  { ref: 'GetVpcLinkResponse' },
)

export type GetVpcLinkResponse = Static<typeof GetVpcLinkResponseSchema>

export const VpcLinkSchema = Type.Object(
  {
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the VPC link was created.' }),
      ]),
    ),
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the VPC link.' }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdListSchema,
      Type.Any({ description: 'A list of security group IDs for the VPC link.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({ description: 'A list of subnet IDs to include in the VPC link.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'Tags for the VPC link.' })]),
    ),
    VpcLinkId: Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the VPC link.' })]),
    VpcLinkStatus: Type.Optional(
      Type.Intersect([
        VpcLinkStatusSchema,
        Type.Any({ description: 'The status of the VPC link.' }),
      ]),
    ),
    VpcLinkStatusMessage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'A message summarizing the cause of the status of the VPC link.' }),
      ]),
    ),
    VpcLinkVersion: Type.Optional(
      Type.Intersect([
        VpcLinkVersionSchema,
        Type.Any({ description: 'The version of the VPC link.' }),
      ]),
    ),
  },
  { ref: 'VpcLink', description: 'Represents a VPC link.' },
)

export type VpcLink = Static<typeof VpcLinkSchema>

export const ListOfVpcLinkSchema = Type.Array(VpcLinkSchema, { ref: '__listOfVpcLink' })

export type ListOfVpcLink = Static<typeof ListOfVpcLinkSchema>

export const GetVpcLinksResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ListOfVpcLinkSchema,
        Type.Any({ description: 'A collection of VPC links.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
      ]),
    ),
  },
  { ref: 'GetVpcLinksResponse' },
)

export type GetVpcLinksResponse = Static<typeof GetVpcLinksResponseSchema>

export const ImportApiResponseSchema = Type.Object(
  {
    ApiEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
      ]),
    ),
    ApiId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The API ID.' })])),
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the API was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    ImportInfo: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the API.' }),
      ]),
    ),
    ProtocolType: Type.Optional(
      Type.Intersect([ProtocolTypeSchema, Type.Any({ description: 'The API protocol.' })]),
    ),
    RouteSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A collection of tags associated with the API.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
      ]),
    ),
  },
  { ref: 'ImportApiResponse' },
)

export type ImportApiResponse = Static<typeof ImportApiResponseSchema>

export const ReimportApiResponseSchema = Type.Object(
  {
    ApiEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
      ]),
    ),
    ApiId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The API ID.' })])),
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the API was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    ImportInfo: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the API.' }),
      ]),
    ),
    ProtocolType: Type.Optional(
      Type.Intersect([ProtocolTypeSchema, Type.Any({ description: 'The API protocol.' })]),
    ),
    RouteSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A collection of tags associated with the API.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
      ]),
    ),
  },
  { ref: 'ReimportApiResponse' },
)

export type ReimportApiResponse = Static<typeof ReimportApiResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UpdateApiResponseSchema = Type.Object(
  {
    ApiEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
      ]),
    ),
    ApiId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The API ID.' })])),
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the API was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    ImportInfo: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the API.' }),
      ]),
    ),
    ProtocolType: Type.Optional(
      Type.Intersect([ProtocolTypeSchema, Type.Any({ description: 'The API protocol.' })]),
    ),
    RouteSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A collection of tags associated with the API.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateApiResponse' },
)

export type UpdateApiResponse = Static<typeof UpdateApiResponseSchema>

export const UpdateApiMappingResponseSchema = Type.Object(
  {
    ApiId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The API identifier.' })]),
    ),
    ApiMappingId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The API mapping identifier.' })]),
    ),
    ApiMappingKey: Type.Optional(
      Type.Intersect([SelectionKeySchema, Type.Any({ description: 'The API mapping key.' })]),
    ),
    Stage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The API stage.' }),
      ]),
    ),
  },
  { ref: 'UpdateApiMappingResponse' },
)

export type UpdateApiMappingResponse = Static<typeof UpdateApiMappingResponseSchema>

export const UpdateAuthorizerResponseSchema = Type.Object(
  {
    AuthorizerCredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The authorizer identifier.' })]),
    ),
    AuthorizerPayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween0And3600Schema,
        Type.Any({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
      ]),
    ),
    AuthorizerType: Type.Optional(
      Type.Intersect([
        AuthorizerTypeSchema,
        Type.Any({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
      ]),
    ),
    AuthorizerUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    EnableSimpleResponses: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
      ]),
    ),
    IdentitySource: Type.Optional(
      Type.Intersect([
        IdentitySourceListSchema,
        Type.Any({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
      ]),
    ),
    IdentityValidationExpression: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({
          description: 'The validation expression does not apply to the REQUEST authorizer.',
        }),
      ]),
    ),
    JwtConfiguration: Type.Optional(
      Type.Intersect([
        JWTConfigurationSchema,
        Type.Any({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the authorizer.' }),
      ]),
    ),
  },
  { ref: 'UpdateAuthorizerResponse' },
)

export type UpdateAuthorizerResponse = Static<typeof UpdateAuthorizerResponseSchema>

export const UpdateDeploymentResponseSchema = Type.Object(
  {
    AutoDeployed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether a deployment was automatically released.' }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The date and time when the Deployment resource was created.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The identifier for the deployment.' })]),
    ),
    DeploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
      ]),
    ),
    DeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'May contain additional feedback on the status of an API deployment.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the deployment.' }),
      ]),
    ),
  },
  { ref: 'UpdateDeploymentResponse' },
)

export type UpdateDeploymentResponse = Static<typeof UpdateDeploymentResponseSchema>

export const UpdateDomainNameResponseSchema = Type.Object(
  {
    ApiMappingSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({ description: 'The API mapping selection expression.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And512Schema,
        Type.Any({ description: 'The name of the DomainName resource.' }),
      ]),
    ),
    DomainNameConfigurations: Type.Optional(
      Type.Intersect([
        DomainNameConfigurationsSchema,
        Type.Any({ description: 'The domain name configurations.' }),
      ]),
    ),
    MutualTlsAuthentication: Type.Optional(
      Type.Intersect([
        MutualTlsAuthenticationSchema,
        Type.Any({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The collection of tags associated with a domain name.' }),
      ]),
    ),
  },
  { ref: 'UpdateDomainNameResponse' },
)

export type UpdateDomainNameResponse = Static<typeof UpdateDomainNameResponseSchema>

export const UpdateIntegrationResultSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        }),
      ]),
    ),
    ConnectionId: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And1024Schema,
        Type.Any({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
      ]),
    ),
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'Represents the description of an integration.' }),
      ]),
    ),
    IntegrationId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of an integration.' }),
      ]),
    ),
    IntegrationMethod: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: "Specifies the integration's HTTP method type." }),
      ]),
    ),
    IntegrationResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        }),
      ]),
    ),
    IntegrationSubtype: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
      ]),
    ),
    IntegrationType: Type.Optional(
      Type.Intersect([
        IntegrationTypeSchema,
        Type.Any({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
      ]),
    ),
    IntegrationUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
      ]),
    ),
    PassthroughBehavior: Type.Optional(
      Type.Intersect([
        PassthroughBehaviorSchema,
        Type.Any({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
      ]),
    ),
    PayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
      ]),
    ),
    RequestTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        ResponseParametersSchema,
        Type.Any({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    TimeoutInMillis: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween50And30000Schema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
      ]),
    ),
    TlsConfig: Type.Optional(
      Type.Intersect([
        TlsConfigSchema,
        Type.Any({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIntegrationResult' },
)

export type UpdateIntegrationResult = Static<typeof UpdateIntegrationResultSchema>

export const UpdateIntegrationResponseResponseSchema = Type.Object(
  {
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    IntegrationResponseId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The integration response ID.' })]),
    ),
    IntegrationResponseKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The integration response key.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        }),
      ]),
    ),
    ResponseTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description: 'The template selection expressions for the integration response.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIntegrationResponseResponse' },
)

export type UpdateIntegrationResponseResponse = Static<
  typeof UpdateIntegrationResponseResponseSchema
>

export const UpdateModelResponseSchema = Type.Object(
  {
    ContentType: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And256Schema,
        Type.Any({
          description: 'The content-type for the model, for example, "application/json".',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the model.' }),
      ]),
    ),
    ModelId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The model identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the model. Must be alphanumeric.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And32KSchema,
        Type.Any({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateModelResponse' },
)

export type UpdateModelResponse = Static<typeof UpdateModelResponseSchema>

export const UpdateRouteResultSchema = Type.Object(
  {
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        }),
      ]),
    ),
    ApiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    AuthorizationScopes: Type.Optional(
      Type.Intersect([
        AuthorizationScopesSchema,
        Type.Any({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        AuthorizationTypeSchema,
        Type.Any({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
      ]),
    ),
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    OperationName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'The operation name for the route.' }),
      ]),
    ),
    RequestModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RouteId: Type.Optional(Type.Intersect([IdSchema, Type.Any({ description: 'The route ID.' })])),
    RouteKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The route key for the route.' }),
      ]),
    ),
    RouteResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The target for the route.' }),
      ]),
    ),
  },
  { ref: 'UpdateRouteResult' },
)

export type UpdateRouteResult = Static<typeof UpdateRouteResultSchema>

export const UpdateRouteResponseResponseSchema = Type.Object(
  {
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({ description: 'Represents the response models of a route response.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({ description: 'Represents the response parameters of a route response.' }),
      ]),
    ),
    RouteResponseId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'Represents the identifier of a route response.' }),
      ]),
    ),
    RouteResponseKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'Represents the route response key of a route response.' }),
      ]),
    ),
  },
  { ref: 'UpdateRouteResponseResponse' },
)

export type UpdateRouteResponseResponse = Static<typeof UpdateRouteResponseResponseSchema>

export const UpdateStageResponseSchema = Type.Object(
  {
    AccessLogSettings: Type.Optional(
      Type.Intersect([
        AccessLogSettingsSchema,
        Type.Any({ description: 'Settings for logging access in this stage.' }),
      ]),
    ),
    ApiGatewayManaged: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        }),
      ]),
    ),
    AutoDeploy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
      ]),
    ),
    ClientCertificateId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was created.' }),
      ]),
    ),
    DefaultRouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsSchema,
        Type.Any({ description: 'Default route settings for the stage.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the stage.' }),
      ]),
    ),
    LastDeploymentStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        }),
      ]),
    ),
    LastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the stage was last updated.' }),
      ]),
    ),
    RouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsMapSchema,
        Type.Any({ description: 'Route settings for the stage, by routeKey.' }),
      ]),
    ),
    StageName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the stage.' }),
      ]),
    ),
    StageVariables: Type.Optional(
      Type.Intersect([
        StageVariablesMapSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStageResponse' },
)

export type UpdateStageResponse = Static<typeof UpdateStageResponseSchema>

export const UpdateVpcLinkResponseSchema = Type.Object(
  {
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The timestamp when the VPC link was created.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the VPC link.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdListSchema,
        Type.Any({ description: 'A list of security group IDs for the VPC link.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({ description: 'A list of subnet IDs to include in the VPC link.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'Tags for the VPC link.' })]),
    ),
    VpcLinkId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the VPC link.' })]),
    ),
    VpcLinkStatus: Type.Optional(
      Type.Intersect([
        VpcLinkStatusSchema,
        Type.Any({ description: 'The status of the VPC link.' }),
      ]),
    ),
    VpcLinkStatusMessage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'A message summarizing the cause of the status of the VPC link.' }),
      ]),
    ),
    VpcLinkVersion: Type.Optional(
      Type.Intersect([
        VpcLinkVersionSchema,
        Type.Any({ description: 'The version of the VPC link.' }),
      ]),
    ),
  },
  { ref: 'UpdateVpcLinkResponse' },
)

export type UpdateVpcLinkResponse = Static<typeof UpdateVpcLinkResponseSchema>

export const CreateApiMappingRequestSchema = Type.Object(
  {
    ApiId: Type.Intersect([IdSchema, Type.Any({ description: 'The API identifier.' })]),
    ApiMappingKey: Type.Optional(
      Type.Intersect([SelectionKeySchema, Type.Any({ description: 'The API mapping key.' })]),
    ),
    Stage: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The API stage.' }),
    ]),
  },
  {
    ref: 'CreateApiMappingRequest',
    description: 'Creates a new ApiMapping resource to represent an API mapping.',
  },
)

export type CreateApiMappingRequest = Static<typeof CreateApiMappingRequestSchema>

export const CreateApiRequestSchema = Type.Object(
  {
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({
          description:
            'A CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null. Currently, this property is not used for HTTP integrations. Supported only for HTTP APIs.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the API.' }),
    ]),
    ProtocolType: Type.Intersect([
      ProtocolTypeSchema,
      Type.Any({ description: 'The API protocol.' }),
    ]),
    RouteKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({
          description:
            "This property is part of quick create. If you don't specify a routeKey, a default route of $default is created. The $default route acts as a catch-all for any request made to your API, for a particular stage. The $default route key can't be modified. You can add routes after creating the API, and you can update the route keys of additional routes. Supported only for HTTP APIs.",
        }),
      ]),
    ),
    RouteSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            'This property is part of quick create. Quick create produces an API with an integration, a default catch-all route, and a default stage which is configured to automatically deploy changes. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
  },
  { ref: 'CreateApiRequest', description: 'Creates a new Api resource to represent an API.' },
)

export type CreateApiRequest = Static<typeof CreateApiRequestSchema>

export const CreateAuthorizerRequestSchema = Type.Object(
  {
    AuthorizerCredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    AuthorizerPayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween0And3600Schema,
        Type.Any({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
      ]),
    ),
    AuthorizerType: Type.Intersect([
      AuthorizerTypeSchema,
      Type.Any({
        description:
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
      }),
    ]),
    AuthorizerUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    EnableSimpleResponses: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
      ]),
    ),
    IdentitySource: Type.Intersect([
      IdentitySourceListSchema,
      Type.Any({
        description:
          '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
      }),
    ]),
    IdentityValidationExpression: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'This parameter is not used.' }),
      ]),
    ),
    JwtConfiguration: Type.Optional(
      Type.Intersect([
        JWTConfigurationSchema,
        Type.Any({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the authorizer.' }),
    ]),
  },
  {
    ref: 'CreateAuthorizerRequest',
    description: 'Creates a new Authorizer resource to represent an authorizer.',
  },
)

export type CreateAuthorizerRequest = Static<typeof CreateAuthorizerRequestSchema>

export const CreateDeploymentRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the deployment resource.' }),
      ]),
    ),
    StageName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description: 'The name of the Stage resource for the Deployment resource to create.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentRequest',
    description: 'Creates a new Deployment resource to represent a deployment.',
  },
)

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const MutualTlsAuthenticationInputSchema = Type.Object(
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
  { ref: 'MutualTlsAuthenticationInput' },
)

export type MutualTlsAuthenticationInput = Static<typeof MutualTlsAuthenticationInputSchema>

export const CreateDomainNameRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringWithLengthBetween1And512Schema,
      Type.Any({ description: 'The domain name.' }),
    ]),
    DomainNameConfigurations: Type.Optional(
      Type.Intersect([
        DomainNameConfigurationsSchema,
        Type.Any({ description: 'The domain name configurations.' }),
      ]),
    ),
    MutualTlsAuthentication: Type.Optional(
      Type.Intersect([
        MutualTlsAuthenticationInputSchema,
        Type.Any({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The collection of tags associated with a domain name.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDomainNameRequest',
    description: 'Creates a new DomainName resource to represent a domain name.',
  },
)

export type CreateDomainNameRequest = Static<typeof CreateDomainNameRequestSchema>

export const TlsConfigInputSchema = Type.Object(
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
    ref: 'TlsConfigInput',
    description:
      'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
  },
)

export type TlsConfigInput = Static<typeof TlsConfigInputSchema>

export const CreateIntegrationRequestSchema = Type.Object(
  {
    ConnectionId: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And1024Schema,
        Type.Any({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
      ]),
    ),
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the integration.' }),
      ]),
    ),
    IntegrationMethod: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: "Specifies the integration's HTTP method type." }),
      ]),
    ),
    IntegrationSubtype: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
      ]),
    ),
    IntegrationType: Type.Intersect([
      IntegrationTypeSchema,
      Type.Any({
        description:
          '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
      }),
    ]),
    IntegrationUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
      ]),
    ),
    PassthroughBehavior: Type.Optional(
      Type.Intersect([
        PassthroughBehaviorSchema,
        Type.Any({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
      ]),
    ),
    PayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n               , where \n                  <replaceable>{location}</replaceable>\n                is querystring, path, or header; and \n                  <replaceable>{name}</replaceable>\n                must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
      ]),
    ),
    RequestTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        ResponseParametersSchema,
        Type.Any({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({ description: 'The template selection expression for the integration.' }),
      ]),
    ),
    TimeoutInMillis: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween50And30000Schema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
      ]),
    ),
    TlsConfig: Type.Optional(
      Type.Intersect([
        TlsConfigInputSchema,
        Type.Any({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateIntegrationRequest',
    description: 'Creates a new Integration resource to represent an integration.',
  },
)

export type CreateIntegrationRequest = Static<typeof CreateIntegrationRequestSchema>

export const CreateIntegrationResponseRequestSchema = Type.Object(
  {
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    IntegrationResponseKey: Type.Intersect([
      SelectionKeySchema,
      Type.Any({ description: 'The integration response key.' }),
    ]),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where {name} is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where {name} is a valid and unique response header name and {JSON-expression} is a valid JSON expression without the $ prefix.',
        }),
      ]),
    ),
    ResponseTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The template selection expression for the integration response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateIntegrationResponseRequest',
    description: 'Creates a new IntegrationResponse resource to represent an integration response.',
  },
)

export type CreateIntegrationResponseRequest = Static<typeof CreateIntegrationResponseRequestSchema>

export const CreateModelRequestSchema = Type.Object(
  {
    ContentType: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And256Schema,
        Type.Any({
          description: 'The content-type for the model, for example, "application/json".',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the model.' }),
      ]),
    ),
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the model. Must be alphanumeric.' }),
    ]),
    Schema: Type.Intersect([
      StringWithLengthBetween0And32KSchema,
      Type.Any({
        description:
          'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
      }),
    ]),
  },
  { ref: 'CreateModelRequest', description: 'Creates a new Model.' },
)

export type CreateModelRequest = Static<typeof CreateModelRequestSchema>

export const CreateRouteRequestSchema = Type.Object(
  {
    ApiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    AuthorizationScopes: Type.Optional(
      Type.Intersect([
        AuthorizationScopesSchema,
        Type.Any({ description: 'The authorization scopes supported by this route.' }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        AuthorizationTypeSchema,
        Type.Any({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
      ]),
    ),
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    OperationName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'The operation name for the route.' }),
      ]),
    ),
    RequestModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RouteKey: Type.Intersect([
      SelectionKeySchema,
      Type.Any({ description: 'The route key for the route.' }),
    ]),
    RouteResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The target for the route.' }),
      ]),
    ),
  },
  { ref: 'CreateRouteRequest', description: 'Creates a new Route resource to represent a route.' },
)

export type CreateRouteRequest = Static<typeof CreateRouteRequestSchema>

export const CreateRouteResponseRequestSchema = Type.Object(
  {
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({ description: 'The response models for the route response.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({ description: 'The route response parameters.' }),
      ]),
    ),
    RouteResponseKey: Type.Intersect([
      SelectionKeySchema,
      Type.Any({ description: 'The route response key.' }),
    ]),
  },
  {
    ref: 'CreateRouteResponseRequest',
    description: 'Creates a new RouteResponse resource to represent a route response.',
  },
)

export type CreateRouteResponseRequest = Static<typeof CreateRouteResponseRequestSchema>

export const CreateStageRequestSchema = Type.Object(
  {
    AccessLogSettings: Type.Optional(
      Type.Intersect([
        AccessLogSettingsSchema,
        Type.Any({ description: 'Settings for logging access in this stage.' }),
      ]),
    ),
    AutoDeploy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
      ]),
    ),
    ClientCertificateId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DefaultRouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsSchema,
        Type.Any({ description: 'The default route settings for the stage.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The deployment identifier of the API stage.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the API stage.' }),
      ]),
    ),
    RouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsMapSchema,
        Type.Any({ description: 'Route settings for the stage, by routeKey.' }),
      ]),
    ),
    StageName: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the stage.' }),
    ]),
    StageVariables: Type.Optional(
      Type.Intersect([
        StageVariablesMapSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStageRequest', description: 'Creates a new Stage resource to represent a stage.' },
)

export type CreateStageRequest = Static<typeof CreateStageRequestSchema>

export const CreateVpcLinkRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringWithLengthBetween1And128Schema,
      Type.Any({ description: 'The name of the VPC link.' }),
    ]),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdListSchema,
        Type.Any({ description: 'A list of security group IDs for the VPC link.' }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({ description: 'A list of subnet IDs to include in the VPC link.' }),
    ]),
    Tags: Type.Optional(Type.Intersect([TagsSchema, Type.Any({ description: 'A list of tags.' })])),
  },
  { ref: 'CreateVpcLinkRequest', description: 'Creates a VPC link' },
)

export type CreateVpcLinkRequest = Static<typeof CreateVpcLinkRequestSchema>

export const DeleteAccessLogSettingsRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAccessLogSettingsRequest' },
)

export type DeleteAccessLogSettingsRequest = Static<typeof DeleteAccessLogSettingsRequestSchema>

export const DeleteApiMappingRequestSchema = Type.Object({}, { ref: 'DeleteApiMappingRequest' })

export type DeleteApiMappingRequest = Static<typeof DeleteApiMappingRequestSchema>

export const DeleteApiRequestSchema = Type.Object({}, { ref: 'DeleteApiRequest' })

export type DeleteApiRequest = Static<typeof DeleteApiRequestSchema>

export const DeleteAuthorizerRequestSchema = Type.Object({}, { ref: 'DeleteAuthorizerRequest' })

export type DeleteAuthorizerRequest = Static<typeof DeleteAuthorizerRequestSchema>

export const DeleteCorsConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteCorsConfigurationRequest' },
)

export type DeleteCorsConfigurationRequest = Static<typeof DeleteCorsConfigurationRequestSchema>

export const DeleteDeploymentRequestSchema = Type.Object({}, { ref: 'DeleteDeploymentRequest' })

export type DeleteDeploymentRequest = Static<typeof DeleteDeploymentRequestSchema>

export const DeleteDomainNameRequestSchema = Type.Object({}, { ref: 'DeleteDomainNameRequest' })

export type DeleteDomainNameRequest = Static<typeof DeleteDomainNameRequestSchema>

export const DeleteIntegrationRequestSchema = Type.Object({}, { ref: 'DeleteIntegrationRequest' })

export type DeleteIntegrationRequest = Static<typeof DeleteIntegrationRequestSchema>

export const DeleteIntegrationResponseRequestSchema = Type.Object(
  {},
  { ref: 'DeleteIntegrationResponseRequest' },
)

export type DeleteIntegrationResponseRequest = Static<typeof DeleteIntegrationResponseRequestSchema>

export const DeleteModelRequestSchema = Type.Object({}, { ref: 'DeleteModelRequest' })

export type DeleteModelRequest = Static<typeof DeleteModelRequestSchema>

export const DeleteRouteRequestSchema = Type.Object({}, { ref: 'DeleteRouteRequest' })

export type DeleteRouteRequest = Static<typeof DeleteRouteRequestSchema>

export const DeleteRouteRequestParameterRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRouteRequestParameterRequest' },
)

export type DeleteRouteRequestParameterRequest = Static<
  typeof DeleteRouteRequestParameterRequestSchema
>

export const DeleteRouteResponseRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRouteResponseRequest' },
)

export type DeleteRouteResponseRequest = Static<typeof DeleteRouteResponseRequestSchema>

export const DeleteRouteSettingsRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRouteSettingsRequest' },
)

export type DeleteRouteSettingsRequest = Static<typeof DeleteRouteSettingsRequestSchema>

export const DeleteStageRequestSchema = Type.Object({}, { ref: 'DeleteStageRequest' })

export type DeleteStageRequest = Static<typeof DeleteStageRequestSchema>

export const DeleteVpcLinkRequestSchema = Type.Object({}, { ref: 'DeleteVpcLinkRequest' })

export type DeleteVpcLinkRequest = Static<typeof DeleteVpcLinkRequestSchema>

export const ExportApiRequestSchema = Type.Object({}, { ref: 'ExportApiRequest' })

export type ExportApiRequest = Static<typeof ExportApiRequestSchema>

export const ResetAuthorizersCacheRequestSchema = Type.Object(
  {},
  { ref: 'ResetAuthorizersCacheRequest' },
)

export type ResetAuthorizersCacheRequest = Static<typeof ResetAuthorizersCacheRequestSchema>

export const GetApiMappingRequestSchema = Type.Object({}, { ref: 'GetApiMappingRequest' })

export type GetApiMappingRequest = Static<typeof GetApiMappingRequestSchema>

export const GetApiMappingsRequestSchema = Type.Object({}, { ref: 'GetApiMappingsRequest' })

export type GetApiMappingsRequest = Static<typeof GetApiMappingsRequestSchema>

export const GetApiRequestSchema = Type.Object({}, { ref: 'GetApiRequest' })

export type GetApiRequest = Static<typeof GetApiRequestSchema>

export const GetApisRequestSchema = Type.Object({}, { ref: 'GetApisRequest' })

export type GetApisRequest = Static<typeof GetApisRequestSchema>

export const GetAuthorizerRequestSchema = Type.Object({}, { ref: 'GetAuthorizerRequest' })

export type GetAuthorizerRequest = Static<typeof GetAuthorizerRequestSchema>

export const GetAuthorizersRequestSchema = Type.Object({}, { ref: 'GetAuthorizersRequest' })

export type GetAuthorizersRequest = Static<typeof GetAuthorizersRequestSchema>

export const GetDeploymentRequestSchema = Type.Object({}, { ref: 'GetDeploymentRequest' })

export type GetDeploymentRequest = Static<typeof GetDeploymentRequestSchema>

export const GetDeploymentsRequestSchema = Type.Object({}, { ref: 'GetDeploymentsRequest' })

export type GetDeploymentsRequest = Static<typeof GetDeploymentsRequestSchema>

export const GetDomainNameRequestSchema = Type.Object({}, { ref: 'GetDomainNameRequest' })

export type GetDomainNameRequest = Static<typeof GetDomainNameRequestSchema>

export const GetDomainNamesRequestSchema = Type.Object({}, { ref: 'GetDomainNamesRequest' })

export type GetDomainNamesRequest = Static<typeof GetDomainNamesRequestSchema>

export const GetIntegrationRequestSchema = Type.Object({}, { ref: 'GetIntegrationRequest' })

export type GetIntegrationRequest = Static<typeof GetIntegrationRequestSchema>

export const GetIntegrationResponseRequestSchema = Type.Object(
  {},
  { ref: 'GetIntegrationResponseRequest' },
)

export type GetIntegrationResponseRequest = Static<typeof GetIntegrationResponseRequestSchema>

export const GetIntegrationResponsesRequestSchema = Type.Object(
  {},
  { ref: 'GetIntegrationResponsesRequest' },
)

export type GetIntegrationResponsesRequest = Static<typeof GetIntegrationResponsesRequestSchema>

export const GetIntegrationsRequestSchema = Type.Object({}, { ref: 'GetIntegrationsRequest' })

export type GetIntegrationsRequest = Static<typeof GetIntegrationsRequestSchema>

export const GetModelRequestSchema = Type.Object({}, { ref: 'GetModelRequest' })

export type GetModelRequest = Static<typeof GetModelRequestSchema>

export const GetModelTemplateRequestSchema = Type.Object({}, { ref: 'GetModelTemplateRequest' })

export type GetModelTemplateRequest = Static<typeof GetModelTemplateRequestSchema>

export const GetModelsRequestSchema = Type.Object({}, { ref: 'GetModelsRequest' })

export type GetModelsRequest = Static<typeof GetModelsRequestSchema>

export const GetRouteRequestSchema = Type.Object({}, { ref: 'GetRouteRequest' })

export type GetRouteRequest = Static<typeof GetRouteRequestSchema>

export const GetRouteResponseRequestSchema = Type.Object({}, { ref: 'GetRouteResponseRequest' })

export type GetRouteResponseRequest = Static<typeof GetRouteResponseRequestSchema>

export const GetRouteResponsesRequestSchema = Type.Object({}, { ref: 'GetRouteResponsesRequest' })

export type GetRouteResponsesRequest = Static<typeof GetRouteResponsesRequestSchema>

export const GetRoutesRequestSchema = Type.Object({}, { ref: 'GetRoutesRequest' })

export type GetRoutesRequest = Static<typeof GetRoutesRequestSchema>

export const GetStageRequestSchema = Type.Object({}, { ref: 'GetStageRequest' })

export type GetStageRequest = Static<typeof GetStageRequestSchema>

export const GetStagesRequestSchema = Type.Object({}, { ref: 'GetStagesRequest' })

export type GetStagesRequest = Static<typeof GetStagesRequestSchema>

export const GetTagsRequestSchema = Type.Object({}, { ref: 'GetTagsRequest' })

export type GetTagsRequest = Static<typeof GetTagsRequestSchema>

export const GetVpcLinkRequestSchema = Type.Object({}, { ref: 'GetVpcLinkRequest' })

export type GetVpcLinkRequest = Static<typeof GetVpcLinkRequestSchema>

export const GetVpcLinksRequestSchema = Type.Object({}, { ref: 'GetVpcLinksRequest' })

export type GetVpcLinksRequest = Static<typeof GetVpcLinksRequestSchema>

export const ImportApiRequestSchema = Type.Object(
  {
    Body: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
    ]),
  },
  { ref: 'ImportApiRequest', description: '' },
)

export type ImportApiRequest = Static<typeof ImportApiRequestSchema>

export const ReimportApiRequestSchema = Type.Object(
  {
    Body: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
    ]),
  },
  { ref: 'ReimportApiRequest', description: '' },
)

export type ReimportApiRequest = Static<typeof ReimportApiRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  { ref: 'TagResourceRequest', description: 'Creates a new Tag resource to represent a tag.' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApiMappingRequestSchema = Type.Object(
  {
    ApiId: Type.Intersect([IdSchema, Type.Any({ description: 'The API identifier.' })]),
    ApiMappingKey: Type.Optional(
      Type.Intersect([SelectionKeySchema, Type.Any({ description: 'The API mapping key.' })]),
    ),
    Stage: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The API stage.' }),
      ]),
    ),
  },
  { ref: 'UpdateApiMappingRequest', description: 'Updates an ApiMapping.' },
)

export type UpdateApiMappingRequest = Static<typeof UpdateApiMappingRequestSchema>

export const UpdateApiRequestSchema = Type.Object(
  {
    ApiKeySelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
      ]),
    ),
    CorsConfiguration: Type.Optional(
      Type.Intersect([
        CorsSchema,
        Type.Any({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, don't specify this parameter. Currently, this property is not used for HTTP integrations. If provided, this value replaces the credentials associated with the quick create integration. Supported only for HTTP APIs.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the API.' }),
      ]),
    ),
    DisableSchemaValidation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    DisableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the API.' }),
      ]),
    ),
    RouteKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({
          description:
            'This property is part of quick create. If not specified, the route created using quick create is kept. Otherwise, this value replaces the route key of the quick create route. Additional routes may still be added after the API is updated. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    RouteSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            "This property is part of quick create. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. The value provided updates the integration URI and integration type. You can update a quick-created target, but you can't remove it from an API. Supported only for HTTP APIs.",
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
  },
  { ref: 'UpdateApiRequest', description: 'Updates an Api.' },
)

export type UpdateApiRequest = Static<typeof UpdateApiRequestSchema>

export const UpdateAuthorizerRequestSchema = Type.Object(
  {
    AuthorizerCredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter.",
        }),
      ]),
    ),
    AuthorizerPayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
      ]),
    ),
    AuthorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween0And3600Schema,
        Type.Any({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
      ]),
    ),
    AuthorizerType: Type.Optional(
      Type.Intersect([
        AuthorizerTypeSchema,
        Type.Any({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
      ]),
    ),
    AuthorizerUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
      ]),
    ),
    EnableSimpleResponses: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
      ]),
    ),
    IdentitySource: Type.Optional(
      Type.Intersect([
        IdentitySourceListSchema,
        Type.Any({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
      ]),
    ),
    IdentityValidationExpression: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'This parameter is not used.' }),
      ]),
    ),
    JwtConfiguration: Type.Optional(
      Type.Intersect([
        JWTConfigurationSchema,
        Type.Any({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the authorizer.' }),
      ]),
    ),
  },
  { ref: 'UpdateAuthorizerRequest', description: 'Updates an Authorizer.' },
)

export type UpdateAuthorizerRequest = Static<typeof UpdateAuthorizerRequestSchema>

export const UpdateDeploymentRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the deployment resource.' }),
      ]),
    ),
  },
  { ref: 'UpdateDeploymentRequest', description: 'Updates a Deployment.' },
)

export type UpdateDeploymentRequest = Static<typeof UpdateDeploymentRequestSchema>

export const UpdateDomainNameRequestSchema = Type.Object(
  {
    DomainNameConfigurations: Type.Optional(
      Type.Intersect([
        DomainNameConfigurationsSchema,
        Type.Any({ description: 'The domain name configurations.' }),
      ]),
    ),
    MutualTlsAuthentication: Type.Optional(
      Type.Intersect([
        MutualTlsAuthenticationInputSchema,
        Type.Any({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDomainNameRequest', description: 'Updates a DomainName.' },
)

export type UpdateDomainNameRequest = Static<typeof UpdateDomainNameRequestSchema>

export const UpdateIntegrationRequestSchema = Type.Object(
  {
    ConnectionId: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And1024Schema,
        Type.Any({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
      ]),
    ),
    ConnectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
      ]),
    ),
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    CredentialsArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the integration' }),
      ]),
    ),
    IntegrationMethod: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: "Specifies the integration's HTTP method type." }),
      ]),
    ),
    IntegrationSubtype: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
      ]),
    ),
    IntegrationType: Type.Optional(
      Type.Intersect([
        IntegrationTypeSchema,
        Type.Any({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
      ]),
    ),
    IntegrationUri: Type.Optional(
      Type.Intersect([
        UriWithLengthBetween1And2048Schema,
        Type.Any({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
      ]),
    ),
    PassthroughBehavior: Type.Optional(
      Type.Intersect([
        PassthroughBehaviorSchema,
        Type.Any({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
      ]),
    ),
    PayloadFormatVersion: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.">Transforming API requests and responses</a>.</p>',
        }),
      ]),
    ),
    RequestTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        ResponseParametersSchema,
        Type.Any({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({ description: 'The template selection expression for the integration.' }),
      ]),
    ),
    TimeoutInMillis: Type.Optional(
      Type.Intersect([
        IntegerWithLengthBetween50And30000Schema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
      ]),
    ),
    TlsConfig: Type.Optional(
      Type.Intersect([
        TlsConfigInputSchema,
        Type.Any({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIntegrationRequest', description: 'Updates an Integration.' },
)

export type UpdateIntegrationRequest = Static<typeof UpdateIntegrationRequestSchema>

export const UpdateIntegrationResponseRequestSchema = Type.Object(
  {
    ContentHandlingStrategy: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
      ]),
    ),
    IntegrationResponseKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The integration response key.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        IntegrationParametersSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.<replaceable>{name}</replaceable>\n               , where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.<replaceable>{name}</replaceable>\n                or integration.response.body.<replaceable>{JSON-expression}</replaceable>\n               , where \n                  <replaceable>{name}</replaceable>\n                is a valid and unique response header name and \n                  <replaceable>{JSON-expression}</replaceable>\n                is a valid JSON expression without the $ prefix.',
        }),
      ]),
    ),
    ResponseTemplates: Type.Optional(
      Type.Intersect([
        TemplateMapSchema,
        Type.Any({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
      ]),
    ),
    TemplateSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The template selection expression for the integration response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIntegrationResponseRequest', description: 'Updates an IntegrationResponses.' },
)

export type UpdateIntegrationResponseRequest = Static<typeof UpdateIntegrationResponseRequestSchema>

export const UpdateModelRequestSchema = Type.Object(
  {
    ContentType: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And256Schema,
        Type.Any({
          description: 'The content-type for the model, for example, "application/json".',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description of the model.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the model.' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And32KSchema,
        Type.Any({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateModelRequest', description: 'Updates a Model.' },
)

export type UpdateModelRequest = Static<typeof UpdateModelRequestSchema>

export const UpdateRouteRequestSchema = Type.Object(
  {
    ApiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    AuthorizationScopes: Type.Optional(
      Type.Intersect([
        AuthorizationScopesSchema,
        Type.Any({ description: 'The authorization scopes supported by this route.' }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        AuthorizationTypeSchema,
        Type.Any({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
      ]),
    ),
    AuthorizerId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
      ]),
    ),
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    OperationName: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And64Schema,
        Type.Any({ description: 'The operation name for the route.' }),
      ]),
    ),
    RequestModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RequestParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    RouteKey: Type.Optional(
      Type.Intersect([
        SelectionKeySchema,
        Type.Any({ description: 'The route key for the route.' }),
      ]),
    ),
    RouteResponseSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The target for the route.' }),
      ]),
    ),
  },
  { ref: 'UpdateRouteRequest', description: 'Updates a Route.' },
)

export type UpdateRouteRequest = Static<typeof UpdateRouteRequestSchema>

export const UpdateRouteResponseRequestSchema = Type.Object(
  {
    ModelSelectionExpression: Type.Optional(
      Type.Intersect([
        SelectionExpressionSchema,
        Type.Any({
          description:
            'The model selection expression for the route response. Supported only for WebSocket APIs.',
        }),
      ]),
    ),
    ResponseModels: Type.Optional(
      Type.Intersect([
        RouteModelsSchema,
        Type.Any({ description: 'The response models for the route response.' }),
      ]),
    ),
    ResponseParameters: Type.Optional(
      Type.Intersect([
        RouteParametersSchema,
        Type.Any({ description: 'The route response parameters.' }),
      ]),
    ),
    RouteResponseKey: Type.Optional(
      Type.Intersect([SelectionKeySchema, Type.Any({ description: 'The route response key.' })]),
    ),
  },
  { ref: 'UpdateRouteResponseRequest', description: 'Updates a RouteResponse.' },
)

export type UpdateRouteResponseRequest = Static<typeof UpdateRouteResponseRequestSchema>

export const UpdateStageRequestSchema = Type.Object(
  {
    AccessLogSettings: Type.Optional(
      Type.Intersect([
        AccessLogSettingsSchema,
        Type.Any({ description: 'Settings for logging access in this stage.' }),
      ]),
    ),
    AutoDeploy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
      ]),
    ),
    ClientCertificateId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The identifier of a client certificate for a Stage.' }),
      ]),
    ),
    DefaultRouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsSchema,
        Type.Any({ description: 'The default route settings for the stage.' }),
      ]),
    ),
    DeploymentId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            "The deployment identifier for the API stage. Can't be updated if autoDeploy is enabled.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween0And1024Schema,
        Type.Any({ description: 'The description for the API stage.' }),
      ]),
    ),
    RouteSettings: Type.Optional(
      Type.Intersect([
        RouteSettingsMapSchema,
        Type.Any({ description: 'Route settings for the stage.' }),
      ]),
    ),
    StageVariables: Type.Optional(
      Type.Intersect([
        StageVariablesMapSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStageRequest', description: 'Updates a Stage.' },
)

export type UpdateStageRequest = Static<typeof UpdateStageRequestSchema>

export const UpdateVpcLinkRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringWithLengthBetween1And128Schema,
        Type.Any({ description: 'The name of the VPC link.' }),
      ]),
    ),
  },
  { ref: 'UpdateVpcLinkRequest', description: 'Updates a VPC link.' },
)

export type UpdateVpcLinkRequest = Static<typeof UpdateVpcLinkRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
