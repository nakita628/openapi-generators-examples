import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const IdSchema = v.pipe(v.string(), v.description('The identifier.'))

export type Id = v.InferOutput<typeof IdSchema>

export const SelectionExpressionSchema = v.pipe(
  v.string(),
  v.description(
    'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
  ),
)

export type SelectionExpression = v.InferOutput<typeof SelectionExpressionSchema>

export const CorsHeaderListSchema = v.pipe(
  v.array(StringSchema),
  v.description('Represents a collection of allowed headers. Supported only for HTTP APIs.'),
)

export type CorsHeaderList = v.InferOutput<typeof CorsHeaderListSchema>

export const StringWithLengthBetween1And64Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [1-64].'),
)

export type StringWithLengthBetween1And64 = v.InferOutput<
  typeof StringWithLengthBetween1And64Schema
>

export const CorsMethodListSchema = v.pipe(
  v.array(StringWithLengthBetween1And64Schema),
  v.description('Represents a collection of methods. Supported only for HTTP APIs.'),
)

export type CorsMethodList = v.InferOutput<typeof CorsMethodListSchema>

export const CorsOriginListSchema = v.pipe(
  v.array(StringSchema),
  v.description('Represents a collection of origins. Supported only for HTTP APIs.'),
)

export type CorsOriginList = v.InferOutput<typeof CorsOriginListSchema>

export const IntegerWithLengthBetweenMinus1And86400Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(86400)),
  v.description('An integer with a value between -1 and 86400. Supported only for HTTP APIs.'),
)

export type IntegerWithLengthBetweenMinus1And86400 = v.InferOutput<
  typeof IntegerWithLengthBetweenMinus1And86400Schema
>

export const CorsSchema = v.pipe(
  v.partial(
    v.object({
      AllowCredentials: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      AllowHeaders: v.intersect([
        CorsHeaderListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a collection of allowed headers. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      AllowMethods: v.intersect([
        CorsMethodListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      AllowOrigins: v.intersect([
        CorsOriginListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a collection of allowed origins. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      ExposeHeaders: v.intersect([
        CorsHeaderListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a collection of exposed headers. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      MaxAge: v.intersect([
        IntegerWithLengthBetweenMinus1And86400Schema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
  ),
)

export type Cors = v.InferOutput<typeof CorsSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const StringWithLengthBetween0And1024Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [0-1024].'),
)

export type StringWithLengthBetween0And1024 = v.InferOutput<
  typeof StringWithLengthBetween0And1024Schema
>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const StringWithLengthBetween1And128Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [1-128].'),
)

export type StringWithLengthBetween1And128 = v.InferOutput<
  typeof StringWithLengthBetween1And128Schema
>

export const ProtocolTypeSchema = v.pipe(
  v.picklist(['WEBSOCKET', 'HTTP']),
  v.description('Represents a protocol type.'),
)

export type ProtocolType = v.InferOutput<typeof ProtocolTypeSchema>

export const StringWithLengthBetween1And1600Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [0-1600].'),
)

export type StringWithLengthBetween1And1600 = v.InferOutput<
  typeof StringWithLengthBetween1And1600Schema
>

export const TagsSchema = v.pipe(
  v.record(v.string(), StringWithLengthBetween1And1600Schema),
  v.description('Represents a collection of tags associated with the resource.'),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateApiResponseSchema = v.partial(
  v.object({
    ApiEndpoint: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        ),
      ),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        ),
      ),
    ]),
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API ID.'))]),
    ApiKeySelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        ),
      ),
    ]),
    CorsConfiguration: v.intersect([
      CorsSchema,
      v.pipe(v.any(), v.description('A CORS configuration. Supported only for HTTP APIs.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the API was created.')),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the API.')),
    ]),
    DisableSchemaValidation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    DisableExecuteApiEndpoint: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
      ),
    ]),
    ImportInfo: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the API.')),
    ]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The API protocol.')),
    ]),
    RouteSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('A collection of tags associated with the API.')),
    ]),
    Version: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('A version identifier for the API.')),
    ]),
    Warnings: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The warning messages reported when failonwarnings is turned on during API import.',
        ),
      ),
    ]),
  }),
)

export type CreateApiResponse = v.InferOutput<typeof CreateApiResponseSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const SelectionKeySchema = v.pipe(
  v.string(),
  v.description(
    'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
  ),
)

export type SelectionKey = v.InferOutput<typeof SelectionKeySchema>

export const CreateApiMappingResponseSchema = v.partial(
  v.object({
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API identifier.'))]),
    ApiMappingId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The API mapping identifier.')),
    ]),
    ApiMappingKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The API mapping key.')),
    ]),
    Stage: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The API stage.')),
    ]),
  }),
)

export type CreateApiMappingResponse = v.InferOutput<typeof CreateApiMappingResponseSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.description('Represents an Amazon Resource Name (ARN).'),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const IntegerWithLengthBetween0And3600Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
  v.description('An integer with a value between [0-3600].'),
)

export type IntegerWithLengthBetween0And3600 = v.InferOutput<
  typeof IntegerWithLengthBetween0And3600Schema
>

export const AuthorizerTypeSchema = v.pipe(
  v.picklist(['REQUEST', 'JWT']),
  v.description(
    'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
  ),
)

export type AuthorizerType = v.InferOutput<typeof AuthorizerTypeSchema>

export const UriWithLengthBetween1And2048Schema = v.pipe(
  v.string(),
  v.description('A string representation of a URI with a length between [1-2048].'),
)

export type UriWithLengthBetween1And2048 = v.InferOutput<typeof UriWithLengthBetween1And2048Schema>

export const IdentitySourceListSchema = v.pipe(
  v.array(StringSchema),
  v.description(
    'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
  ),
)

export type IdentitySourceList = v.InferOutput<typeof IdentitySourceListSchema>

export const JWTConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Audience: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      Issuer: v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
  ),
)

export type JWTConfiguration = v.InferOutput<typeof JWTConfigurationSchema>

export const CreateAuthorizerResponseSchema = v.partial(
  v.object({
    AuthorizerCredentialsArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        ),
      ),
    ]),
    AuthorizerId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The authorizer identifier.')),
    ]),
    AuthorizerPayloadFormatVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        ),
      ),
    ]),
    AuthorizerResultTtlInSeconds: v.intersect([
      IntegerWithLengthBetween0And3600Schema,
      v.pipe(
        v.any(),
        v.description(
          'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        ),
      ),
    ]),
    AuthorizerType: v.intersect([
      AuthorizerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
      ),
    ]),
    AuthorizerUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        ),
      ),
    ]),
    EnableSimpleResponses: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        ),
      ),
    ]),
    IdentitySource: v.intersect([
      IdentitySourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        ),
      ),
    ]),
    IdentityValidationExpression: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(
        v.any(),
        v.description('The validation expression does not apply to the REQUEST authorizer.'),
      ),
    ]),
    JwtConfiguration: v.intersect([
      JWTConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the authorizer.')),
    ]),
  }),
)

export type CreateAuthorizerResponse = v.InferOutput<typeof CreateAuthorizerResponseSchema>

export const DeploymentStatusSchema = v.pipe(
  v.picklist(['PENDING', 'FAILED', 'DEPLOYED']),
  v.description('Represents a deployment status.'),
)

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const CreateDeploymentResponseSchema = v.partial(
  v.object({
    AutoDeployed: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Specifies whether a deployment was automatically released.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time when the Deployment resource was created.')),
    ]),
    DeploymentId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier for the deployment.')),
    ]),
    DeploymentStatus: v.intersect([
      DeploymentStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
      ),
    ]),
    DeploymentStatusMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('May contain additional feedback on the status of an API deployment.'),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description for the deployment.')),
    ]),
  }),
)

export type CreateDeploymentResponse = v.InferOutput<typeof CreateDeploymentResponseSchema>

export const StringWithLengthBetween1And512Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [1-512].'),
)

export type StringWithLengthBetween1And512 = v.InferOutput<
  typeof StringWithLengthBetween1And512Schema
>

export const DomainNameStatusSchema = v.pipe(
  v.picklist([
    'AVAILABLE',
    'UPDATING',
    'PENDING_CERTIFICATE_REIMPORT',
    'PENDING_OWNERSHIP_VERIFICATION',
  ]),
  v.description(
    'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
  ),
)

export type DomainNameStatus = v.InferOutput<typeof DomainNameStatusSchema>

export const EndpointTypeSchema = v.pipe(
  v.picklist(['REGIONAL', 'EDGE']),
  v.description('Represents an endpoint type.'),
)

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const SecurityPolicySchema = v.pipe(
  v.picklist(['TLS_1_0', 'TLS_1_2']),
  v.description(
    'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
  ),
)

export type SecurityPolicy = v.InferOutput<typeof SecurityPolicySchema>

export const DomainNameConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ApiGatewayDomainName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A domain name for the API.')),
      ]),
      CertificateArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An AWS-managed certificate that will be used by the edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          ),
        ),
      ]),
      CertificateName: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(
          v.any(),
          v.description(
            'The user-friendly name of the certificate that will be used by the edge-optimized endpoint for this domain name.',
          ),
        ),
      ]),
      CertificateUploadDate: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
          ),
        ),
      ]),
      DomainNameStatus: v.intersect([
        DomainNameStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
          ),
        ),
      ]),
      DomainNameStatusMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional text message containing detailed information about status of the domain name migration.',
          ),
        ),
      ]),
      EndpointType: v.intersect([
        EndpointTypeSchema,
        v.pipe(v.any(), v.description('The endpoint type.')),
      ]),
      HostedZoneId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Route 53 Hosted Zone ID of the endpoint.')),
      ]),
      SecurityPolicy: v.intersect([
        SecurityPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
          ),
        ),
      ]),
      OwnershipVerificationCertificateArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn',
          ),
        ),
      ]),
    }),
  ),
  v.description('The domain name configuration.'),
)

export type DomainNameConfiguration = v.InferOutput<typeof DomainNameConfigurationSchema>

export const DomainNameConfigurationsSchema = v.pipe(
  v.array(DomainNameConfigurationSchema),
  v.description('The domain name configurations.'),
)

export type DomainNameConfigurations = v.InferOutput<typeof DomainNameConfigurationsSchema>

export const MutualTlsAuthenticationSchema = v.partial(
  v.object({
    TruststoreUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
        ),
      ),
    ]),
    TruststoreVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
        ),
      ),
    ]),
    TruststoreWarnings: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of warnings that API Gateway returns while processing your truststore. Invalid certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able to access your API. To resolve warnings, upload a new truststore to S3, and then update you domain name to use the new version.',
        ),
      ),
    ]),
  }),
)

export type MutualTlsAuthentication = v.InferOutput<typeof MutualTlsAuthenticationSchema>

export const CreateDomainNameResponseSchema = v.partial(
  v.object({
    ApiMappingSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(v.any(), v.description('The API mapping selection expression.')),
    ]),
    DomainName: v.intersect([
      StringWithLengthBetween1And512Schema,
      v.pipe(v.any(), v.description('The name of the DomainName resource.')),
    ]),
    DomainNameConfigurations: v.intersect([
      DomainNameConfigurationsSchema,
      v.pipe(v.any(), v.description('The domain name configurations.')),
    ]),
    MutualTlsAuthentication: v.intersect([
      MutualTlsAuthenticationSchema,
      v.pipe(
        v.any(),
        v.description('The mutual TLS authentication configuration for a custom domain name.'),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The collection of tags associated with a domain name.')),
    ]),
  }),
)

export type CreateDomainNameResponse = v.InferOutput<typeof CreateDomainNameResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const StringWithLengthBetween1And1024Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [1-1024].'),
)

export type StringWithLengthBetween1And1024 = v.InferOutput<
  typeof StringWithLengthBetween1And1024Schema
>

export const ConnectionTypeSchema = v.pipe(
  v.picklist(['INTERNET', 'VPC_LINK']),
  v.description('Represents a connection type.'),
)

export type ConnectionType = v.InferOutput<typeof ConnectionTypeSchema>

export const ContentHandlingStrategySchema = v.pipe(
  v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
  v.description(
    'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
  ),
)

export type ContentHandlingStrategy = v.InferOutput<typeof ContentHandlingStrategySchema>

export const IntegrationTypeSchema = v.pipe(
  v.picklist(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
  v.description('Represents an API method integration type.'),
)

export type IntegrationType = v.InferOutput<typeof IntegrationTypeSchema>

export const PassthroughBehaviorSchema = v.pipe(
  v.picklist(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES']),
  v.description(
    'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
  ),
)

export type PassthroughBehavior = v.InferOutput<typeof PassthroughBehaviorSchema>

export const IntegrationParametersSchema = v.pipe(
  v.record(v.string(), StringWithLengthBetween1And512Schema),
  v.description(
    '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
  ),
)

export type IntegrationParameters = v.InferOutput<typeof IntegrationParametersSchema>

export const StringWithLengthBetween0And32KSchema = v.pipe(
  v.string(),
  v.description('A string with a length between [0-32768].'),
)

export type StringWithLengthBetween0And32K = v.InferOutput<
  typeof StringWithLengthBetween0And32KSchema
>

export const TemplateMapSchema = v.pipe(
  v.record(v.string(), StringWithLengthBetween0And32KSchema),
  v.description(
    'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
  ),
)

export type TemplateMap = v.InferOutput<typeof TemplateMapSchema>

export const ResponseParametersSchema = v.pipe(
  v.record(v.string(), IntegrationParametersSchema),
  v.description(
    'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
  ),
)

export type ResponseParameters = v.InferOutput<typeof ResponseParametersSchema>

export const IntegerWithLengthBetween50And30000Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(30000)),
  v.description('An integer with a value between [50-30000].'),
)

export type IntegerWithLengthBetween50And30000 = v.InferOutput<
  typeof IntegerWithLengthBetween50And30000Schema
>

export const TlsConfigSchema = v.pipe(
  v.partial(
    v.object({
      ServerNameToVerify: v.intersect([
        StringWithLengthBetween1And512Schema,
        v.pipe(
          v.any(),
          v.description(
            "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
  ),
)

export type TlsConfig = v.InferOutput<typeof TlsConfigSchema>

export const CreateIntegrationResultSchema = v.partial(
  v.object({
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        ),
      ),
    ]),
    ConnectionId: v.intersect([
      StringWithLengthBetween1And1024Schema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    ConnectionType: v.intersect([
      ConnectionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        ),
      ),
    ]),
    ContentHandlingStrategy: v.intersect([
      ContentHandlingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        ),
      ),
    ]),
    CredentialsArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        ),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('Represents the description of an integration.')),
    ]),
    IntegrationId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('Represents the identifier of an integration.')),
    ]),
    IntegrationMethod: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description("Specifies the integration's HTTP method type.")),
    ]),
    IntegrationResponseSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        ),
      ),
    ]),
    IntegrationSubtype: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(
        v.any(),
        v.description(
          'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        ),
      ),
    ]),
    IntegrationType: v.intersect([
      IntegrationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        ),
      ),
    ]),
    IntegrationUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        ),
      ),
    ]),
    PassthroughBehavior: v.intersect([
      PassthroughBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        ),
      ),
    ]),
    PayloadFormatVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        ),
      ),
    ]),
    RequestParameters: v.intersect([
      IntegrationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
      ),
    ]),
    RequestTemplates: v.intersect([
      TemplateMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    ResponseParameters: v.intersect([
      ResponseParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        ),
      ),
    ]),
    TemplateSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The template selection expression for the integration. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    TimeoutInMillis: v.intersect([
      IntegerWithLengthBetween50And30000Schema,
      v.pipe(
        v.any(),
        v.description(
          'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        ),
      ),
    ]),
    TlsConfig: v.intersect([
      TlsConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        ),
      ),
    ]),
  }),
)

export type CreateIntegrationResult = v.InferOutput<typeof CreateIntegrationResultSchema>

export const CreateIntegrationResponseResponseSchema = v.partial(
  v.object({
    ContentHandlingStrategy: v.intersect([
      ContentHandlingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        ),
      ),
    ]),
    IntegrationResponseId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The integration response ID.')),
    ]),
    IntegrationResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The integration response key.')),
    ]),
    ResponseParameters: v.intersect([
      IntegrationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        ),
      ),
    ]),
    ResponseTemplates: v.intersect([
      TemplateMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        ),
      ),
    ]),
    TemplateSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description('The template selection expressions for the integration response.'),
      ),
    ]),
  }),
)

export type CreateIntegrationResponseResponse = v.InferOutput<
  typeof CreateIntegrationResponseResponseSchema
>

export const StringWithLengthBetween1And256Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [1-256].'),
)

export type StringWithLengthBetween1And256 = v.InferOutput<
  typeof StringWithLengthBetween1And256Schema
>

export const CreateModelResponseSchema = v.partial(
  v.object({
    ContentType: v.intersect([
      StringWithLengthBetween1And256Schema,
      v.pipe(
        v.any(),
        v.description('The content-type for the model, for example, "application/json".'),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the model.')),
    ]),
    ModelId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The model identifier.'))]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the model. Must be alphanumeric.')),
    ]),
    Schema: v.intersect([
      StringWithLengthBetween0And32KSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        ),
      ),
    ]),
  }),
)

export type CreateModelResponse = v.InferOutput<typeof CreateModelResponseSchema>

export const AuthorizationScopesSchema = v.pipe(
  v.array(StringWithLengthBetween1And64Schema),
  v.description(
    'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
  ),
)

export type AuthorizationScopes = v.InferOutput<typeof AuthorizationScopesSchema>

export const AuthorizationTypeSchema = v.pipe(
  v.picklist(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT']),
  v.description(
    'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
  ),
)

export type AuthorizationType = v.InferOutput<typeof AuthorizationTypeSchema>

export const RouteModelsSchema = v.pipe(
  v.record(v.string(), StringWithLengthBetween1And128Schema),
  v.description('The route models.'),
)

export type RouteModels = v.InferOutput<typeof RouteModelsSchema>

export const ParameterConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      Required: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether or not the parameter is required.')),
      ]),
    }),
  ),
  v.description(
    'Validation constraints imposed on parameters of a request (path, query string, headers).',
  ),
)

export type ParameterConstraints = v.InferOutput<typeof ParameterConstraintsSchema>

export const RouteParametersSchema = v.pipe(
  v.record(v.string(), ParameterConstraintsSchema),
  v.description('The route parameters.'),
)

export type RouteParameters = v.InferOutput<typeof RouteParametersSchema>

export const CreateRouteResultSchema = v.partial(
  v.object({
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        ),
      ),
    ]),
    ApiKeyRequired: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    AuthorizationScopes: v.intersect([
      AuthorizationScopesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        ),
      ),
    ]),
    AuthorizationType: v.intersect([
      AuthorizationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        ),
      ),
    ]),
    AuthorizerId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        ),
      ),
    ]),
    ModelSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The model selection expression for the route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    OperationName: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('The operation name for the route.')),
    ]),
    RequestModels: v.intersect([
      RouteModelsSchema,
      v.pipe(
        v.any(),
        v.description('The request models for the route. Supported only for WebSocket APIs.'),
      ),
    ]),
    RequestParameters: v.intersect([
      RouteParametersSchema,
      v.pipe(
        v.any(),
        v.description('The request parameters for the route. Supported only for WebSocket APIs.'),
      ),
    ]),
    RouteId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The route ID.'))]),
    RouteKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The route key for the route.')),
    ]),
    RouteResponseSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route response selection expression for the route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    Target: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The target for the route.')),
    ]),
  }),
)

export type CreateRouteResult = v.InferOutput<typeof CreateRouteResultSchema>

export const CreateRouteResponseResponseSchema = v.partial(
  v.object({
    ModelSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    ResponseModels: v.intersect([
      RouteModelsSchema,
      v.pipe(v.any(), v.description('Represents the response models of a route response.')),
    ]),
    ResponseParameters: v.intersect([
      RouteParametersSchema,
      v.pipe(v.any(), v.description('Represents the response parameters of a route response.')),
    ]),
    RouteResponseId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('Represents the identifier of a route response.')),
    ]),
    RouteResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('Represents the route response key of a route response.')),
    ]),
  }),
)

export type CreateRouteResponseResponse = v.InferOutput<typeof CreateRouteResponseResponseSchema>

export const AccessLogSettingsSchema = v.pipe(
  v.partial(
    v.object({
      DestinationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the CloudWatch Logs log group to receive access logs.'),
        ),
      ]),
      Format: v.intersect([
        StringWithLengthBetween1And1024Schema,
        v.pipe(
          v.any(),
          v.description(
            'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Settings for logging access in a stage.'),
)

export type AccessLogSettings = v.InferOutput<typeof AccessLogSettingsSchema>

export const LoggingLevelSchema = v.pipe(
  v.picklist(['ERROR', 'INFO', 'OFF']),
  v.description('The logging level.'),
)

export type LoggingLevel = v.InferOutput<typeof LoggingLevelSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const RouteSettingsSchema = v.pipe(
  v.partial(
    v.object({
      DataTraceEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      DetailedMetricsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether detailed metrics are enabled.')),
      ]),
      LoggingLevel: v.intersect([
        LoggingLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      ThrottlingBurstLimit: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Specifies the throttling burst limit.')),
      ]),
      ThrottlingRateLimit: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Specifies the throttling rate limit.')),
      ]),
    }),
  ),
  v.description('Represents a collection of route settings.'),
)

export type RouteSettings = v.InferOutput<typeof RouteSettingsSchema>

export const RouteSettingsMapSchema = v.pipe(
  v.record(v.string(), RouteSettingsSchema),
  v.description('The route settings map.'),
)

export type RouteSettingsMap = v.InferOutput<typeof RouteSettingsMapSchema>

export const StringWithLengthBetween0And2048Schema = v.pipe(
  v.string(),
  v.description('A string with a length between [0-2048].'),
)

export type StringWithLengthBetween0And2048 = v.InferOutput<
  typeof StringWithLengthBetween0And2048Schema
>

export const StageVariablesMapSchema = v.pipe(
  v.record(v.string(), StringWithLengthBetween0And2048Schema),
  v.description('The stage variable map.'),
)

export type StageVariablesMap = v.InferOutput<typeof StageVariablesMapSchema>

export const CreateStageResponseSchema = v.partial(
  v.object({
    AccessLogSettings: v.intersect([
      AccessLogSettingsSchema,
      v.pipe(v.any(), v.description('Settings for logging access in this stage.')),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        ),
      ),
    ]),
    AutoDeploy: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        ),
      ),
    ]),
    ClientCertificateId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the stage was created.')),
    ]),
    DefaultRouteSettings: v.intersect([
      RouteSettingsSchema,
      v.pipe(v.any(), v.description('Default route settings for the stage.')),
    ]),
    DeploymentId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        ),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the stage.')),
    ]),
    LastDeploymentStatusMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        ),
      ),
    ]),
    LastUpdatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the stage was last updated.')),
    ]),
    RouteSettings: v.intersect([
      RouteSettingsMapSchema,
      v.pipe(v.any(), v.description('Route settings for the stage, by routeKey.')),
    ]),
    StageName: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the stage.')),
    ]),
    StageVariables: v.intersect([
      StageVariablesMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The collection of tags. Each tag element is associated with a given resource.',
        ),
      ),
    ]),
  }),
)

export type CreateStageResponse = v.InferOutput<typeof CreateStageResponseSchema>

export const SecurityGroupIdListSchema = v.pipe(
  v.array(StringSchema),
  v.description('A list of security group IDs for the VPC link.'),
)

export type SecurityGroupIdList = v.InferOutput<typeof SecurityGroupIdListSchema>

export const SubnetIdListSchema = v.pipe(
  v.array(StringSchema),
  v.description('A list of subnet IDs to include in the VPC link.'),
)

export type SubnetIdList = v.InferOutput<typeof SubnetIdListSchema>

export const VpcLinkStatusSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'FAILED', 'INACTIVE']),
  v.description('The status of the VPC link.'),
)

export type VpcLinkStatus = v.InferOutput<typeof VpcLinkStatusSchema>

export const VpcLinkVersionSchema = v.pipe(
  v.literal('V2'),
  v.description('The version of the VPC link.'),
)

export type VpcLinkVersion = v.InferOutput<typeof VpcLinkVersionSchema>

export const CreateVpcLinkResponseSchema = v.partial(
  v.object({
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the VPC link was created.')),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the VPC link.')),
    ]),
    SecurityGroupIds: v.intersect([
      SecurityGroupIdListSchema,
      v.pipe(v.any(), v.description('A list of security group IDs for the VPC link.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdListSchema,
      v.pipe(v.any(), v.description('A list of subnet IDs to include in the VPC link.')),
    ]),
    Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('Tags for the VPC link.'))]),
    VpcLinkId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the VPC link.'))]),
    VpcLinkStatus: v.intersect([
      VpcLinkStatusSchema,
      v.pipe(v.any(), v.description('The status of the VPC link.')),
    ]),
    VpcLinkStatusMessage: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(
        v.any(),
        v.description('A message summarizing the cause of the status of the VPC link.'),
      ),
    ]),
    VpcLinkVersion: v.intersect([
      VpcLinkVersionSchema,
      v.pipe(v.any(), v.description('The version of the VPC link.')),
    ]),
  }),
)

export type CreateVpcLinkResponse = v.InferOutput<typeof CreateVpcLinkResponseSchema>

export const DeleteVpcLinkResponseSchema = v.partial(v.object({}))

export type DeleteVpcLinkResponse = v.InferOutput<typeof DeleteVpcLinkResponseSchema>

export const ExportedApiSchema = v.pipe(
  v.string(),
  v.description(
    'Represents an exported definition of an API in a particular output format, for example, YAML. The API is serialized to the requested specification, for example, OpenAPI 3.0.',
  ),
)

export type ExportedApi = v.InferOutput<typeof ExportedApiSchema>

export const ExportApiResponseSchema = v.partial(v.object({ body: ExportedApiSchema }))

export type ExportApiResponse = v.InferOutput<typeof ExportApiResponseSchema>

export const GetApiResponseSchema = v.partial(
  v.object({
    ApiEndpoint: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        ),
      ),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        ),
      ),
    ]),
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API ID.'))]),
    ApiKeySelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        ),
      ),
    ]),
    CorsConfiguration: v.intersect([
      CorsSchema,
      v.pipe(v.any(), v.description('A CORS configuration. Supported only for HTTP APIs.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the API was created.')),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the API.')),
    ]),
    DisableSchemaValidation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    DisableExecuteApiEndpoint: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
      ),
    ]),
    ImportInfo: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the API.')),
    ]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The API protocol.')),
    ]),
    RouteSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('A collection of tags associated with the API.')),
    ]),
    Version: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('A version identifier for the API.')),
    ]),
    Warnings: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The warning messages reported when failonwarnings is turned on during API import.',
        ),
      ),
    ]),
  }),
)

export type GetApiResponse = v.InferOutput<typeof GetApiResponseSchema>

export const GetApiMappingResponseSchema = v.partial(
  v.object({
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API identifier.'))]),
    ApiMappingId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The API mapping identifier.')),
    ]),
    ApiMappingKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The API mapping key.')),
    ]),
    Stage: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The API stage.')),
    ]),
  }),
)

export type GetApiMappingResponse = v.InferOutput<typeof GetApiMappingResponseSchema>

export const ApiMappingSchema = v.pipe(
  v.object({
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API identifier.'))]),
    ApiMappingId: v.optional(
      v.intersect([IdSchema, v.pipe(v.any(), v.description('The API mapping identifier.'))]),
    ),
    ApiMappingKey: v.optional(
      v.intersect([SelectionKeySchema, v.pipe(v.any(), v.description('The API mapping key.'))]),
    ),
    Stage: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The API stage.')),
    ]),
  }),
  v.description('Represents an API mapping.'),
)

export type ApiMapping = v.InferOutput<typeof ApiMappingSchema>

export const ListOfApiMappingSchema = v.array(ApiMappingSchema)

export type ListOfApiMapping = v.InferOutput<typeof ListOfApiMappingSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.description(
    'The next page of elements from this collection. Not valid for the last element of the collection.',
  ),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetApiMappingsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfApiMappingSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetApiMappingsResponse = v.InferOutput<typeof GetApiMappingsResponseSchema>

export const ApiSchema = v.pipe(
  v.object({
    ApiEndpoint: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
          ),
        ),
      ]),
    ),
    ApiGatewayManaged: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
          ),
        ),
      ]),
    ),
    ApiId: v.optional(v.intersect([IdSchema, v.pipe(v.any(), v.description('The API ID.'))])),
    ApiKeySelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
          ),
        ),
      ]),
    ),
    CorsConfiguration: v.optional(
      v.intersect([
        CorsSchema,
        v.pipe(v.any(), v.description('A CORS configuration. Supported only for HTTP APIs.')),
      ]),
    ),
    CreatedDate: v.optional(
      v.intersect([
        TimestampIso8601Schema,
        v.pipe(v.any(), v.description('The timestamp when the API was created.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the API.')),
      ]),
    ),
    DisableSchemaValidation: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    DisableExecuteApiEndpoint: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          ),
        ),
      ]),
    ),
    ImportInfo: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the API.')),
    ]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The API protocol.')),
    ]),
    RouteSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('A collection of tags associated with the API.')),
      ]),
    ),
    Version: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description('A version identifier for the API.')),
      ]),
    ),
    Warnings: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The warning messages reported when failonwarnings is turned on during API import.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents an API.'),
)

export type Api = v.InferOutput<typeof ApiSchema>

export const ListOfApiSchema = v.array(ApiSchema)

export type ListOfApi = v.InferOutput<typeof ListOfApiSchema>

export const GetApisResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfApiSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetApisResponse = v.InferOutput<typeof GetApisResponseSchema>

export const GetAuthorizerResponseSchema = v.partial(
  v.object({
    AuthorizerCredentialsArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        ),
      ),
    ]),
    AuthorizerId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The authorizer identifier.')),
    ]),
    AuthorizerPayloadFormatVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        ),
      ),
    ]),
    AuthorizerResultTtlInSeconds: v.intersect([
      IntegerWithLengthBetween0And3600Schema,
      v.pipe(
        v.any(),
        v.description(
          'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        ),
      ),
    ]),
    AuthorizerType: v.intersect([
      AuthorizerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
      ),
    ]),
    AuthorizerUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        ),
      ),
    ]),
    EnableSimpleResponses: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        ),
      ),
    ]),
    IdentitySource: v.intersect([
      IdentitySourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        ),
      ),
    ]),
    IdentityValidationExpression: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(
        v.any(),
        v.description('The validation expression does not apply to the REQUEST authorizer.'),
      ),
    ]),
    JwtConfiguration: v.intersect([
      JWTConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the authorizer.')),
    ]),
  }),
)

export type GetAuthorizerResponse = v.InferOutput<typeof GetAuthorizerResponseSchema>

export const AuthorizerSchema = v.pipe(
  v.object({
    AuthorizerCredentialsArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
          ),
        ),
      ]),
    ),
    AuthorizerId: v.optional(
      v.intersect([IdSchema, v.pipe(v.any(), v.description('The authorizer identifier.'))]),
    ),
    AuthorizerPayloadFormatVersion: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
          ),
        ),
      ]),
    ),
    AuthorizerResultTtlInSeconds: v.optional(
      v.intersect([
        IntegerWithLengthBetween0And3600Schema,
        v.pipe(
          v.any(),
          v.description(
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
          ),
        ),
      ]),
    ),
    AuthorizerType: v.optional(
      v.intersect([
        AuthorizerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          ),
        ),
      ]),
    ),
    AuthorizerUri: v.optional(
      v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
          ),
        ),
      ]),
    ),
    EnableSimpleResponses: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          ),
        ),
      ]),
    ),
    IdentitySource: v.optional(
      v.intersect([
        IdentitySourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
          ),
        ),
      ]),
    ),
    IdentityValidationExpression: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(
          v.any(),
          v.description('The validation expression does not apply to the REQUEST authorizer.'),
        ),
      ]),
    ),
    JwtConfiguration: v.optional(
      v.intersect([
        JWTConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the authorizer.')),
    ]),
  }),
  v.description('Represents an authorizer.'),
)

export type Authorizer = v.InferOutput<typeof AuthorizerSchema>

export const ListOfAuthorizerSchema = v.array(AuthorizerSchema)

export type ListOfAuthorizer = v.InferOutput<typeof ListOfAuthorizerSchema>

export const GetAuthorizersResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfAuthorizerSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetAuthorizersResponse = v.InferOutput<typeof GetAuthorizersResponseSchema>

export const GetDeploymentResponseSchema = v.partial(
  v.object({
    AutoDeployed: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Specifies whether a deployment was automatically released.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time when the Deployment resource was created.')),
    ]),
    DeploymentId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier for the deployment.')),
    ]),
    DeploymentStatus: v.intersect([
      DeploymentStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
      ),
    ]),
    DeploymentStatusMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('May contain additional feedback on the status of an API deployment.'),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description for the deployment.')),
    ]),
  }),
)

export type GetDeploymentResponse = v.InferOutput<typeof GetDeploymentResponseSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      AutoDeployed: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether a deployment was automatically released.'),
        ),
      ]),
      CreatedDate: v.intersect([
        TimestampIso8601Schema,
        v.pipe(
          v.any(),
          v.description('The date and time when the Deployment resource was created.'),
        ),
      ]),
      DeploymentId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier for the deployment.')),
      ]),
      DeploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
        ),
      ]),
      DeploymentStatusMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('May contain additional feedback on the status of an API deployment.'),
        ),
      ]),
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description for the deployment.')),
      ]),
    }),
  ),
  v.description(
    'An immutable representation of an API that can be called by users. A Deployment must be associated with a Stage for it to be callable over the internet.',
  ),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const ListOfDeploymentSchema = v.array(DeploymentSchema)

export type ListOfDeployment = v.InferOutput<typeof ListOfDeploymentSchema>

export const GetDeploymentsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfDeploymentSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetDeploymentsResponse = v.InferOutput<typeof GetDeploymentsResponseSchema>

export const GetDomainNameResponseSchema = v.partial(
  v.object({
    ApiMappingSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(v.any(), v.description('The API mapping selection expression.')),
    ]),
    DomainName: v.intersect([
      StringWithLengthBetween1And512Schema,
      v.pipe(v.any(), v.description('The name of the DomainName resource.')),
    ]),
    DomainNameConfigurations: v.intersect([
      DomainNameConfigurationsSchema,
      v.pipe(v.any(), v.description('The domain name configurations.')),
    ]),
    MutualTlsAuthentication: v.intersect([
      MutualTlsAuthenticationSchema,
      v.pipe(
        v.any(),
        v.description('The mutual TLS authentication configuration for a custom domain name.'),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The collection of tags associated with a domain name.')),
    ]),
  }),
)

export type GetDomainNameResponse = v.InferOutput<typeof GetDomainNameResponseSchema>

export const DomainNameSchema = v.pipe(
  v.object({
    ApiMappingSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(v.any(), v.description('The API mapping selection expression.')),
      ]),
    ),
    DomainName: v.intersect([
      StringWithLengthBetween1And512Schema,
      v.pipe(v.any(), v.description('The name of the DomainName resource.')),
    ]),
    DomainNameConfigurations: v.optional(
      v.intersect([
        DomainNameConfigurationsSchema,
        v.pipe(v.any(), v.description('The domain name configurations.')),
      ]),
    ),
    MutualTlsAuthentication: v.optional(
      v.intersect([
        MutualTlsAuthenticationSchema,
        v.pipe(
          v.any(),
          v.description('The mutual TLS authentication configuration for a custom domain name.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The collection of tags associated with a domain name.')),
      ]),
    ),
  }),
  v.description('Represents a domain name.'),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const ListOfDomainNameSchema = v.array(DomainNameSchema)

export type ListOfDomainName = v.InferOutput<typeof ListOfDomainNameSchema>

export const GetDomainNamesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfDomainNameSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetDomainNamesResponse = v.InferOutput<typeof GetDomainNamesResponseSchema>

export const GetIntegrationResultSchema = v.partial(
  v.object({
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        ),
      ),
    ]),
    ConnectionId: v.intersect([
      StringWithLengthBetween1And1024Schema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    ConnectionType: v.intersect([
      ConnectionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        ),
      ),
    ]),
    ContentHandlingStrategy: v.intersect([
      ContentHandlingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        ),
      ),
    ]),
    CredentialsArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        ),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('Represents the description of an integration.')),
    ]),
    IntegrationId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('Represents the identifier of an integration.')),
    ]),
    IntegrationMethod: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description("Specifies the integration's HTTP method type.")),
    ]),
    IntegrationResponseSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        ),
      ),
    ]),
    IntegrationSubtype: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(
        v.any(),
        v.description(
          'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        ),
      ),
    ]),
    IntegrationType: v.intersect([
      IntegrationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        ),
      ),
    ]),
    IntegrationUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        ),
      ),
    ]),
    PassthroughBehavior: v.intersect([
      PassthroughBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        ),
      ),
    ]),
    PayloadFormatVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        ),
      ),
    ]),
    RequestParameters: v.intersect([
      IntegrationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
      ),
    ]),
    RequestTemplates: v.intersect([
      TemplateMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    ResponseParameters: v.intersect([
      ResponseParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        ),
      ),
    ]),
    TemplateSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The template selection expression for the integration. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    TimeoutInMillis: v.intersect([
      IntegerWithLengthBetween50And30000Schema,
      v.pipe(
        v.any(),
        v.description(
          'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        ),
      ),
    ]),
    TlsConfig: v.intersect([
      TlsConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        ),
      ),
    ]),
  }),
)

export type GetIntegrationResult = v.InferOutput<typeof GetIntegrationResultSchema>

export const GetIntegrationResponseResponseSchema = v.partial(
  v.object({
    ContentHandlingStrategy: v.intersect([
      ContentHandlingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        ),
      ),
    ]),
    IntegrationResponseId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The integration response ID.')),
    ]),
    IntegrationResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The integration response key.')),
    ]),
    ResponseParameters: v.intersect([
      IntegrationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        ),
      ),
    ]),
    ResponseTemplates: v.intersect([
      TemplateMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        ),
      ),
    ]),
    TemplateSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description('The template selection expressions for the integration response.'),
      ),
    ]),
  }),
)

export type GetIntegrationResponseResponse = v.InferOutput<
  typeof GetIntegrationResponseResponseSchema
>

export const IntegrationResponseSchema = v.pipe(
  v.object({
    ContentHandlingStrategy: v.optional(
      v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          ),
        ),
      ]),
    ),
    IntegrationResponseId: v.optional(
      v.intersect([IdSchema, v.pipe(v.any(), v.description('The integration response ID.'))]),
    ),
    IntegrationResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The integration response key.')),
    ]),
    ResponseParameters: v.optional(
      v.intersect([
        IntegrationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
          ),
        ),
      ]),
    ),
    ResponseTemplates: v.optional(
      v.intersect([
        TemplateMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          ),
        ),
      ]),
    ),
    TemplateSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description('The template selection expressions for the integration response.'),
        ),
      ]),
    ),
  }),
  v.description('Represents an integration response.'),
)

export type IntegrationResponse = v.InferOutput<typeof IntegrationResponseSchema>

export const ListOfIntegrationResponseSchema = v.array(IntegrationResponseSchema)

export type ListOfIntegrationResponse = v.InferOutput<typeof ListOfIntegrationResponseSchema>

export const GetIntegrationResponsesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfIntegrationResponseSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetIntegrationResponsesResponse = v.InferOutput<
  typeof GetIntegrationResponsesResponseSchema
>

export const IntegrationSchema = v.pipe(
  v.partial(
    v.object({
      ApiGatewayManaged: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
          ),
        ),
      ]),
      ConnectionId: v.intersect([
        StringWithLengthBetween1And1024Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      ConnectionType: v.intersect([
        ConnectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
          ),
        ),
      ]),
      ContentHandlingStrategy: v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          ),
        ),
      ]),
      CredentialsArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
          ),
        ),
      ]),
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('Represents the description of an integration.')),
      ]),
      IntegrationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('Represents the identifier of an integration.')),
      ]),
      IntegrationMethod: v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description("Specifies the integration's HTTP method type.")),
      ]),
      IntegrationResponseSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
          ),
        ),
      ]),
      IntegrationSubtype: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(
          v.any(),
          v.description(
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
          ),
        ),
      ]),
      IntegrationType: v.intersect([
        IntegrationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
          ),
        ),
      ]),
      IntegrationUri: v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
          ),
        ),
      ]),
      PassthroughBehavior: v.intersect([
        PassthroughBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
          ),
        ),
      ]),
      PayloadFormatVersion: v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
          ),
        ),
      ]),
      RequestParameters: v.intersect([
        IntegrationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          ),
        ),
      ]),
      RequestTemplates: v.intersect([
        TemplateMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      ResponseParameters: v.intersect([
        ResponseParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
          ),
        ),
      ]),
      TemplateSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      TimeoutInMillis: v.intersect([
        IntegerWithLengthBetween50And30000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
          ),
        ),
      ]),
      TlsConfig: v.intersect([
        TlsConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents an integration.'),
)

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const ListOfIntegrationSchema = v.array(IntegrationSchema)

export type ListOfIntegration = v.InferOutput<typeof ListOfIntegrationSchema>

export const GetIntegrationsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfIntegrationSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetIntegrationsResponse = v.InferOutput<typeof GetIntegrationsResponseSchema>

export const GetModelResponseSchema = v.partial(
  v.object({
    ContentType: v.intersect([
      StringWithLengthBetween1And256Schema,
      v.pipe(
        v.any(),
        v.description('The content-type for the model, for example, "application/json".'),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the model.')),
    ]),
    ModelId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The model identifier.'))]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the model. Must be alphanumeric.')),
    ]),
    Schema: v.intersect([
      StringWithLengthBetween0And32KSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        ),
      ),
    ]),
  }),
)

export type GetModelResponse = v.InferOutput<typeof GetModelResponseSchema>

export const GetModelTemplateResponseSchema = v.partial(
  v.object({
    Value: v.intersect([StringSchema, v.pipe(v.any(), v.description('The template value.'))]),
  }),
)

export type GetModelTemplateResponse = v.InferOutput<typeof GetModelTemplateResponseSchema>

export const ModelSchema = v.pipe(
  v.object({
    ContentType: v.optional(
      v.intersect([
        StringWithLengthBetween1And256Schema,
        v.pipe(
          v.any(),
          v.description('The content-type for the model, for example, "application/json".'),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the model.')),
      ]),
    ),
    ModelId: v.optional(
      v.intersect([IdSchema, v.pipe(v.any(), v.description('The model identifier.'))]),
    ),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the model. Must be alphanumeric.')),
    ]),
    Schema: v.optional(
      v.intersect([
        StringWithLengthBetween0And32KSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a data model for an API. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html">Create Models and Mapping Templates for Request and Response Mappings</a>.',
  ),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const ListOfModelSchema = v.array(ModelSchema)

export type ListOfModel = v.InferOutput<typeof ListOfModelSchema>

export const GetModelsResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfModelSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetModelsResponse = v.InferOutput<typeof GetModelsResponseSchema>

export const GetRouteResultSchema = v.partial(
  v.object({
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        ),
      ),
    ]),
    ApiKeyRequired: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    AuthorizationScopes: v.intersect([
      AuthorizationScopesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        ),
      ),
    ]),
    AuthorizationType: v.intersect([
      AuthorizationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        ),
      ),
    ]),
    AuthorizerId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        ),
      ),
    ]),
    ModelSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The model selection expression for the route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    OperationName: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('The operation name for the route.')),
    ]),
    RequestModels: v.intersect([
      RouteModelsSchema,
      v.pipe(
        v.any(),
        v.description('The request models for the route. Supported only for WebSocket APIs.'),
      ),
    ]),
    RequestParameters: v.intersect([
      RouteParametersSchema,
      v.pipe(
        v.any(),
        v.description('The request parameters for the route. Supported only for WebSocket APIs.'),
      ),
    ]),
    RouteId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The route ID.'))]),
    RouteKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The route key for the route.')),
    ]),
    RouteResponseSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route response selection expression for the route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    Target: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The target for the route.')),
    ]),
  }),
)

export type GetRouteResult = v.InferOutput<typeof GetRouteResultSchema>

export const GetRouteResponseResponseSchema = v.partial(
  v.object({
    ModelSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    ResponseModels: v.intersect([
      RouteModelsSchema,
      v.pipe(v.any(), v.description('Represents the response models of a route response.')),
    ]),
    ResponseParameters: v.intersect([
      RouteParametersSchema,
      v.pipe(v.any(), v.description('Represents the response parameters of a route response.')),
    ]),
    RouteResponseId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('Represents the identifier of a route response.')),
    ]),
    RouteResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('Represents the route response key of a route response.')),
    ]),
  }),
)

export type GetRouteResponseResponse = v.InferOutput<typeof GetRouteResponseResponseSchema>

export const RouteResponseSchema = v.pipe(
  v.object({
    ModelSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    ResponseModels: v.optional(
      v.intersect([
        RouteModelsSchema,
        v.pipe(v.any(), v.description('Represents the response models of a route response.')),
      ]),
    ),
    ResponseParameters: v.optional(
      v.intersect([
        RouteParametersSchema,
        v.pipe(v.any(), v.description('Represents the response parameters of a route response.')),
      ]),
    ),
    RouteResponseId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('Represents the identifier of a route response.')),
      ]),
    ),
    RouteResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('Represents the route response key of a route response.')),
    ]),
  }),
  v.description('Represents a route response.'),
)

export type RouteResponse = v.InferOutput<typeof RouteResponseSchema>

export const ListOfRouteResponseSchema = v.array(RouteResponseSchema)

export type ListOfRouteResponse = v.InferOutput<typeof ListOfRouteResponseSchema>

export const GetRouteResponsesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfRouteResponseSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetRouteResponsesResponse = v.InferOutput<typeof GetRouteResponsesResponseSchema>

export const RouteSchema = v.pipe(
  v.object({
    ApiGatewayManaged: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
          ),
        ),
      ]),
    ),
    ApiKeyRequired: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    AuthorizationScopes: v.optional(
      v.intersect([
        AuthorizationScopesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
        ),
      ]),
    ),
    AuthorizationType: v.optional(
      v.intersect([
        AuthorizationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          ),
        ),
      ]),
    ),
    AuthorizerId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          ),
        ),
      ]),
    ),
    ModelSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The model selection expression for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    OperationName: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description('The operation name for the route.')),
      ]),
    ),
    RequestModels: v.optional(
      v.intersect([
        RouteModelsSchema,
        v.pipe(
          v.any(),
          v.description('The request models for the route. Supported only for WebSocket APIs.'),
        ),
      ]),
    ),
    RequestParameters: v.optional(
      v.intersect([
        RouteParametersSchema,
        v.pipe(
          v.any(),
          v.description('The request parameters for the route. Supported only for WebSocket APIs.'),
        ),
      ]),
    ),
    RouteId: v.optional(v.intersect([IdSchema, v.pipe(v.any(), v.description('The route ID.'))])),
    RouteKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The route key for the route.')),
    ]),
    RouteResponseSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    Target: v.optional(
      v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The target for the route.')),
      ]),
    ),
  }),
  v.description('Represents a route.'),
)

export type Route = v.InferOutput<typeof RouteSchema>

export const ListOfRouteSchema = v.array(RouteSchema)

export type ListOfRoute = v.InferOutput<typeof ListOfRouteSchema>

export const GetRoutesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfRouteSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetRoutesResponse = v.InferOutput<typeof GetRoutesResponseSchema>

export const GetStageResponseSchema = v.partial(
  v.object({
    AccessLogSettings: v.intersect([
      AccessLogSettingsSchema,
      v.pipe(v.any(), v.description('Settings for logging access in this stage.')),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        ),
      ),
    ]),
    AutoDeploy: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        ),
      ),
    ]),
    ClientCertificateId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the stage was created.')),
    ]),
    DefaultRouteSettings: v.intersect([
      RouteSettingsSchema,
      v.pipe(v.any(), v.description('Default route settings for the stage.')),
    ]),
    DeploymentId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        ),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the stage.')),
    ]),
    LastDeploymentStatusMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        ),
      ),
    ]),
    LastUpdatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the stage was last updated.')),
    ]),
    RouteSettings: v.intersect([
      RouteSettingsMapSchema,
      v.pipe(v.any(), v.description('Route settings for the stage, by routeKey.')),
    ]),
    StageName: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the stage.')),
    ]),
    StageVariables: v.intersect([
      StageVariablesMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The collection of tags. Each tag element is associated with a given resource.',
        ),
      ),
    ]),
  }),
)

export type GetStageResponse = v.InferOutput<typeof GetStageResponseSchema>

export const StageSchema = v.pipe(
  v.object({
    AccessLogSettings: v.optional(
      v.intersect([
        AccessLogSettingsSchema,
        v.pipe(v.any(), v.description('Settings for logging access in this stage.')),
      ]),
    ),
    ApiGatewayManaged: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
          ),
        ),
      ]),
    ),
    AutoDeploy: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          ),
        ),
      ]),
    ),
    ClientCertificateId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    CreatedDate: v.optional(
      v.intersect([
        TimestampIso8601Schema,
        v.pipe(v.any(), v.description('The timestamp when the stage was created.')),
      ]),
    ),
    DefaultRouteSettings: v.optional(
      v.intersect([
        RouteSettingsSchema,
        v.pipe(v.any(), v.description('Default route settings for the stage.')),
      ]),
    ),
    DeploymentId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the stage.')),
      ]),
    ),
    LastDeploymentStatusMessage: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
          ),
        ),
      ]),
    ),
    LastUpdatedDate: v.optional(
      v.intersect([
        TimestampIso8601Schema,
        v.pipe(v.any(), v.description('The timestamp when the stage was last updated.')),
      ]),
    ),
    RouteSettings: v.optional(
      v.intersect([
        RouteSettingsMapSchema,
        v.pipe(v.any(), v.description('Route settings for the stage, by routeKey.')),
      ]),
    ),
    StageName: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the stage.')),
    ]),
    StageVariables: v.optional(
      v.intersect([
        StageVariablesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents an API stage.'),
)

export type Stage = v.InferOutput<typeof StageSchema>

export const ListOfStageSchema = v.array(StageSchema)

export type ListOfStage = v.InferOutput<typeof ListOfStageSchema>

export const GetStagesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfStageSchema,
      v.pipe(v.any(), v.description('The elements from this collection.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetStagesResponse = v.InferOutput<typeof GetStagesResponseSchema>

export const GetTagsResponseSchema = v.partial(
  v.object({ Tags: v.intersect([TagsSchema, v.any()]) }),
)

export type GetTagsResponse = v.InferOutput<typeof GetTagsResponseSchema>

export const GetVpcLinkResponseSchema = v.partial(
  v.object({
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the VPC link was created.')),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the VPC link.')),
    ]),
    SecurityGroupIds: v.intersect([
      SecurityGroupIdListSchema,
      v.pipe(v.any(), v.description('A list of security group IDs for the VPC link.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdListSchema,
      v.pipe(v.any(), v.description('A list of subnet IDs to include in the VPC link.')),
    ]),
    Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('Tags for the VPC link.'))]),
    VpcLinkId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the VPC link.'))]),
    VpcLinkStatus: v.intersect([
      VpcLinkStatusSchema,
      v.pipe(v.any(), v.description('The status of the VPC link.')),
    ]),
    VpcLinkStatusMessage: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(
        v.any(),
        v.description('A message summarizing the cause of the status of the VPC link.'),
      ),
    ]),
    VpcLinkVersion: v.intersect([
      VpcLinkVersionSchema,
      v.pipe(v.any(), v.description('The version of the VPC link.')),
    ]),
  }),
)

export type GetVpcLinkResponse = v.InferOutput<typeof GetVpcLinkResponseSchema>

export const VpcLinkSchema = v.pipe(
  v.object({
    CreatedDate: v.optional(
      v.intersect([
        TimestampIso8601Schema,
        v.pipe(v.any(), v.description('The timestamp when the VPC link was created.')),
      ]),
    ),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the VPC link.')),
    ]),
    SecurityGroupIds: v.intersect([
      SecurityGroupIdListSchema,
      v.pipe(v.any(), v.description('A list of security group IDs for the VPC link.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdListSchema,
      v.pipe(v.any(), v.description('A list of subnet IDs to include in the VPC link.')),
    ]),
    Tags: v.optional(
      v.intersect([TagsSchema, v.pipe(v.any(), v.description('Tags for the VPC link.'))]),
    ),
    VpcLinkId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the VPC link.'))]),
    VpcLinkStatus: v.optional(
      v.intersect([
        VpcLinkStatusSchema,
        v.pipe(v.any(), v.description('The status of the VPC link.')),
      ]),
    ),
    VpcLinkStatusMessage: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(
          v.any(),
          v.description('A message summarizing the cause of the status of the VPC link.'),
        ),
      ]),
    ),
    VpcLinkVersion: v.optional(
      v.intersect([
        VpcLinkVersionSchema,
        v.pipe(v.any(), v.description('The version of the VPC link.')),
      ]),
    ),
  }),
  v.description('Represents a VPC link.'),
)

export type VpcLink = v.InferOutput<typeof VpcLinkSchema>

export const ListOfVpcLinkSchema = v.array(VpcLinkSchema)

export type ListOfVpcLink = v.InferOutput<typeof ListOfVpcLinkSchema>

export const GetVpcLinksResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ListOfVpcLinkSchema,
      v.pipe(v.any(), v.description('A collection of VPC links.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The next page of elements from this collection. Not valid for the last element of the collection.',
        ),
      ),
    ]),
  }),
)

export type GetVpcLinksResponse = v.InferOutput<typeof GetVpcLinksResponseSchema>

export const ImportApiResponseSchema = v.partial(
  v.object({
    ApiEndpoint: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        ),
      ),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        ),
      ),
    ]),
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API ID.'))]),
    ApiKeySelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        ),
      ),
    ]),
    CorsConfiguration: v.intersect([
      CorsSchema,
      v.pipe(v.any(), v.description('A CORS configuration. Supported only for HTTP APIs.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the API was created.')),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the API.')),
    ]),
    DisableSchemaValidation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    DisableExecuteApiEndpoint: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
      ),
    ]),
    ImportInfo: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the API.')),
    ]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The API protocol.')),
    ]),
    RouteSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('A collection of tags associated with the API.')),
    ]),
    Version: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('A version identifier for the API.')),
    ]),
    Warnings: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The warning messages reported when failonwarnings is turned on during API import.',
        ),
      ),
    ]),
  }),
)

export type ImportApiResponse = v.InferOutput<typeof ImportApiResponseSchema>

export const ReimportApiResponseSchema = v.partial(
  v.object({
    ApiEndpoint: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        ),
      ),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        ),
      ),
    ]),
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API ID.'))]),
    ApiKeySelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        ),
      ),
    ]),
    CorsConfiguration: v.intersect([
      CorsSchema,
      v.pipe(v.any(), v.description('A CORS configuration. Supported only for HTTP APIs.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the API was created.')),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the API.')),
    ]),
    DisableSchemaValidation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    DisableExecuteApiEndpoint: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
      ),
    ]),
    ImportInfo: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the API.')),
    ]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The API protocol.')),
    ]),
    RouteSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('A collection of tags associated with the API.')),
    ]),
    Version: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('A version identifier for the API.')),
    ]),
    Warnings: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The warning messages reported when failonwarnings is turned on during API import.',
        ),
      ),
    ]),
  }),
)

export type ReimportApiResponse = v.InferOutput<typeof ReimportApiResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UpdateApiResponseSchema = v.partial(
  v.object({
    ApiEndpoint: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        ),
      ),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        ),
      ),
    ]),
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API ID.'))]),
    ApiKeySelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        ),
      ),
    ]),
    CorsConfiguration: v.intersect([
      CorsSchema,
      v.pipe(v.any(), v.description('A CORS configuration. Supported only for HTTP APIs.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the API was created.')),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the API.')),
    ]),
    DisableSchemaValidation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    DisableExecuteApiEndpoint: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
      ),
    ]),
    ImportInfo: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the API.')),
    ]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The API protocol.')),
    ]),
    RouteSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('A collection of tags associated with the API.')),
    ]),
    Version: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('A version identifier for the API.')),
    ]),
    Warnings: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The warning messages reported when failonwarnings is turned on during API import.',
        ),
      ),
    ]),
  }),
)

export type UpdateApiResponse = v.InferOutput<typeof UpdateApiResponseSchema>

export const UpdateApiMappingResponseSchema = v.partial(
  v.object({
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API identifier.'))]),
    ApiMappingId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The API mapping identifier.')),
    ]),
    ApiMappingKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The API mapping key.')),
    ]),
    Stage: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The API stage.')),
    ]),
  }),
)

export type UpdateApiMappingResponse = v.InferOutput<typeof UpdateApiMappingResponseSchema>

export const UpdateAuthorizerResponseSchema = v.partial(
  v.object({
    AuthorizerCredentialsArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        ),
      ),
    ]),
    AuthorizerId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The authorizer identifier.')),
    ]),
    AuthorizerPayloadFormatVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        ),
      ),
    ]),
    AuthorizerResultTtlInSeconds: v.intersect([
      IntegerWithLengthBetween0And3600Schema,
      v.pipe(
        v.any(),
        v.description(
          'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        ),
      ),
    ]),
    AuthorizerType: v.intersect([
      AuthorizerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
      ),
    ]),
    AuthorizerUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        ),
      ),
    ]),
    EnableSimpleResponses: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        ),
      ),
    ]),
    IdentitySource: v.intersect([
      IdentitySourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        ),
      ),
    ]),
    IdentityValidationExpression: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(
        v.any(),
        v.description('The validation expression does not apply to the REQUEST authorizer.'),
      ),
    ]),
    JwtConfiguration: v.intersect([
      JWTConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the authorizer.')),
    ]),
  }),
)

export type UpdateAuthorizerResponse = v.InferOutput<typeof UpdateAuthorizerResponseSchema>

export const UpdateDeploymentResponseSchema = v.partial(
  v.object({
    AutoDeployed: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Specifies whether a deployment was automatically released.')),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The date and time when the Deployment resource was created.')),
    ]),
    DeploymentId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The identifier for the deployment.')),
    ]),
    DeploymentStatus: v.intersect([
      DeploymentStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status of the deployment: PENDING, FAILED, or SUCCEEDED.'),
      ),
    ]),
    DeploymentStatusMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('May contain additional feedback on the status of an API deployment.'),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description for the deployment.')),
    ]),
  }),
)

export type UpdateDeploymentResponse = v.InferOutput<typeof UpdateDeploymentResponseSchema>

export const UpdateDomainNameResponseSchema = v.partial(
  v.object({
    ApiMappingSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(v.any(), v.description('The API mapping selection expression.')),
    ]),
    DomainName: v.intersect([
      StringWithLengthBetween1And512Schema,
      v.pipe(v.any(), v.description('The name of the DomainName resource.')),
    ]),
    DomainNameConfigurations: v.intersect([
      DomainNameConfigurationsSchema,
      v.pipe(v.any(), v.description('The domain name configurations.')),
    ]),
    MutualTlsAuthentication: v.intersect([
      MutualTlsAuthenticationSchema,
      v.pipe(
        v.any(),
        v.description('The mutual TLS authentication configuration for a custom domain name.'),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The collection of tags associated with a domain name.')),
    ]),
  }),
)

export type UpdateDomainNameResponse = v.InferOutput<typeof UpdateDomainNameResponseSchema>

export const UpdateIntegrationResultSchema = v.partial(
  v.object({
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        ),
      ),
    ]),
    ConnectionId: v.intersect([
      StringWithLengthBetween1And1024Schema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        ),
      ),
    ]),
    ConnectionType: v.intersect([
      ConnectionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        ),
      ),
    ]),
    ContentHandlingStrategy: v.intersect([
      ContentHandlingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        ),
      ),
    ]),
    CredentialsArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        ),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('Represents the description of an integration.')),
    ]),
    IntegrationId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('Represents the identifier of an integration.')),
    ]),
    IntegrationMethod: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description("Specifies the integration's HTTP method type.")),
    ]),
    IntegrationResponseSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        ),
      ),
    ]),
    IntegrationSubtype: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(
        v.any(),
        v.description(
          'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        ),
      ),
    ]),
    IntegrationType: v.intersect([
      IntegrationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        ),
      ),
    ]),
    IntegrationUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        ),
      ),
    ]),
    PassthroughBehavior: v.intersect([
      PassthroughBehaviorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        ),
      ),
    ]),
    PayloadFormatVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        ),
      ),
    ]),
    RequestParameters: v.intersect([
      IntegrationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
      ),
    ]),
    RequestTemplates: v.intersect([
      TemplateMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    ResponseParameters: v.intersect([
      ResponseParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        ),
      ),
    ]),
    TemplateSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The template selection expression for the integration. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    TimeoutInMillis: v.intersect([
      IntegerWithLengthBetween50And30000Schema,
      v.pipe(
        v.any(),
        v.description(
          'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        ),
      ),
    ]),
    TlsConfig: v.intersect([
      TlsConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        ),
      ),
    ]),
  }),
)

export type UpdateIntegrationResult = v.InferOutput<typeof UpdateIntegrationResultSchema>

export const UpdateIntegrationResponseResponseSchema = v.partial(
  v.object({
    ContentHandlingStrategy: v.intersect([
      ContentHandlingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        ),
      ),
    ]),
    IntegrationResponseId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The integration response ID.')),
    ]),
    IntegrationResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The integration response key.')),
    ]),
    ResponseParameters: v.intersect([
      IntegrationParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        ),
      ),
    ]),
    ResponseTemplates: v.intersect([
      TemplateMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        ),
      ),
    ]),
    TemplateSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description('The template selection expressions for the integration response.'),
      ),
    ]),
  }),
)

export type UpdateIntegrationResponseResponse = v.InferOutput<
  typeof UpdateIntegrationResponseResponseSchema
>

export const UpdateModelResponseSchema = v.partial(
  v.object({
    ContentType: v.intersect([
      StringWithLengthBetween1And256Schema,
      v.pipe(
        v.any(),
        v.description('The content-type for the model, for example, "application/json".'),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the model.')),
    ]),
    ModelId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The model identifier.'))]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the model. Must be alphanumeric.')),
    ]),
    Schema: v.intersect([
      StringWithLengthBetween0And32KSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        ),
      ),
    ]),
  }),
)

export type UpdateModelResponse = v.InferOutput<typeof UpdateModelResponseSchema>

export const UpdateRouteResultSchema = v.partial(
  v.object({
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        ),
      ),
    ]),
    ApiKeyRequired: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    AuthorizationScopes: v.intersect([
      AuthorizationScopesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        ),
      ),
    ]),
    AuthorizationType: v.intersect([
      AuthorizationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        ),
      ),
    ]),
    AuthorizerId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        ),
      ),
    ]),
    ModelSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The model selection expression for the route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    OperationName: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(v.any(), v.description('The operation name for the route.')),
    ]),
    RequestModels: v.intersect([
      RouteModelsSchema,
      v.pipe(
        v.any(),
        v.description('The request models for the route. Supported only for WebSocket APIs.'),
      ),
    ]),
    RequestParameters: v.intersect([
      RouteParametersSchema,
      v.pipe(
        v.any(),
        v.description('The request parameters for the route. Supported only for WebSocket APIs.'),
      ),
    ]),
    RouteId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The route ID.'))]),
    RouteKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The route key for the route.')),
    ]),
    RouteResponseSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route response selection expression for the route. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    Target: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The target for the route.')),
    ]),
  }),
)

export type UpdateRouteResult = v.InferOutput<typeof UpdateRouteResultSchema>

export const UpdateRouteResponseResponseSchema = v.partial(
  v.object({
    ModelSelectionExpression: v.intersect([
      SelectionExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    ResponseModels: v.intersect([
      RouteModelsSchema,
      v.pipe(v.any(), v.description('Represents the response models of a route response.')),
    ]),
    ResponseParameters: v.intersect([
      RouteParametersSchema,
      v.pipe(v.any(), v.description('Represents the response parameters of a route response.')),
    ]),
    RouteResponseId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('Represents the identifier of a route response.')),
    ]),
    RouteResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('Represents the route response key of a route response.')),
    ]),
  }),
)

export type UpdateRouteResponseResponse = v.InferOutput<typeof UpdateRouteResponseResponseSchema>

export const UpdateStageResponseSchema = v.partial(
  v.object({
    AccessLogSettings: v.intersect([
      AccessLogSettingsSchema,
      v.pipe(v.any(), v.description('Settings for logging access in this stage.')),
    ]),
    ApiGatewayManaged: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        ),
      ),
    ]),
    AutoDeploy: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        ),
      ),
    ]),
    ClientCertificateId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        ),
      ),
    ]),
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the stage was created.')),
    ]),
    DefaultRouteSettings: v.intersect([
      RouteSettingsSchema,
      v.pipe(v.any(), v.description('Default route settings for the stage.')),
    ]),
    DeploymentId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        ),
      ),
    ]),
    Description: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(v.any(), v.description('The description of the stage.')),
    ]),
    LastDeploymentStatusMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        ),
      ),
    ]),
    LastUpdatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the stage was last updated.')),
    ]),
    RouteSettings: v.intersect([
      RouteSettingsMapSchema,
      v.pipe(v.any(), v.description('Route settings for the stage, by routeKey.')),
    ]),
    StageName: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the stage.')),
    ]),
    StageVariables: v.intersect([
      StageVariablesMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The collection of tags. Each tag element is associated with a given resource.',
        ),
      ),
    ]),
  }),
)

export type UpdateStageResponse = v.InferOutput<typeof UpdateStageResponseSchema>

export const UpdateVpcLinkResponseSchema = v.partial(
  v.object({
    CreatedDate: v.intersect([
      TimestampIso8601Schema,
      v.pipe(v.any(), v.description('The timestamp when the VPC link was created.')),
    ]),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the VPC link.')),
    ]),
    SecurityGroupIds: v.intersect([
      SecurityGroupIdListSchema,
      v.pipe(v.any(), v.description('A list of security group IDs for the VPC link.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdListSchema,
      v.pipe(v.any(), v.description('A list of subnet IDs to include in the VPC link.')),
    ]),
    Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('Tags for the VPC link.'))]),
    VpcLinkId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the VPC link.'))]),
    VpcLinkStatus: v.intersect([
      VpcLinkStatusSchema,
      v.pipe(v.any(), v.description('The status of the VPC link.')),
    ]),
    VpcLinkStatusMessage: v.intersect([
      StringWithLengthBetween0And1024Schema,
      v.pipe(
        v.any(),
        v.description('A message summarizing the cause of the status of the VPC link.'),
      ),
    ]),
    VpcLinkVersion: v.intersect([
      VpcLinkVersionSchema,
      v.pipe(v.any(), v.description('The version of the VPC link.')),
    ]),
  }),
)

export type UpdateVpcLinkResponse = v.InferOutput<typeof UpdateVpcLinkResponseSchema>

export const CreateApiMappingRequestSchema = v.pipe(
  v.object({
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API identifier.'))]),
    ApiMappingKey: v.optional(
      v.intersect([SelectionKeySchema, v.pipe(v.any(), v.description('The API mapping key.'))]),
    ),
    Stage: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The API stage.')),
    ]),
  }),
  v.description('Creates a new ApiMapping resource to represent an API mapping.'),
)

export type CreateApiMappingRequest = v.InferOutput<typeof CreateApiMappingRequestSchema>

export const CreateApiRequestSchema = v.pipe(
  v.object({
    ApiKeySelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
          ),
        ),
      ]),
    ),
    CorsConfiguration: v.optional(
      v.intersect([
        CorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          ),
        ),
      ]),
    ),
    CredentialsArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null. Currently, this property is not used for HTTP integrations. Supported only for HTTP APIs.",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the API.')),
      ]),
    ),
    DisableSchemaValidation: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    DisableExecuteApiEndpoint: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the API.')),
    ]),
    ProtocolType: v.intersect([
      ProtocolTypeSchema,
      v.pipe(v.any(), v.description('The API protocol.')),
    ]),
    RouteKey: v.optional(
      v.intersect([
        SelectionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "This property is part of quick create. If you don't specify a routeKey, a default route of $default is created. The $default route acts as a catch-all for any request made to your API, for a particular stage. The $default route key can't be modified. You can add routes after creating the API, and you can update the route keys of additional routes. Supported only for HTTP APIs.",
          ),
        ),
      ]),
    ),
    RouteSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    ),
    Target: v.optional(
      v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            'This property is part of quick create. Quick create produces an API with an integration, a default catch-all route, and a default stage which is configured to automatically deploy changes. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    ),
    Version: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description('A version identifier for the API.')),
      ]),
    ),
  }),
  v.description('Creates a new Api resource to represent an API.'),
)

export type CreateApiRequest = v.InferOutput<typeof CreateApiRequestSchema>

export const CreateAuthorizerRequestSchema = v.pipe(
  v.object({
    AuthorizerCredentialsArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
          ),
        ),
      ]),
    ),
    AuthorizerPayloadFormatVersion: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
          ),
        ),
      ]),
    ),
    AuthorizerResultTtlInSeconds: v.optional(
      v.intersect([
        IntegerWithLengthBetween0And3600Schema,
        v.pipe(
          v.any(),
          v.description(
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
          ),
        ),
      ]),
    ),
    AuthorizerType: v.intersect([
      AuthorizerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
      ),
    ]),
    AuthorizerUri: v.optional(
      v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
          ),
        ),
      ]),
    ),
    EnableSimpleResponses: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          ),
        ),
      ]),
    ),
    IdentitySource: v.intersect([
      IdentitySourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        ),
      ),
    ]),
    IdentityValidationExpression: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('This parameter is not used.')),
      ]),
    ),
    JwtConfiguration: v.optional(
      v.intersect([
        JWTConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the authorizer.')),
    ]),
  }),
  v.description('Creates a new Authorizer resource to represent an authorizer.'),
)

export type CreateAuthorizerRequest = v.InferOutput<typeof CreateAuthorizerRequestSchema>

export const CreateDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description for the deployment resource.')),
      ]),
      StageName: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(
          v.any(),
          v.description('The name of the Stage resource for the Deployment resource to create.'),
        ),
      ]),
    }),
  ),
  v.description('Creates a new Deployment resource to represent a deployment.'),
)

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const MutualTlsAuthenticationInputSchema = v.partial(
  v.object({
    TruststoreUri: v.intersect([
      UriWithLengthBetween1And2048Schema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
        ),
      ),
    ]),
    TruststoreVersion: v.intersect([
      StringWithLengthBetween1And64Schema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
        ),
      ),
    ]),
  }),
)

export type MutualTlsAuthenticationInput = v.InferOutput<typeof MutualTlsAuthenticationInputSchema>

export const CreateDomainNameRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      StringWithLengthBetween1And512Schema,
      v.pipe(v.any(), v.description('The domain name.')),
    ]),
    DomainNameConfigurations: v.optional(
      v.intersect([
        DomainNameConfigurationsSchema,
        v.pipe(v.any(), v.description('The domain name configurations.')),
      ]),
    ),
    MutualTlsAuthentication: v.optional(
      v.intersect([
        MutualTlsAuthenticationInputSchema,
        v.pipe(
          v.any(),
          v.description('The mutual TLS authentication configuration for a custom domain name.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The collection of tags associated with a domain name.')),
      ]),
    ),
  }),
  v.description('Creates a new DomainName resource to represent a domain name.'),
)

export type CreateDomainNameRequest = v.InferOutput<typeof CreateDomainNameRequestSchema>

export const TlsConfigInputSchema = v.pipe(
  v.partial(
    v.object({
      ServerNameToVerify: v.intersect([
        StringWithLengthBetween1And512Schema,
        v.pipe(
          v.any(),
          v.description(
            "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
  ),
)

export type TlsConfigInput = v.InferOutput<typeof TlsConfigInputSchema>

export const CreateIntegrationRequestSchema = v.pipe(
  v.object({
    ConnectionId: v.optional(
      v.intersect([
        StringWithLengthBetween1And1024Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    ),
    ConnectionType: v.optional(
      v.intersect([
        ConnectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
          ),
        ),
      ]),
    ),
    ContentHandlingStrategy: v.optional(
      v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          ),
        ),
      ]),
    ),
    CredentialsArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the integration.')),
      ]),
    ),
    IntegrationMethod: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description("Specifies the integration's HTTP method type.")),
      ]),
    ),
    IntegrationSubtype: v.optional(
      v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(
          v.any(),
          v.description(
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
          ),
        ),
      ]),
    ),
    IntegrationType: v.intersect([
      IntegrationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        ),
      ),
    ]),
    IntegrationUri: v.optional(
      v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
          ),
        ),
      ]),
    ),
    PassthroughBehavior: v.optional(
      v.intersect([
        PassthroughBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
          ),
        ),
      ]),
    ),
    PayloadFormatVersion: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
          ),
        ),
      ]),
    ),
    RequestParameters: v.optional(
      v.intersect([
        IntegrationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n               , where \n                  <replaceable>{location}</replaceable>\n                is querystring, path, or header; and \n                  <replaceable>{name}</replaceable>\n                must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          ),
        ),
      ]),
    ),
    RequestTemplates: v.optional(
      v.intersect([
        TemplateMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    ResponseParameters: v.optional(
      v.intersect([
        ResponseParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
          ),
        ),
      ]),
    ),
    TemplateSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(v.any(), v.description('The template selection expression for the integration.')),
      ]),
    ),
    TimeoutInMillis: v.optional(
      v.intersect([
        IntegerWithLengthBetween50And30000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
          ),
        ),
      ]),
    ),
    TlsConfig: v.optional(
      v.intersect([
        TlsConfigInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Creates a new Integration resource to represent an integration.'),
)

export type CreateIntegrationRequest = v.InferOutput<typeof CreateIntegrationRequestSchema>

export const CreateIntegrationResponseRequestSchema = v.pipe(
  v.object({
    ContentHandlingStrategy: v.optional(
      v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          ),
        ),
      ]),
    ),
    IntegrationResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The integration response key.')),
    ]),
    ResponseParameters: v.optional(
      v.intersect([
        IntegrationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where {name} is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where {name} is a valid and unique response header name and {JSON-expression} is a valid JSON expression without the $ prefix.',
          ),
        ),
      ]),
    ),
    ResponseTemplates: v.optional(
      v.intersect([
        TemplateMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          ),
        ),
      ]),
    ),
    TemplateSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template selection expression for the integration response. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Creates a new IntegrationResponse resource to represent an integration response.'),
)

export type CreateIntegrationResponseRequest = v.InferOutput<
  typeof CreateIntegrationResponseRequestSchema
>

export const CreateModelRequestSchema = v.pipe(
  v.object({
    ContentType: v.optional(
      v.intersect([
        StringWithLengthBetween1And256Schema,
        v.pipe(
          v.any(),
          v.description('The content-type for the model, for example, "application/json".'),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the model.')),
      ]),
    ),
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the model. Must be alphanumeric.')),
    ]),
    Schema: v.intersect([
      StringWithLengthBetween0And32KSchema,
      v.pipe(
        v.any(),
        v.description(
          'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        ),
      ),
    ]),
  }),
  v.description('Creates a new Model.'),
)

export type CreateModelRequest = v.InferOutput<typeof CreateModelRequestSchema>

export const CreateRouteRequestSchema = v.pipe(
  v.object({
    ApiKeyRequired: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    AuthorizationScopes: v.optional(
      v.intersect([
        AuthorizationScopesSchema,
        v.pipe(v.any(), v.description('The authorization scopes supported by this route.')),
      ]),
    ),
    AuthorizationType: v.optional(
      v.intersect([
        AuthorizationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          ),
        ),
      ]),
    ),
    AuthorizerId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          ),
        ),
      ]),
    ),
    ModelSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The model selection expression for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    OperationName: v.optional(
      v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description('The operation name for the route.')),
      ]),
    ),
    RequestModels: v.optional(
      v.intersect([
        RouteModelsSchema,
        v.pipe(
          v.any(),
          v.description('The request models for the route. Supported only for WebSocket APIs.'),
        ),
      ]),
    ),
    RequestParameters: v.optional(
      v.intersect([
        RouteParametersSchema,
        v.pipe(
          v.any(),
          v.description('The request parameters for the route. Supported only for WebSocket APIs.'),
        ),
      ]),
    ),
    RouteKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The route key for the route.')),
    ]),
    RouteResponseSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    Target: v.optional(
      v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The target for the route.')),
      ]),
    ),
  }),
  v.description('Creates a new Route resource to represent a route.'),
)

export type CreateRouteRequest = v.InferOutput<typeof CreateRouteRequestSchema>

export const CreateRouteResponseRequestSchema = v.pipe(
  v.object({
    ModelSelectionExpression: v.optional(
      v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The model selection expression for the route response. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    ResponseModels: v.optional(
      v.intersect([
        RouteModelsSchema,
        v.pipe(v.any(), v.description('The response models for the route response.')),
      ]),
    ),
    ResponseParameters: v.optional(
      v.intersect([
        RouteParametersSchema,
        v.pipe(v.any(), v.description('The route response parameters.')),
      ]),
    ),
    RouteResponseKey: v.intersect([
      SelectionKeySchema,
      v.pipe(v.any(), v.description('The route response key.')),
    ]),
  }),
  v.description('Creates a new RouteResponse resource to represent a route response.'),
)

export type CreateRouteResponseRequest = v.InferOutput<typeof CreateRouteResponseRequestSchema>

export const CreateStageRequestSchema = v.pipe(
  v.object({
    AccessLogSettings: v.optional(
      v.intersect([
        AccessLogSettingsSchema,
        v.pipe(v.any(), v.description('Settings for logging access in this stage.')),
      ]),
    ),
    AutoDeploy: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          ),
        ),
      ]),
    ),
    ClientCertificateId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    ),
    DefaultRouteSettings: v.optional(
      v.intersect([
        RouteSettingsSchema,
        v.pipe(v.any(), v.description('The default route settings for the stage.')),
      ]),
    ),
    DeploymentId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The deployment identifier of the API stage.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description for the API stage.')),
      ]),
    ),
    RouteSettings: v.optional(
      v.intersect([
        RouteSettingsMapSchema,
        v.pipe(v.any(), v.description('Route settings for the stage, by routeKey.')),
      ]),
    ),
    StageName: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the stage.')),
    ]),
    StageVariables: v.optional(
      v.intersect([
        StageVariablesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Creates a new Stage resource to represent a stage.'),
)

export type CreateStageRequest = v.InferOutput<typeof CreateStageRequestSchema>

export const CreateVpcLinkRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringWithLengthBetween1And128Schema,
      v.pipe(v.any(), v.description('The name of the VPC link.')),
    ]),
    SecurityGroupIds: v.optional(
      v.intersect([
        SecurityGroupIdListSchema,
        v.pipe(v.any(), v.description('A list of security group IDs for the VPC link.')),
      ]),
    ),
    SubnetIds: v.intersect([
      SubnetIdListSchema,
      v.pipe(v.any(), v.description('A list of subnet IDs to include in the VPC link.')),
    ]),
    Tags: v.optional(v.intersect([TagsSchema, v.pipe(v.any(), v.description('A list of tags.'))])),
  }),
  v.description('Creates a VPC link'),
)

export type CreateVpcLinkRequest = v.InferOutput<typeof CreateVpcLinkRequestSchema>

export const DeleteAccessLogSettingsRequestSchema = v.partial(v.object({}))

export type DeleteAccessLogSettingsRequest = v.InferOutput<
  typeof DeleteAccessLogSettingsRequestSchema
>

export const DeleteApiMappingRequestSchema = v.partial(v.object({}))

export type DeleteApiMappingRequest = v.InferOutput<typeof DeleteApiMappingRequestSchema>

export const DeleteApiRequestSchema = v.partial(v.object({}))

export type DeleteApiRequest = v.InferOutput<typeof DeleteApiRequestSchema>

export const DeleteAuthorizerRequestSchema = v.partial(v.object({}))

export type DeleteAuthorizerRequest = v.InferOutput<typeof DeleteAuthorizerRequestSchema>

export const DeleteCorsConfigurationRequestSchema = v.partial(v.object({}))

export type DeleteCorsConfigurationRequest = v.InferOutput<
  typeof DeleteCorsConfigurationRequestSchema
>

export const DeleteDeploymentRequestSchema = v.partial(v.object({}))

export type DeleteDeploymentRequest = v.InferOutput<typeof DeleteDeploymentRequestSchema>

export const DeleteDomainNameRequestSchema = v.partial(v.object({}))

export type DeleteDomainNameRequest = v.InferOutput<typeof DeleteDomainNameRequestSchema>

export const DeleteIntegrationRequestSchema = v.partial(v.object({}))

export type DeleteIntegrationRequest = v.InferOutput<typeof DeleteIntegrationRequestSchema>

export const DeleteIntegrationResponseRequestSchema = v.partial(v.object({}))

export type DeleteIntegrationResponseRequest = v.InferOutput<
  typeof DeleteIntegrationResponseRequestSchema
>

export const DeleteModelRequestSchema = v.partial(v.object({}))

export type DeleteModelRequest = v.InferOutput<typeof DeleteModelRequestSchema>

export const DeleteRouteRequestSchema = v.partial(v.object({}))

export type DeleteRouteRequest = v.InferOutput<typeof DeleteRouteRequestSchema>

export const DeleteRouteRequestParameterRequestSchema = v.partial(v.object({}))

export type DeleteRouteRequestParameterRequest = v.InferOutput<
  typeof DeleteRouteRequestParameterRequestSchema
>

export const DeleteRouteResponseRequestSchema = v.partial(v.object({}))

export type DeleteRouteResponseRequest = v.InferOutput<typeof DeleteRouteResponseRequestSchema>

export const DeleteRouteSettingsRequestSchema = v.partial(v.object({}))

export type DeleteRouteSettingsRequest = v.InferOutput<typeof DeleteRouteSettingsRequestSchema>

export const DeleteStageRequestSchema = v.partial(v.object({}))

export type DeleteStageRequest = v.InferOutput<typeof DeleteStageRequestSchema>

export const DeleteVpcLinkRequestSchema = v.partial(v.object({}))

export type DeleteVpcLinkRequest = v.InferOutput<typeof DeleteVpcLinkRequestSchema>

export const ExportApiRequestSchema = v.partial(v.object({}))

export type ExportApiRequest = v.InferOutput<typeof ExportApiRequestSchema>

export const ResetAuthorizersCacheRequestSchema = v.partial(v.object({}))

export type ResetAuthorizersCacheRequest = v.InferOutput<typeof ResetAuthorizersCacheRequestSchema>

export const GetApiMappingRequestSchema = v.partial(v.object({}))

export type GetApiMappingRequest = v.InferOutput<typeof GetApiMappingRequestSchema>

export const GetApiMappingsRequestSchema = v.partial(v.object({}))

export type GetApiMappingsRequest = v.InferOutput<typeof GetApiMappingsRequestSchema>

export const GetApiRequestSchema = v.partial(v.object({}))

export type GetApiRequest = v.InferOutput<typeof GetApiRequestSchema>

export const GetApisRequestSchema = v.partial(v.object({}))

export type GetApisRequest = v.InferOutput<typeof GetApisRequestSchema>

export const GetAuthorizerRequestSchema = v.partial(v.object({}))

export type GetAuthorizerRequest = v.InferOutput<typeof GetAuthorizerRequestSchema>

export const GetAuthorizersRequestSchema = v.partial(v.object({}))

export type GetAuthorizersRequest = v.InferOutput<typeof GetAuthorizersRequestSchema>

export const GetDeploymentRequestSchema = v.partial(v.object({}))

export type GetDeploymentRequest = v.InferOutput<typeof GetDeploymentRequestSchema>

export const GetDeploymentsRequestSchema = v.partial(v.object({}))

export type GetDeploymentsRequest = v.InferOutput<typeof GetDeploymentsRequestSchema>

export const GetDomainNameRequestSchema = v.partial(v.object({}))

export type GetDomainNameRequest = v.InferOutput<typeof GetDomainNameRequestSchema>

export const GetDomainNamesRequestSchema = v.partial(v.object({}))

export type GetDomainNamesRequest = v.InferOutput<typeof GetDomainNamesRequestSchema>

export const GetIntegrationRequestSchema = v.partial(v.object({}))

export type GetIntegrationRequest = v.InferOutput<typeof GetIntegrationRequestSchema>

export const GetIntegrationResponseRequestSchema = v.partial(v.object({}))

export type GetIntegrationResponseRequest = v.InferOutput<
  typeof GetIntegrationResponseRequestSchema
>

export const GetIntegrationResponsesRequestSchema = v.partial(v.object({}))

export type GetIntegrationResponsesRequest = v.InferOutput<
  typeof GetIntegrationResponsesRequestSchema
>

export const GetIntegrationsRequestSchema = v.partial(v.object({}))

export type GetIntegrationsRequest = v.InferOutput<typeof GetIntegrationsRequestSchema>

export const GetModelRequestSchema = v.partial(v.object({}))

export type GetModelRequest = v.InferOutput<typeof GetModelRequestSchema>

export const GetModelTemplateRequestSchema = v.partial(v.object({}))

export type GetModelTemplateRequest = v.InferOutput<typeof GetModelTemplateRequestSchema>

export const GetModelsRequestSchema = v.partial(v.object({}))

export type GetModelsRequest = v.InferOutput<typeof GetModelsRequestSchema>

export const GetRouteRequestSchema = v.partial(v.object({}))

export type GetRouteRequest = v.InferOutput<typeof GetRouteRequestSchema>

export const GetRouteResponseRequestSchema = v.partial(v.object({}))

export type GetRouteResponseRequest = v.InferOutput<typeof GetRouteResponseRequestSchema>

export const GetRouteResponsesRequestSchema = v.partial(v.object({}))

export type GetRouteResponsesRequest = v.InferOutput<typeof GetRouteResponsesRequestSchema>

export const GetRoutesRequestSchema = v.partial(v.object({}))

export type GetRoutesRequest = v.InferOutput<typeof GetRoutesRequestSchema>

export const GetStageRequestSchema = v.partial(v.object({}))

export type GetStageRequest = v.InferOutput<typeof GetStageRequestSchema>

export const GetStagesRequestSchema = v.partial(v.object({}))

export type GetStagesRequest = v.InferOutput<typeof GetStagesRequestSchema>

export const GetTagsRequestSchema = v.partial(v.object({}))

export type GetTagsRequest = v.InferOutput<typeof GetTagsRequestSchema>

export const GetVpcLinkRequestSchema = v.partial(v.object({}))

export type GetVpcLinkRequest = v.InferOutput<typeof GetVpcLinkRequestSchema>

export const GetVpcLinksRequestSchema = v.partial(v.object({}))

export type GetVpcLinksRequest = v.InferOutput<typeof GetVpcLinksRequestSchema>

export const ImportApiRequestSchema = v.pipe(
  v.object({
    Body: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The OpenAPI definition. Supported only for HTTP APIs.')),
    ]),
  }),
  v.description(''),
)

export type ImportApiRequest = v.InferOutput<typeof ImportApiRequestSchema>

export const ReimportApiRequestSchema = v.pipe(
  v.object({
    Body: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The OpenAPI definition. Supported only for HTTP APIs.')),
    ]),
  }),
  v.description(''),
)

export type ReimportApiRequest = v.InferOutput<typeof ReimportApiRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Creates a new Tag resource to represent a tag.'),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApiMappingRequestSchema = v.pipe(
  v.object({
    ApiId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The API identifier.'))]),
    ApiMappingKey: v.optional(
      v.intersect([SelectionKeySchema, v.pipe(v.any(), v.description('The API mapping key.'))]),
    ),
    Stage: v.optional(
      v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The API stage.')),
      ]),
    ),
  }),
  v.description('Updates an ApiMapping.'),
)

export type UpdateApiMappingRequest = v.InferOutput<typeof UpdateApiMappingRequestSchema>

export const UpdateApiRequestSchema = v.pipe(
  v.partial(
    v.object({
      ApiKeySelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
          ),
        ),
      ]),
      CorsConfiguration: v.intersect([
        CorsSchema,
        v.pipe(v.any(), v.description('A CORS configuration. Supported only for HTTP APIs.')),
      ]),
      CredentialsArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, don't specify this parameter. Currently, this property is not used for HTTP integrations. If provided, this value replaces the credentials associated with the quick create integration. Supported only for HTTP APIs.",
          ),
        ),
      ]),
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the API.')),
      ]),
      DisableSchemaValidation: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      DisableExecuteApiEndpoint: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          ),
        ),
      ]),
      Name: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The name of the API.')),
      ]),
      RouteKey: v.intersect([
        SelectionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'This property is part of quick create. If not specified, the route created using quick create is kept. Otherwise, this value replaces the route key of the quick create route. Additional routes may still be added after the API is updated. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      RouteSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
          ),
        ),
      ]),
      Target: v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            "This property is part of quick create. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. The value provided updates the integration URI and integration type. You can update a quick-created target, but you can't remove it from an API. Supported only for HTTP APIs.",
          ),
        ),
      ]),
      Version: v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description('A version identifier for the API.')),
      ]),
    }),
  ),
  v.description('Updates an Api.'),
)

export type UpdateApiRequest = v.InferOutput<typeof UpdateApiRequestSchema>

export const UpdateAuthorizerRequestSchema = v.pipe(
  v.partial(
    v.object({
      AuthorizerCredentialsArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter.",
          ),
        ),
      ]),
      AuthorizerPayloadFormatVersion: v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
          ),
        ),
      ]),
      AuthorizerResultTtlInSeconds: v.intersect([
        IntegerWithLengthBetween0And3600Schema,
        v.pipe(
          v.any(),
          v.description(
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
          ),
        ),
      ]),
      AuthorizerType: v.intersect([
        AuthorizerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          ),
        ),
      ]),
      AuthorizerUri: v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
          ),
        ),
      ]),
      EnableSimpleResponses: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          ),
        ),
      ]),
      IdentitySource: v.intersect([
        IdentitySourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
          ),
        ),
      ]),
      IdentityValidationExpression: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('This parameter is not used.')),
      ]),
      JwtConfiguration: v.intersect([
        JWTConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      Name: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The name of the authorizer.')),
      ]),
    }),
  ),
  v.description('Updates an Authorizer.'),
)

export type UpdateAuthorizerRequest = v.InferOutput<typeof UpdateAuthorizerRequestSchema>

export const UpdateDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description for the deployment resource.')),
      ]),
    }),
  ),
  v.description('Updates a Deployment.'),
)

export type UpdateDeploymentRequest = v.InferOutput<typeof UpdateDeploymentRequestSchema>

export const UpdateDomainNameRequestSchema = v.pipe(
  v.partial(
    v.object({
      DomainNameConfigurations: v.intersect([
        DomainNameConfigurationsSchema,
        v.pipe(v.any(), v.description('The domain name configurations.')),
      ]),
      MutualTlsAuthentication: v.intersect([
        MutualTlsAuthenticationInputSchema,
        v.pipe(
          v.any(),
          v.description('The mutual TLS authentication configuration for a custom domain name.'),
        ),
      ]),
    }),
  ),
  v.description('Updates a DomainName.'),
)

export type UpdateDomainNameRequest = v.InferOutput<typeof UpdateDomainNameRequestSchema>

export const UpdateIntegrationRequestSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionId: v.intersect([
        StringWithLengthBetween1And1024Schema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
          ),
        ),
      ]),
      ConnectionType: v.intersect([
        ConnectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
          ),
        ),
      ]),
      ContentHandlingStrategy: v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          ),
        ),
      ]),
      CredentialsArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
          ),
        ),
      ]),
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the integration')),
      ]),
      IntegrationMethod: v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description("Specifies the integration's HTTP method type.")),
      ]),
      IntegrationSubtype: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(
          v.any(),
          v.description(
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
          ),
        ),
      ]),
      IntegrationType: v.intersect([
        IntegrationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
          ),
        ),
      ]),
      IntegrationUri: v.intersect([
        UriWithLengthBetween1And2048Schema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
          ),
        ),
      ]),
      PassthroughBehavior: v.intersect([
        PassthroughBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
          ),
        ),
      ]),
      PayloadFormatVersion: v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
          ),
        ),
      ]),
      RequestParameters: v.intersect([
        IntegrationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.">Transforming API requests and responses</a>.</p>',
          ),
        ),
      ]),
      RequestTemplates: v.intersect([
        TemplateMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      ResponseParameters: v.intersect([
        ResponseParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
          ),
        ),
      ]),
      TemplateSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(v.any(), v.description('The template selection expression for the integration.')),
      ]),
      TimeoutInMillis: v.intersect([
        IntegerWithLengthBetween50And30000Schema,
        v.pipe(
          v.any(),
          v.description(
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
          ),
        ),
      ]),
      TlsConfig: v.intersect([
        TlsConfigInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates an Integration.'),
)

export type UpdateIntegrationRequest = v.InferOutput<typeof UpdateIntegrationRequestSchema>

export const UpdateIntegrationResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      ContentHandlingStrategy: v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          ),
        ),
      ]),
      IntegrationResponseKey: v.intersect([
        SelectionKeySchema,
        v.pipe(v.any(), v.description('The integration response key.')),
      ]),
      ResponseParameters: v.intersect([
        IntegrationParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.<replaceable>{name}</replaceable>\n               , where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.<replaceable>{name}</replaceable>\n                or integration.response.body.<replaceable>{JSON-expression}</replaceable>\n               , where \n                  <replaceable>{name}</replaceable>\n                is a valid and unique response header name and \n                  <replaceable>{JSON-expression}</replaceable>\n                is a valid JSON expression without the $ prefix.',
          ),
        ),
      ]),
      ResponseTemplates: v.intersect([
        TemplateMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          ),
        ),
      ]),
      TemplateSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The template selection expression for the integration response. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates an IntegrationResponses.'),
)

export type UpdateIntegrationResponseRequest = v.InferOutput<
  typeof UpdateIntegrationResponseRequestSchema
>

export const UpdateModelRequestSchema = v.pipe(
  v.partial(
    v.object({
      ContentType: v.intersect([
        StringWithLengthBetween1And256Schema,
        v.pipe(
          v.any(),
          v.description('The content-type for the model, for example, "application/json".'),
        ),
      ]),
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description of the model.')),
      ]),
      Name: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The name of the model.')),
      ]),
      Schema: v.intersect([
        StringWithLengthBetween0And32KSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates a Model.'),
)

export type UpdateModelRequest = v.InferOutput<typeof UpdateModelRequestSchema>

export const UpdateRouteRequestSchema = v.pipe(
  v.partial(
    v.object({
      ApiKeyRequired: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      AuthorizationScopes: v.intersect([
        AuthorizationScopesSchema,
        v.pipe(v.any(), v.description('The authorization scopes supported by this route.')),
      ]),
      AuthorizationType: v.intersect([
        AuthorizationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          ),
        ),
      ]),
      AuthorizerId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          ),
        ),
      ]),
      ModelSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The model selection expression for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      OperationName: v.intersect([
        StringWithLengthBetween1And64Schema,
        v.pipe(v.any(), v.description('The operation name for the route.')),
      ]),
      RequestModels: v.intersect([
        RouteModelsSchema,
        v.pipe(
          v.any(),
          v.description('The request models for the route. Supported only for WebSocket APIs.'),
        ),
      ]),
      RequestParameters: v.intersect([
        RouteParametersSchema,
        v.pipe(
          v.any(),
          v.description('The request parameters for the route. Supported only for WebSocket APIs.'),
        ),
      ]),
      RouteKey: v.intersect([
        SelectionKeySchema,
        v.pipe(v.any(), v.description('The route key for the route.')),
      ]),
      RouteResponseSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      Target: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The target for the route.')),
      ]),
    }),
  ),
  v.description('Updates a Route.'),
)

export type UpdateRouteRequest = v.InferOutput<typeof UpdateRouteRequestSchema>

export const UpdateRouteResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      ModelSelectionExpression: v.intersect([
        SelectionExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The model selection expression for the route response. Supported only for WebSocket APIs.',
          ),
        ),
      ]),
      ResponseModels: v.intersect([
        RouteModelsSchema,
        v.pipe(v.any(), v.description('The response models for the route response.')),
      ]),
      ResponseParameters: v.intersect([
        RouteParametersSchema,
        v.pipe(v.any(), v.description('The route response parameters.')),
      ]),
      RouteResponseKey: v.intersect([
        SelectionKeySchema,
        v.pipe(v.any(), v.description('The route response key.')),
      ]),
    }),
  ),
  v.description('Updates a RouteResponse.'),
)

export type UpdateRouteResponseRequest = v.InferOutput<typeof UpdateRouteResponseRequestSchema>

export const UpdateStageRequestSchema = v.pipe(
  v.partial(
    v.object({
      AccessLogSettings: v.intersect([
        AccessLogSettingsSchema,
        v.pipe(v.any(), v.description('Settings for logging access in this stage.')),
      ]),
      AutoDeploy: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          ),
        ),
      ]),
      ClientCertificateId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The identifier of a client certificate for a Stage.')),
      ]),
      DefaultRouteSettings: v.intersect([
        RouteSettingsSchema,
        v.pipe(v.any(), v.description('The default route settings for the stage.')),
      ]),
      DeploymentId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The deployment identifier for the API stage. Can't be updated if autoDeploy is enabled.",
          ),
        ),
      ]),
      Description: v.intersect([
        StringWithLengthBetween0And1024Schema,
        v.pipe(v.any(), v.description('The description for the API stage.')),
      ]),
      RouteSettings: v.intersect([
        RouteSettingsMapSchema,
        v.pipe(v.any(), v.description('Route settings for the stage.')),
      ]),
      StageVariables: v.intersect([
        StageVariablesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates a Stage.'),
)

export type UpdateStageRequest = v.InferOutput<typeof UpdateStageRequestSchema>

export const UpdateVpcLinkRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringWithLengthBetween1And128Schema,
        v.pipe(v.any(), v.description('The name of the VPC link.')),
      ]),
    }),
  ),
  v.description('Updates a VPC link.'),
)

export type UpdateVpcLinkRequest = v.InferOutput<typeof UpdateVpcLinkRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV2ApisHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetApisResponseSchema,
})

export const putV2ApisHandler = defineHandler({
  query: v.partial(
    v.object({
      basepath: v.string(),
      failOnWarnings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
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
  json: v.object({
    body: v.pipe(
      v.string(),
      v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
    ),
  }),
  response: ImportApiResponseSchema,
})

export const postV2ApisHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    apiKeySelectionExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
    ),
    corsConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AllowCredentials: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            AllowHeaders: v.intersect([
              CorsHeaderListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            AllowMethods: v.intersect([
              CorsMethodListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            AllowOrigins: v.intersect([
              CorsOriginListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            ExposeHeaders: v.intersect([
              CorsHeaderListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            MaxAge: v.intersect([
              IntegerWithLengthBetweenMinus1And86400Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        ),
      ),
    ),
    credentialsArn: v.optional(
      v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
    ),
    disableSchemaValidation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
      ),
    ),
    disableExecuteApiEndpoint: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    protocolType: v.pipe(
      v.picklist(['WEBSOCKET', 'HTTP']),
      v.description('Represents a protocol type.'),
    ),
    routeKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
    ),
    routeSelectionExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And1600Schema),
        v.description('Represents a collection of tags associated with the resource.'),
      ),
    ),
    target: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representation of a URI with a length between [1-2048].'),
      ),
    ),
    version: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-64].')),
    ),
  }),
  response: CreateApiResponseSchema,
})

export const getV2DomainnamesDomainNameApimappingsHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetApiMappingsResponseSchema,
})

export const postV2DomainnamesDomainNameApimappingsHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  header: v.partial(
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
  json: v.object({
    apiId: v.pipe(v.string(), v.description('The identifier.')),
    apiMappingKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
    ),
    stage: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
  }),
  response: CreateApiMappingResponseSchema,
})

export const getV2ApisApiIdAuthorizersHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetAuthorizersResponseSchema,
})

export const postV2ApisApiIdAuthorizersHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  json: v.object({
    authorizerCredentialsArn: v.optional(
      v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
    ),
    authorizerPayloadFormatVersion: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-64].')),
    ),
    authorizerResultTtlInSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
        v.description('An integer with a value between [0-3600].'),
      ),
    ),
    authorizerType: v.pipe(
      v.picklist(['REQUEST', 'JWT']),
      v.description(
        'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
      ),
    ),
    authorizerUri: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representation of a URI with a length between [1-2048].'),
      ),
    ),
    enableSimpleResponses: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        ),
      ),
    ),
    identitySource: v.pipe(
      v.array(StringSchema),
      v.description(
        'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
      ),
    ),
    identityValidationExpression: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
    ),
    jwtConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Audience: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            Issuer: v.intersect([
              UriWithLengthBetween1And2048Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
  }),
  response: CreateAuthorizerResponseSchema,
})

export const getV2ApisApiIdDeploymentsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetDeploymentsResponseSchema,
})

export const postV2ApisApiIdDeploymentsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      stageName: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    }),
  ),
  response: CreateDeploymentResponseSchema,
})

export const getV2DomainnamesHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetDomainNamesResponseSchema,
})

export const postV2DomainnamesHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    domainName: v.pipe(v.string(), v.description('A string with a length between [1-512].')),
    domainNameConfigurations: v.optional(
      v.pipe(
        v.array(DomainNameConfigurationSchema),
        v.description('The domain name configurations.'),
      ),
    ),
    mutualTlsAuthentication: v.optional(
      v.pipe(
        v.partial(
          v.object({
            TruststoreUri: v.intersect([
              UriWithLengthBetween1And2048Schema,
              v.pipe(
                v.any(),
                v.description(
                  'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                ),
              ),
            ]),
            TruststoreVersion: v.intersect([
              StringWithLengthBetween1And64Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The mutual TLS authentication configuration for a custom domain name.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And1600Schema),
        v.description('Represents a collection of tags associated with the resource.'),
      ),
    ),
  }),
  response: CreateDomainNameResponseSchema,
})

export const getV2ApisApiIdIntegrationsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetIntegrationsResponseSchema,
})

export const postV2ApisApiIdIntegrationsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  json: v.object({
    connectionId: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-1024].')),
    ),
    connectionType: v.optional(
      v.pipe(v.picklist(['INTERNET', 'VPC_LINK']), v.description('Represents a connection type.')),
    ),
    contentHandlingStrategy: v.optional(
      v.pipe(
        v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
        v.description(
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        ),
      ),
    ),
    credentialsArn: v.optional(
      v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
    ),
    integrationMethod: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-64].')),
    ),
    integrationSubtype: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    ),
    integrationType: v.pipe(
      v.picklist(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
      v.description('Represents an API method integration type.'),
    ),
    integrationUri: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representation of a URI with a length between [1-2048].'),
      ),
    ),
    passthroughBehavior: v.optional(
      v.pipe(
        v.picklist(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES']),
        v.description(
          'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        ),
      ),
    ),
    payloadFormatVersion: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-64].')),
    ),
    requestParameters: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And512Schema),
        v.description(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
      ),
    ),
    requestTemplates: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween0And32KSchema),
        v.description(
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        ),
      ),
    ),
    responseParameters: v.optional(
      v.pipe(
        v.record(v.string(), IntegrationParametersSchema),
        v.description(
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
        ),
      ),
    ),
    templateSelectionExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
    ),
    timeoutInMillis: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(30000)),
        v.description('An integer with a value between [50-30000].'),
      ),
    ),
    tlsConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ServerNameToVerify: v.intersect([
              StringWithLengthBetween1And512Schema,
              v.pipe(
                v.any(),
                v.description(
                  "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        ),
      ),
    ),
  }),
  response: CreateIntegrationResultSchema,
})

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler = defineHandler({
  param: v.object({ apiId: v.string(), integrationId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetIntegrationResponsesResponseSchema,
})

export const postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler = defineHandler({
  param: v.object({ apiId: v.string(), integrationId: v.string() }),
  header: v.partial(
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
  json: v.object({
    contentHandlingStrategy: v.optional(
      v.pipe(
        v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
        v.description(
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        ),
      ),
    ),
    integrationResponseKey: v.pipe(
      v.string(),
      v.description(
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      ),
    ),
    responseParameters: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And512Schema),
        v.description(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
      ),
    ),
    responseTemplates: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween0And32KSchema),
        v.description(
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        ),
      ),
    ),
    templateSelectionExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
    ),
  }),
  response: CreateIntegrationResponseResponseSchema,
})

export const getV2ApisApiIdModelsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetModelsResponseSchema,
})

export const postV2ApisApiIdModelsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  json: v.object({
    contentType: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-256].')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
    ),
    name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    schema: v.pipe(v.string(), v.description('A string with a length between [0-32768].')),
  }),
  response: CreateModelResponseSchema,
})

export const getV2ApisApiIdRoutesHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetRoutesResponseSchema,
})

export const postV2ApisApiIdRoutesHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  json: v.object({
    apiKeyRequired: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        ),
      ),
    ),
    authorizationScopes: v.optional(
      v.pipe(
        v.array(StringWithLengthBetween1And64Schema),
        v.description(
          'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        ),
      ),
    ),
    authorizationType: v.optional(
      v.pipe(
        v.picklist(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT']),
        v.description(
          'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        ),
      ),
    ),
    authorizerId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
    modelSelectionExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
    ),
    operationName: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-64].')),
    ),
    requestModels: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And128Schema),
        v.description('The route models.'),
      ),
    ),
    requestParameters: v.optional(
      v.pipe(
        v.record(v.string(), ParameterConstraintsSchema),
        v.description('The route parameters.'),
      ),
    ),
    routeKey: v.pipe(
      v.string(),
      v.description(
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      ),
    ),
    routeResponseSelectionExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
    ),
    target: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    ),
  }),
  response: CreateRouteResultSchema,
})

export const getV2ApisApiIdRoutesRouteIdRouteresponsesHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetRouteResponsesResponseSchema,
})

export const postV2ApisApiIdRoutesRouteIdRouteresponsesHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string() }),
  header: v.partial(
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
  json: v.object({
    modelSelectionExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
    ),
    responseModels: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And128Schema),
        v.description('The route models.'),
      ),
    ),
    responseParameters: v.optional(
      v.pipe(
        v.record(v.string(), ParameterConstraintsSchema),
        v.description('The route parameters.'),
      ),
    ),
    routeResponseKey: v.pipe(
      v.string(),
      v.description(
        'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
      ),
    ),
  }),
  response: CreateRouteResponseResponseSchema,
})

export const getV2ApisApiIdStagesHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetStagesResponseSchema,
})

export const postV2ApisApiIdStagesHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  json: v.object({
    accessLogSettings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DestinationArn: v.intersect([
              ArnSchema,
              v.pipe(
                v.any(),
                v.description('The ARN of the CloudWatch Logs log group to receive access logs.'),
              ),
            ]),
            Format: v.intersect([
              StringWithLengthBetween1And1024Schema,
              v.pipe(
                v.any(),
                v.description(
                  'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Settings for logging access in a stage.'),
      ),
    ),
    autoDeploy: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        ),
      ),
    ),
    clientCertificateId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
    defaultRouteSettings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DataTraceEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                ),
              ),
            ]),
            DetailedMetricsEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specifies whether detailed metrics are enabled.')),
            ]),
            LoggingLevel: v.intersect([
              LoggingLevelSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                ),
              ),
            ]),
            ThrottlingBurstLimit: v.intersect([
              IntegerSchema,
              v.pipe(v.any(), v.description('Specifies the throttling burst limit.')),
            ]),
            ThrottlingRateLimit: v.intersect([
              DoubleSchema,
              v.pipe(v.any(), v.description('Specifies the throttling rate limit.')),
            ]),
          }),
        ),
        v.description('Represents a collection of route settings.'),
      ),
    ),
    deploymentId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
    description: v.optional(
      v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
    ),
    routeSettings: v.optional(
      v.pipe(v.record(v.string(), RouteSettingsSchema), v.description('The route settings map.')),
    ),
    stageName: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    stageVariables: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween0And2048Schema),
        v.description('The stage variable map.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And1600Schema),
        v.description('Represents a collection of tags associated with the resource.'),
      ),
    ),
  }),
  response: CreateStageResponseSchema,
})

export const getV2VpclinksHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
  header: v.partial(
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
  response: GetVpcLinksResponseSchema,
})

export const postV2VpclinksHandler = defineHandler({
  header: v.partial(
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
  json: v.object({
    name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    securityGroupIds: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description('A list of security group IDs for the VPC link.'),
      ),
    ),
    subnetIds: v.pipe(
      v.array(StringSchema),
      v.description('A list of subnet IDs to include in the VPC link.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringWithLengthBetween1And1600Schema),
        v.description('Represents a collection of tags associated with the resource.'),
      ),
    ),
  }),
  response: CreateVpcLinkResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameAccesslogsettingsHandler = defineHandler({
  param: v.object({ apiId: v.string(), stageName: v.string() }),
  header: v.partial(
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
})

export const getV2ApisApiIdHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  response: GetApiResponseSchema,
})

export const putV2ApisApiIdHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  query: v.partial(
    v.object({
      basepath: v.string(),
      failOnWarnings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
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
  json: v.object({
    body: v.pipe(
      v.string(),
      v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
    ),
  }),
  response: ReimportApiResponseSchema,
})

export const deleteV2ApisApiIdHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      apiKeySelectionExpression: v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
      corsConfiguration: v.pipe(
        v.partial(
          v.object({
            AllowCredentials: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            AllowHeaders: v.intersect([
              CorsHeaderListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            AllowMethods: v.intersect([
              CorsMethodListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            AllowOrigins: v.intersect([
              CorsOriginListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            ExposeHeaders: v.intersect([
              CorsHeaderListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            MaxAge: v.intersect([
              IntegerWithLengthBetweenMinus1And86400Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        ),
      ),
      credentialsArn: v.pipe(
        v.string(),
        v.description('Represents an Amazon Resource Name (ARN).'),
      ),
      description: v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      disableSchemaValidation: v.pipe(
        v.boolean(),
        v.description(
          'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        ),
      ),
      disableExecuteApiEndpoint: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        ),
      ),
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      routeKey: v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
      routeSelectionExpression: v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
      target: v.pipe(
        v.string(),
        v.description('A string representation of a URI with a length between [1-2048].'),
      ),
      version: v.pipe(v.string(), v.description('A string with a length between [1-64].')),
    }),
  ),
  response: UpdateApiResponseSchema,
})

export const getV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: v.object({ apiMappingId: v.string(), domainName: v.string() }),
  header: v.partial(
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
  response: GetApiMappingResponseSchema,
})

export const deleteV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: v.object({ apiMappingId: v.string(), domainName: v.string() }),
  header: v.partial(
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
})

export const patchV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: v.object({ apiMappingId: v.string(), domainName: v.string() }),
  header: v.partial(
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
  json: v.object({
    apiId: v.pipe(v.string(), v.description('The identifier.')),
    apiMappingKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
    ),
    stage: v.optional(v.pipe(v.string(), v.description('A string with a length between [1-128].'))),
  }),
  response: UpdateApiMappingResponseSchema,
})

export const getV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), authorizerId: v.string() }),
  header: v.partial(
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
  response: GetAuthorizerResponseSchema,
})

export const deleteV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), authorizerId: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), authorizerId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      authorizerCredentialsArn: v.pipe(
        v.string(),
        v.description('Represents an Amazon Resource Name (ARN).'),
      ),
      authorizerPayloadFormatVersion: v.pipe(
        v.string(),
        v.description('A string with a length between [1-64].'),
      ),
      authorizerResultTtlInSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
        v.description('An integer with a value between [0-3600].'),
      ),
      authorizerType: v.pipe(
        v.picklist(['REQUEST', 'JWT']),
        v.description(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
      ),
      authorizerUri: v.pipe(
        v.string(),
        v.description('A string representation of a URI with a length between [1-2048].'),
      ),
      enableSimpleResponses: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        ),
      ),
      identitySource: v.pipe(
        v.array(StringSchema),
        v.description(
          'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
        ),
      ),
      identityValidationExpression: v.pipe(
        v.string(),
        v.description('A string with a length between [0-1024].'),
      ),
      jwtConfiguration: v.pipe(
        v.partial(
          v.object({
            Audience: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                ),
              ),
            ]),
            Issuer: v.intersect([
              UriWithLengthBetween1And2048Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        ),
      ),
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    }),
  ),
  response: UpdateAuthorizerResponseSchema,
})

export const deleteV2ApisApiIdCorsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  header: v.partial(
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
})

export const getV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), deploymentId: v.string() }),
  header: v.partial(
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
  response: GetDeploymentResponseSchema,
})

export const deleteV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), deploymentId: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), deploymentId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
    }),
  ),
  response: UpdateDeploymentResponseSchema,
})

export const getV2DomainnamesDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  header: v.partial(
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
  response: GetDomainNameResponseSchema,
})

export const deleteV2DomainnamesDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  header: v.partial(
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
})

export const patchV2DomainnamesDomainNameHandler = defineHandler({
  param: v.object({ domainName: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      domainNameConfigurations: v.pipe(
        v.array(DomainNameConfigurationSchema),
        v.description('The domain name configurations.'),
      ),
      mutualTlsAuthentication: v.pipe(
        v.partial(
          v.object({
            TruststoreUri: v.intersect([
              UriWithLengthBetween1And2048Schema,
              v.pipe(
                v.any(),
                v.description(
                  'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                ),
              ),
            ]),
            TruststoreVersion: v.intersect([
              StringWithLengthBetween1And64Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The mutual TLS authentication configuration for a custom domain name.'),
      ),
    }),
  ),
  response: UpdateDomainNameResponseSchema,
})

export const getV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), integrationId: v.string() }),
  header: v.partial(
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
  response: GetIntegrationResultSchema,
})

export const deleteV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), integrationId: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), integrationId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      connectionId: v.pipe(v.string(), v.description('A string with a length between [1-1024].')),
      connectionType: v.pipe(
        v.picklist(['INTERNET', 'VPC_LINK']),
        v.description('Represents a connection type.'),
      ),
      contentHandlingStrategy: v.pipe(
        v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
        v.description(
          'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        ),
      ),
      credentialsArn: v.pipe(
        v.string(),
        v.description('Represents an Amazon Resource Name (ARN).'),
      ),
      description: v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      integrationMethod: v.pipe(
        v.string(),
        v.description('A string with a length between [1-64].'),
      ),
      integrationSubtype: v.pipe(
        v.string(),
        v.description('A string with a length between [1-128].'),
      ),
      integrationType: v.pipe(
        v.picklist(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
        v.description('Represents an API method integration type.'),
      ),
      integrationUri: v.pipe(
        v.string(),
        v.description('A string representation of a URI with a length between [1-2048].'),
      ),
      passthroughBehavior: v.pipe(
        v.picklist(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES']),
        v.description(
          'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        ),
      ),
      payloadFormatVersion: v.pipe(
        v.string(),
        v.description('A string with a length between [1-64].'),
      ),
      requestParameters: v.pipe(
        v.record(v.string(), StringWithLengthBetween1And512Schema),
        v.description(
          '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        ),
      ),
      requestTemplates: v.pipe(
        v.record(v.string(), StringWithLengthBetween0And32KSchema),
        v.description(
          'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        ),
      ),
      responseParameters: v.pipe(
        v.record(v.string(), IntegrationParametersSchema),
        v.description(
          'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
        ),
      ),
      templateSelectionExpression: v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
      timeoutInMillis: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(30000)),
        v.description('An integer with a value between [50-30000].'),
      ),
      tlsConfig: v.pipe(
        v.partial(
          v.object({
            ServerNameToVerify: v.intersect([
              StringWithLengthBetween1And512Schema,
              v.pipe(
                v.any(),
                v.description(
                  "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        ),
      ),
    }),
  ),
  response: UpdateIntegrationResultSchema,
})

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: v.object({
      apiId: v.string(),
      integrationId: v.string(),
      integrationResponseId: v.string(),
    }),
    header: v.partial(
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
    response: GetIntegrationResponseResponseSchema,
  })

export const deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: v.object({
      apiId: v.string(),
      integrationId: v.string(),
      integrationResponseId: v.string(),
    }),
    header: v.partial(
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
  })

export const patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: v.object({
      apiId: v.string(),
      integrationId: v.string(),
      integrationResponseId: v.string(),
    }),
    header: v.partial(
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
    json: v.partial(
      v.object({
        contentHandlingStrategy: v.pipe(
          v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
          v.description(
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          ),
        ),
        integrationResponseKey: v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
        responseParameters: v.pipe(
          v.record(v.string(), StringWithLengthBetween1And512Schema),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          ),
        ),
        responseTemplates: v.pipe(
          v.record(v.string(), StringWithLengthBetween0And32KSchema),
          v.description(
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          ),
        ),
        templateSelectionExpression: v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      }),
    ),
    response: UpdateIntegrationResponseResponseSchema,
  })

export const getV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), modelId: v.string() }),
  header: v.partial(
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
  response: GetModelResponseSchema,
})

export const deleteV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), modelId: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), modelId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      contentType: v.pipe(v.string(), v.description('A string with a length between [1-256].')),
      description: v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      schema: v.pipe(v.string(), v.description('A string with a length between [0-32768].')),
    }),
  ),
  response: UpdateModelResponseSchema,
})

export const getV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string() }),
  header: v.partial(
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
  response: GetRouteResultSchema,
})

export const deleteV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      apiKeyRequired: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        ),
      ),
      authorizationScopes: v.pipe(
        v.array(StringWithLengthBetween1And64Schema),
        v.description(
          'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        ),
      ),
      authorizationType: v.pipe(
        v.picklist(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT']),
        v.description(
          'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        ),
      ),
      authorizerId: v.pipe(v.string(), v.description('The identifier.')),
      modelSelectionExpression: v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
      operationName: v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      requestModels: v.pipe(
        v.record(v.string(), StringWithLengthBetween1And128Schema),
        v.description('The route models.'),
      ),
      requestParameters: v.pipe(
        v.record(v.string(), ParameterConstraintsSchema),
        v.description('The route parameters.'),
      ),
      routeKey: v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
      routeResponseSelectionExpression: v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
      target: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    }),
  ),
  response: UpdateRouteResultSchema,
})

export const deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyHandler =
  defineHandler({
    param: v.object({ apiId: v.string(), requestParameterKey: v.string(), routeId: v.string() }),
    header: v.partial(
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
  })

export const getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }),
  header: v.partial(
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
  response: GetRouteResponseResponseSchema,
})

export const deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      modelSelectionExpression: v.pipe(
        v.string(),
        v.description(
          'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        ),
      ),
      responseModels: v.pipe(
        v.record(v.string(), StringWithLengthBetween1And128Schema),
        v.description('The route models.'),
      ),
      responseParameters: v.pipe(
        v.record(v.string(), ParameterConstraintsSchema),
        v.description('The route parameters.'),
      ),
      routeResponseKey: v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
    }),
  ),
  response: UpdateRouteResponseResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyHandler = defineHandler({
  param: v.object({ apiId: v.string(), routeKey: v.string(), stageName: v.string() }),
  header: v.partial(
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
})

export const getV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: v.object({ apiId: v.string(), stageName: v.string() }),
  header: v.partial(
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
  response: GetStageResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: v.object({ apiId: v.string(), stageName: v.string() }),
  header: v.partial(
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
})

export const patchV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: v.object({ apiId: v.string(), stageName: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      accessLogSettings: v.pipe(
        v.partial(
          v.object({
            DestinationArn: v.intersect([
              ArnSchema,
              v.pipe(
                v.any(),
                v.description('The ARN of the CloudWatch Logs log group to receive access logs.'),
              ),
            ]),
            Format: v.intersect([
              StringWithLengthBetween1And1024Schema,
              v.pipe(
                v.any(),
                v.description(
                  'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Settings for logging access in a stage.'),
      ),
      autoDeploy: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        ),
      ),
      clientCertificateId: v.pipe(v.string(), v.description('The identifier.')),
      defaultRouteSettings: v.pipe(
        v.partial(
          v.object({
            DataTraceEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                ),
              ),
            ]),
            DetailedMetricsEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specifies whether detailed metrics are enabled.')),
            ]),
            LoggingLevel: v.intersect([
              LoggingLevelSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                ),
              ),
            ]),
            ThrottlingBurstLimit: v.intersect([
              IntegerSchema,
              v.pipe(v.any(), v.description('Specifies the throttling burst limit.')),
            ]),
            ThrottlingRateLimit: v.intersect([
              DoubleSchema,
              v.pipe(v.any(), v.description('Specifies the throttling rate limit.')),
            ]),
          }),
        ),
        v.description('Represents a collection of route settings.'),
      ),
      deploymentId: v.pipe(v.string(), v.description('The identifier.')),
      description: v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      routeSettings: v.pipe(
        v.record(v.string(), RouteSettingsSchema),
        v.description('The route settings map.'),
      ),
      stageVariables: v.pipe(
        v.record(v.string(), StringWithLengthBetween0And2048Schema),
        v.description('The stage variable map.'),
      ),
    }),
  ),
  response: UpdateStageResponseSchema,
})

export const getV2VpclinksVpcLinkIdHandler = defineHandler({
  param: v.object({ vpcLinkId: v.string() }),
  header: v.partial(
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
  response: GetVpcLinkResponseSchema,
})

export const deleteV2VpclinksVpcLinkIdHandler = defineHandler({
  param: v.object({ vpcLinkId: v.string() }),
  header: v.partial(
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
  response: DeleteVpcLinkResponseSchema,
})

export const patchV2VpclinksVpcLinkIdHandler = defineHandler({
  param: v.object({ vpcLinkId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    }),
  ),
  response: UpdateVpcLinkResponseSchema,
})

export const getV2ApisApiIdExportsSpecificationOutputTypeHandler = defineHandler({
  param: v.object({ apiId: v.string(), specification: v.string() }),
  query: v.object({
    exportVersion: v.optional(v.string()),
    includeExtensions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    outputType: v.string(),
    stageName: v.optional(v.string()),
  }),
  header: v.partial(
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
  response: ExportApiResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameCacheAuthorizersHandler = defineHandler({
  param: v.object({ apiId: v.string(), stageName: v.string() }),
  header: v.partial(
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
})

export const getV2ApisApiIdModelsModelIdTemplateHandler = defineHandler({
  param: v.object({ apiId: v.string(), modelId: v.string() }),
  header: v.partial(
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
  response: GetModelTemplateResponseSchema,
})

export const getV2TagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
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
  response: GetTagsResponseSchema,
})

export const postV2TagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), StringWithLengthBetween1And1600Schema),
        v.description('Represents a collection of tags associated with the resource.'),
      ),
    }),
  ),
  response: TagResourceResponseSchema,
})

export const deleteV2TagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
    ),
  }),
  header: v.partial(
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
})
