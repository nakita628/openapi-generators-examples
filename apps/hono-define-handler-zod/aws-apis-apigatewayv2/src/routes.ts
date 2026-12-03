import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const IdSchema = z.string().meta({ description: 'The identifier.' })

export type Id = z.infer<typeof IdSchema>

export const SelectionExpressionSchema = z
  .string()
  .meta({
    description:
      'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
  })

export type SelectionExpression = z.infer<typeof SelectionExpressionSchema>

export const CorsHeaderListSchema = z
  .array(StringSchema)
  .meta({
    description: 'Represents a collection of allowed headers. Supported only for HTTP APIs.',
  })

export type CorsHeaderList = z.infer<typeof CorsHeaderListSchema>

export const StringWithLengthBetween1And64Schema = z
  .string()
  .meta({ description: 'A string with a length between [1-64].' })

export type StringWithLengthBetween1And64 = z.infer<typeof StringWithLengthBetween1And64Schema>

export const CorsMethodListSchema = z
  .array(StringWithLengthBetween1And64Schema)
  .meta({ description: 'Represents a collection of methods. Supported only for HTTP APIs.' })

export type CorsMethodList = z.infer<typeof CorsMethodListSchema>

export const CorsOriginListSchema = z
  .array(StringSchema)
  .meta({ description: 'Represents a collection of origins. Supported only for HTTP APIs.' })

export type CorsOriginList = z.infer<typeof CorsOriginListSchema>

export const IntegerWithLengthBetweenMinus1And86400Schema = z
  .int()
  .min(-1)
  .max(86400)
  .meta({
    description: 'An integer with a value between -1 and 86400. Supported only for HTTP APIs.',
  })

export type IntegerWithLengthBetweenMinus1And86400 = z.infer<
  typeof IntegerWithLengthBetweenMinus1And86400Schema
>

export const CorsSchema = z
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

export type Cors = z.infer<typeof CorsSchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const StringWithLengthBetween0And1024Schema = z
  .string()
  .meta({ description: 'A string with a length between [0-1024].' })

export type StringWithLengthBetween0And1024 = z.infer<typeof StringWithLengthBetween0And1024Schema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const StringWithLengthBetween1And128Schema = z
  .string()
  .meta({ description: 'A string with a length between [1-128].' })

export type StringWithLengthBetween1And128 = z.infer<typeof StringWithLengthBetween1And128Schema>

export const ProtocolTypeSchema = z
  .enum(['WEBSOCKET', 'HTTP'])
  .meta({ description: 'Represents a protocol type.' })

export type ProtocolType = z.infer<typeof ProtocolTypeSchema>

export const StringWithLengthBetween1And1600Schema = z
  .string()
  .meta({ description: 'A string with a length between [0-1600].' })

export type StringWithLengthBetween1And1600 = z.infer<typeof StringWithLengthBetween1And1600Schema>

export const TagsSchema = z
  .record(z.string(), StringWithLengthBetween1And1600Schema)
  .meta({ description: 'Represents a collection of tags associated with the resource.' })

export type Tags = z.infer<typeof TagsSchema>

export const CreateApiResponseSchema = z.object({
  ApiEndpoint: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
    )
    .exactOptional(),
  ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API ID.' })).exactOptional(),
  ApiKeySelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  CorsConfiguration: z
    .intersection(
      CorsSchema,
      z.any().meta({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the API was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the API.' }),
    )
    .exactOptional(),
  DisableSchemaValidation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  DisableExecuteApiEndpoint: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
    )
    .exactOptional(),
  ImportInfo: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the API.' }),
    )
    .exactOptional(),
  ProtocolType: z
    .intersection(ProtocolTypeSchema, z.any().meta({ description: 'The API protocol.' }))
    .exactOptional(),
  RouteSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'A collection of tags associated with the API.' }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'A version identifier for the API.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
    )
    .exactOptional(),
})

export type CreateApiResponse = z.infer<typeof CreateApiResponseSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const SelectionKeySchema = z
  .string()
  .meta({
    description:
      'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
  })

export type SelectionKey = z.infer<typeof SelectionKeySchema>

export const CreateApiMappingResponseSchema = z.object({
  ApiId: z
    .intersection(IdSchema, z.any().meta({ description: 'The API identifier.' }))
    .exactOptional(),
  ApiMappingId: z
    .intersection(IdSchema, z.any().meta({ description: 'The API mapping identifier.' }))
    .exactOptional(),
  ApiMappingKey: z
    .intersection(SelectionKeySchema, z.any().meta({ description: 'The API mapping key.' }))
    .exactOptional(),
  Stage: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The API stage.' }),
    )
    .exactOptional(),
})

export type CreateApiMappingResponse = z.infer<typeof CreateApiMappingResponseSchema>

export const ArnSchema = z
  .string()
  .meta({ description: 'Represents an Amazon Resource Name (ARN).' })

export type Arn = z.infer<typeof ArnSchema>

export const IntegerWithLengthBetween0And3600Schema = z
  .int()
  .min(0)
  .max(3600)
  .meta({ description: 'An integer with a value between [0-3600].' })

export type IntegerWithLengthBetween0And3600 = z.infer<
  typeof IntegerWithLengthBetween0And3600Schema
>

export const AuthorizerTypeSchema = z
  .enum(['REQUEST', 'JWT'])
  .meta({
    description:
      'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
  })

export type AuthorizerType = z.infer<typeof AuthorizerTypeSchema>

export const UriWithLengthBetween1And2048Schema = z
  .string()
  .meta({ description: 'A string representation of a URI with a length between [1-2048].' })

export type UriWithLengthBetween1And2048 = z.infer<typeof UriWithLengthBetween1And2048Schema>

export const IdentitySourceListSchema = z
  .array(StringSchema)
  .meta({
    description:
      'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
  })

export type IdentitySourceList = z.infer<typeof IdentitySourceListSchema>

export const JWTConfigurationSchema = z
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

export type JWTConfiguration = z.infer<typeof JWTConfigurationSchema>

export const CreateAuthorizerResponseSchema = z.object({
  AuthorizerCredentialsArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
    )
    .exactOptional(),
  AuthorizerId: z
    .intersection(IdSchema, z.any().meta({ description: 'The authorizer identifier.' }))
    .exactOptional(),
  AuthorizerPayloadFormatVersion: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
    )
    .exactOptional(),
  AuthorizerResultTtlInSeconds: z
    .intersection(
      IntegerWithLengthBetween0And3600Schema,
      z
        .any()
        .meta({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
    )
    .exactOptional(),
  AuthorizerType: z
    .intersection(
      AuthorizerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
    )
    .exactOptional(),
  AuthorizerUri: z
    .intersection(
      UriWithLengthBetween1And2048Schema,
      z
        .any()
        .meta({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
    )
    .exactOptional(),
  EnableSimpleResponses: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
    )
    .exactOptional(),
  IdentitySource: z
    .intersection(
      IdentitySourceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
    )
    .exactOptional(),
  IdentityValidationExpression: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z
        .any()
        .meta({
          description: 'The validation expression does not apply to the REQUEST authorizer.',
        }),
    )
    .exactOptional(),
  JwtConfiguration: z
    .intersection(
      JWTConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the authorizer.' }),
    )
    .exactOptional(),
})

export type CreateAuthorizerResponse = z.infer<typeof CreateAuthorizerResponseSchema>

export const DeploymentStatusSchema = z
  .enum(['PENDING', 'FAILED', 'DEPLOYED'])
  .meta({ description: 'Represents a deployment status.' })

export type DeploymentStatus = z.infer<typeof DeploymentStatusSchema>

export const CreateDeploymentResponseSchema = z.object({
  AutoDeployed: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Specifies whether a deployment was automatically released.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time when the Deployment resource was created.' }),
    )
    .exactOptional(),
  DeploymentId: z
    .intersection(IdSchema, z.any().meta({ description: 'The identifier for the deployment.' }))
    .exactOptional(),
  DeploymentStatus: z
    .intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
    )
    .exactOptional(),
  DeploymentStatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'May contain additional feedback on the status of an API deployment.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description for the deployment.' }),
    )
    .exactOptional(),
})

export type CreateDeploymentResponse = z.infer<typeof CreateDeploymentResponseSchema>

export const StringWithLengthBetween1And512Schema = z
  .string()
  .meta({ description: 'A string with a length between [1-512].' })

export type StringWithLengthBetween1And512 = z.infer<typeof StringWithLengthBetween1And512Schema>

export const DomainNameStatusSchema = z
  .enum(['AVAILABLE', 'UPDATING', 'PENDING_CERTIFICATE_REIMPORT', 'PENDING_OWNERSHIP_VERIFICATION'])
  .meta({
    description:
      'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
  })

export type DomainNameStatus = z.infer<typeof DomainNameStatusSchema>

export const EndpointTypeSchema = z
  .enum(['REGIONAL', 'EDGE'])
  .meta({ description: 'Represents an endpoint type.' })

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const SecurityPolicySchema = z
  .enum(['TLS_1_0', 'TLS_1_2'])
  .meta({
    description:
      'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
  })

export type SecurityPolicy = z.infer<typeof SecurityPolicySchema>

export const DomainNameConfigurationSchema = z
  .object({
    ApiGatewayDomainName: z
      .intersection(StringSchema, z.any().meta({ description: 'A domain name for the API.' }))
      .exactOptional(),
    CertificateArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An AWS-managed certificate that will be used by the edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          }),
      )
      .exactOptional(),
    CertificateName: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z
          .any()
          .meta({
            description:
              'The user-friendly name of the certificate that will be used by the edge-optimized endpoint for this domain name.',
          }),
      )
      .exactOptional(),
    CertificateUploadDate: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
          }),
      )
      .exactOptional(),
    DomainNameStatus: z
      .intersection(
        DomainNameStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the domain name migration. The valid values are AVAILABLE, UPDATING, PENDING_CERTIFICATE_REIMPORT, and PENDING_OWNERSHIP_VERIFICATION. If the status is UPDATING, the domain cannot be modified further until the existing operation is complete. If it is AVAILABLE, the domain can be updated.',
          }),
      )
      .exactOptional(),
    DomainNameStatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional text message containing detailed information about status of the domain name migration.',
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(EndpointTypeSchema, z.any().meta({ description: 'The endpoint type.' }))
      .exactOptional(),
    HostedZoneId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Route 53 Hosted Zone ID of the endpoint.' }),
      )
      .exactOptional(),
    SecurityPolicy: z
      .intersection(
        SecurityPolicySchema,
        z
          .any()
          .meta({
            description:
              'The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are TLS_1_0 and TLS_1_2.',
          }),
      )
      .exactOptional(),
    OwnershipVerificationCertificateArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The domain name configuration.' })

export type DomainNameConfiguration = z.infer<typeof DomainNameConfigurationSchema>

export const DomainNameConfigurationsSchema = z
  .array(DomainNameConfigurationSchema)
  .meta({ description: 'The domain name configurations.' })

export type DomainNameConfigurations = z.infer<typeof DomainNameConfigurationsSchema>

export const MutualTlsAuthenticationSchema = z.object({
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
  TruststoreWarnings: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'A list of warnings that API Gateway returns while processing your truststore. Invalid certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able to access your API. To resolve warnings, upload a new truststore to S3, and then update you domain name to use the new version.',
        }),
    )
    .exactOptional(),
})

export type MutualTlsAuthentication = z.infer<typeof MutualTlsAuthenticationSchema>

export const CreateDomainNameResponseSchema = z.object({
  ApiMappingSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z.any().meta({ description: 'The API mapping selection expression.' }),
    )
    .exactOptional(),
  DomainName: z
    .intersection(
      StringWithLengthBetween1And512Schema,
      z.any().meta({ description: 'The name of the DomainName resource.' }),
    )
    .exactOptional(),
  DomainNameConfigurations: z
    .intersection(
      DomainNameConfigurationsSchema,
      z.any().meta({ description: 'The domain name configurations.' }),
    )
    .exactOptional(),
  MutualTlsAuthentication: z
    .intersection(
      MutualTlsAuthenticationSchema,
      z
        .any()
        .meta({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The collection of tags associated with a domain name.' }),
    )
    .exactOptional(),
})

export type CreateDomainNameResponse = z.infer<typeof CreateDomainNameResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const StringWithLengthBetween1And1024Schema = z
  .string()
  .meta({ description: 'A string with a length between [1-1024].' })

export type StringWithLengthBetween1And1024 = z.infer<typeof StringWithLengthBetween1And1024Schema>

export const ConnectionTypeSchema = z
  .enum(['INTERNET', 'VPC_LINK'])
  .meta({ description: 'Represents a connection type.' })

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const ContentHandlingStrategySchema = z
  .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
  .meta({
    description:
      'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
  })

export type ContentHandlingStrategy = z.infer<typeof ContentHandlingStrategySchema>

export const IntegrationTypeSchema = z
  .enum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
  .meta({ description: 'Represents an API method integration type.' })

export type IntegrationType = z.infer<typeof IntegrationTypeSchema>

export const PassthroughBehaviorSchema = z
  .enum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'])
  .meta({
    description:
      'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
  })

export type PassthroughBehavior = z.infer<typeof PassthroughBehaviorSchema>

export const IntegrationParametersSchema = z
  .record(z.string(), StringWithLengthBetween1And512Schema)
  .meta({
    description:
      '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
  })

export type IntegrationParameters = z.infer<typeof IntegrationParametersSchema>

export const StringWithLengthBetween0And32KSchema = z
  .string()
  .meta({ description: 'A string with a length between [0-32768].' })

export type StringWithLengthBetween0And32K = z.infer<typeof StringWithLengthBetween0And32KSchema>

export const TemplateMapSchema = z
  .record(z.string(), StringWithLengthBetween0And32KSchema)
  .meta({
    description:
      'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
  })

export type TemplateMap = z.infer<typeof TemplateMapSchema>

export const ResponseParametersSchema = z
  .record(z.string(), IntegrationParametersSchema)
  .meta({
    description:
      'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
  })

export type ResponseParameters = z.infer<typeof ResponseParametersSchema>

export const IntegerWithLengthBetween50And30000Schema = z
  .int()
  .min(50)
  .max(30000)
  .meta({ description: 'An integer with a value between [50-30000].' })

export type IntegerWithLengthBetween50And30000 = z.infer<
  typeof IntegerWithLengthBetween50And30000Schema
>

export const TlsConfigSchema = z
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

export type TlsConfig = z.infer<typeof TlsConfigSchema>

export const CreateIntegrationResultSchema = z.object({
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        }),
    )
    .exactOptional(),
  ConnectionId: z
    .intersection(
      StringWithLengthBetween1And1024Schema,
      z
        .any()
        .meta({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  ConnectionType: z
    .intersection(
      ConnectionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
    )
    .exactOptional(),
  ContentHandlingStrategy: z
    .intersection(
      ContentHandlingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
    )
    .exactOptional(),
  CredentialsArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'Represents the description of an integration.' }),
    )
    .exactOptional(),
  IntegrationId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'Represents the identifier of an integration.' }),
    )
    .exactOptional(),
  IntegrationMethod: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: "Specifies the integration's HTTP method type." }),
    )
    .exactOptional(),
  IntegrationResponseSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  IntegrationSubtype: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z
        .any()
        .meta({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
    )
    .exactOptional(),
  IntegrationType: z
    .intersection(
      IntegrationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
    )
    .exactOptional(),
  IntegrationUri: z
    .intersection(
      UriWithLengthBetween1And2048Schema,
      z
        .any()
        .meta({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
    )
    .exactOptional(),
  PassthroughBehavior: z
    .intersection(
      PassthroughBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
    )
    .exactOptional(),
  PayloadFormatVersion: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
    )
    .exactOptional(),
  RequestParameters: z
    .intersection(
      IntegrationParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
    )
    .exactOptional(),
  RequestTemplates: z
    .intersection(
      TemplateMapSchema,
      z
        .any()
        .meta({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      ResponseParametersSchema,
      z
        .any()
        .meta({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
    )
    .exactOptional(),
  TemplateSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  TimeoutInMillis: z
    .intersection(
      IntegerWithLengthBetween50And30000Schema,
      z
        .any()
        .meta({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
    )
    .exactOptional(),
  TlsConfig: z
    .intersection(
      TlsConfigSchema,
      z
        .any()
        .meta({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
})

export type CreateIntegrationResult = z.infer<typeof CreateIntegrationResultSchema>

export const CreateIntegrationResponseResponseSchema = z.object({
  ContentHandlingStrategy: z
    .intersection(
      ContentHandlingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
    )
    .exactOptional(),
  IntegrationResponseId: z
    .intersection(IdSchema, z.any().meta({ description: 'The integration response ID.' }))
    .exactOptional(),
  IntegrationResponseKey: z
    .intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The integration response key.' }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      IntegrationParametersSchema,
      z
        .any()
        .meta({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        }),
    )
    .exactOptional(),
  ResponseTemplates: z
    .intersection(
      TemplateMapSchema,
      z
        .any()
        .meta({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
    )
    .exactOptional(),
  TemplateSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({ description: 'The template selection expressions for the integration response.' }),
    )
    .exactOptional(),
})

export type CreateIntegrationResponseResponse = z.infer<
  typeof CreateIntegrationResponseResponseSchema
>

export const StringWithLengthBetween1And256Schema = z
  .string()
  .meta({ description: 'A string with a length between [1-256].' })

export type StringWithLengthBetween1And256 = z.infer<typeof StringWithLengthBetween1And256Schema>

export const CreateModelResponseSchema = z.object({
  ContentType: z
    .intersection(
      StringWithLengthBetween1And256Schema,
      z
        .any()
        .meta({ description: 'The content-type for the model, for example, "application/json".' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the model.' }),
    )
    .exactOptional(),
  ModelId: z
    .intersection(IdSchema, z.any().meta({ description: 'The model identifier.' }))
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the model. Must be alphanumeric.' }),
    )
    .exactOptional(),
  Schema: z
    .intersection(
      StringWithLengthBetween0And32KSchema,
      z
        .any()
        .meta({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
    )
    .exactOptional(),
})

export type CreateModelResponse = z.infer<typeof CreateModelResponseSchema>

export const AuthorizationScopesSchema = z
  .array(StringWithLengthBetween1And64Schema)
  .meta({
    description:
      'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
  })

export type AuthorizationScopes = z.infer<typeof AuthorizationScopesSchema>

export const AuthorizationTypeSchema = z
  .enum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'])
  .meta({
    description:
      'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
  })

export type AuthorizationType = z.infer<typeof AuthorizationTypeSchema>

export const RouteModelsSchema = z
  .record(z.string(), StringWithLengthBetween1And128Schema)
  .meta({ description: 'The route models.' })

export type RouteModels = z.infer<typeof RouteModelsSchema>

export const ParameterConstraintsSchema = z
  .object({
    Required: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether or not the parameter is required.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Validation constraints imposed on parameters of a request (path, query string, headers).',
  })

export type ParameterConstraints = z.infer<typeof ParameterConstraintsSchema>

export const RouteParametersSchema = z
  .record(z.string(), ParameterConstraintsSchema)
  .meta({ description: 'The route parameters.' })

export type RouteParameters = z.infer<typeof RouteParametersSchema>

export const CreateRouteResultSchema = z.object({
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        }),
    )
    .exactOptional(),
  ApiKeyRequired: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  AuthorizationScopes: z
    .intersection(
      AuthorizationScopesSchema,
      z
        .any()
        .meta({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
    )
    .exactOptional(),
  AuthorizationType: z
    .intersection(
      AuthorizationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
    )
    .exactOptional(),
  AuthorizerId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
    )
    .exactOptional(),
  ModelSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  OperationName: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'The operation name for the route.' }),
    )
    .exactOptional(),
  RequestModels: z
    .intersection(
      RouteModelsSchema,
      z
        .any()
        .meta({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  RequestParameters: z
    .intersection(
      RouteParametersSchema,
      z
        .any()
        .meta({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  RouteId: z.intersection(IdSchema, z.any().meta({ description: 'The route ID.' })).exactOptional(),
  RouteKey: z
    .intersection(SelectionKeySchema, z.any().meta({ description: 'The route key for the route.' }))
    .exactOptional(),
  RouteResponseSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Target: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The target for the route.' }),
    )
    .exactOptional(),
})

export type CreateRouteResult = z.infer<typeof CreateRouteResultSchema>

export const CreateRouteResponseResponseSchema = z.object({
  ModelSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  ResponseModels: z
    .intersection(
      RouteModelsSchema,
      z.any().meta({ description: 'Represents the response models of a route response.' }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      RouteParametersSchema,
      z.any().meta({ description: 'Represents the response parameters of a route response.' }),
    )
    .exactOptional(),
  RouteResponseId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'Represents the identifier of a route response.' }),
    )
    .exactOptional(),
  RouteResponseKey: z
    .intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'Represents the route response key of a route response.' }),
    )
    .exactOptional(),
})

export type CreateRouteResponseResponse = z.infer<typeof CreateRouteResponseResponseSchema>

export const AccessLogSettingsSchema = z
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

export type AccessLogSettings = z.infer<typeof AccessLogSettingsSchema>

export const LoggingLevelSchema = z
  .enum(['ERROR', 'INFO', 'OFF'])
  .meta({ description: 'The logging level.' })

export type LoggingLevel = z.infer<typeof LoggingLevelSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const RouteSettingsSchema = z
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

export type RouteSettings = z.infer<typeof RouteSettingsSchema>

export const RouteSettingsMapSchema = z
  .record(z.string(), RouteSettingsSchema)
  .meta({ description: 'The route settings map.' })

export type RouteSettingsMap = z.infer<typeof RouteSettingsMapSchema>

export const StringWithLengthBetween0And2048Schema = z
  .string()
  .meta({ description: 'A string with a length between [0-2048].' })

export type StringWithLengthBetween0And2048 = z.infer<typeof StringWithLengthBetween0And2048Schema>

export const StageVariablesMapSchema = z
  .record(z.string(), StringWithLengthBetween0And2048Schema)
  .meta({ description: 'The stage variable map.' })

export type StageVariablesMap = z.infer<typeof StageVariablesMapSchema>

export const CreateStageResponseSchema = z.object({
  AccessLogSettings: z
    .intersection(
      AccessLogSettingsSchema,
      z.any().meta({ description: 'Settings for logging access in this stage.' }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        }),
    )
    .exactOptional(),
  AutoDeploy: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
    )
    .exactOptional(),
  ClientCertificateId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the stage was created.' }),
    )
    .exactOptional(),
  DefaultRouteSettings: z
    .intersection(
      RouteSettingsSchema,
      z.any().meta({ description: 'Default route settings for the stage.' }),
    )
    .exactOptional(),
  DeploymentId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the stage.' }),
    )
    .exactOptional(),
  LastDeploymentStatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        }),
    )
    .exactOptional(),
  LastUpdatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the stage was last updated.' }),
    )
    .exactOptional(),
  RouteSettings: z
    .intersection(
      RouteSettingsMapSchema,
      z.any().meta({ description: 'Route settings for the stage, by routeKey.' }),
    )
    .exactOptional(),
  StageName: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the stage.' }),
    )
    .exactOptional(),
  StageVariables: z
    .intersection(
      StageVariablesMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
    )
    .exactOptional(),
})

export type CreateStageResponse = z.infer<typeof CreateStageResponseSchema>

export const SecurityGroupIdListSchema = z
  .array(StringSchema)
  .meta({ description: 'A list of security group IDs for the VPC link.' })

export type SecurityGroupIdList = z.infer<typeof SecurityGroupIdListSchema>

export const SubnetIdListSchema = z
  .array(StringSchema)
  .meta({ description: 'A list of subnet IDs to include in the VPC link.' })

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const VpcLinkStatusSchema = z
  .enum(['PENDING', 'AVAILABLE', 'DELETING', 'FAILED', 'INACTIVE'])
  .meta({ description: 'The status of the VPC link.' })

export type VpcLinkStatus = z.infer<typeof VpcLinkStatusSchema>

export const VpcLinkVersionSchema = z
  .literal('V2')
  .meta({ description: 'The version of the VPC link.' })

export type VpcLinkVersion = z.infer<typeof VpcLinkVersionSchema>

export const CreateVpcLinkResponseSchema = z.object({
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the VPC link was created.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the VPC link.' }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      SecurityGroupIdListSchema,
      z.any().meta({ description: 'A list of security group IDs for the VPC link.' }),
    )
    .exactOptional(),
  SubnetIds: z
    .intersection(
      SubnetIdListSchema,
      z.any().meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags for the VPC link.' }))
    .exactOptional(),
  VpcLinkId: z
    .intersection(IdSchema, z.any().meta({ description: 'The ID of the VPC link.' }))
    .exactOptional(),
  VpcLinkStatus: z
    .intersection(VpcLinkStatusSchema, z.any().meta({ description: 'The status of the VPC link.' }))
    .exactOptional(),
  VpcLinkStatusMessage: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z
        .any()
        .meta({ description: 'A message summarizing the cause of the status of the VPC link.' }),
    )
    .exactOptional(),
  VpcLinkVersion: z
    .intersection(
      VpcLinkVersionSchema,
      z.any().meta({ description: 'The version of the VPC link.' }),
    )
    .exactOptional(),
})

export type CreateVpcLinkResponse = z.infer<typeof CreateVpcLinkResponseSchema>

export const DeleteVpcLinkResponseSchema = z.object({})

export type DeleteVpcLinkResponse = z.infer<typeof DeleteVpcLinkResponseSchema>

export const ExportedApiSchema = z
  .string()
  .meta({
    description:
      'Represents an exported definition of an API in a particular output format, for example, YAML. The API is serialized to the requested specification, for example, OpenAPI 3.0.',
  })

export type ExportedApi = z.infer<typeof ExportedApiSchema>

export const ExportApiResponseSchema = z.object({ body: ExportedApiSchema.exactOptional() })

export type ExportApiResponse = z.infer<typeof ExportApiResponseSchema>

export const GetApiResponseSchema = z.object({
  ApiEndpoint: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
    )
    .exactOptional(),
  ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API ID.' })).exactOptional(),
  ApiKeySelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  CorsConfiguration: z
    .intersection(
      CorsSchema,
      z.any().meta({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the API was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the API.' }),
    )
    .exactOptional(),
  DisableSchemaValidation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  DisableExecuteApiEndpoint: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
    )
    .exactOptional(),
  ImportInfo: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the API.' }),
    )
    .exactOptional(),
  ProtocolType: z
    .intersection(ProtocolTypeSchema, z.any().meta({ description: 'The API protocol.' }))
    .exactOptional(),
  RouteSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'A collection of tags associated with the API.' }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'A version identifier for the API.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
    )
    .exactOptional(),
})

export type GetApiResponse = z.infer<typeof GetApiResponseSchema>

export const GetApiMappingResponseSchema = z.object({
  ApiId: z
    .intersection(IdSchema, z.any().meta({ description: 'The API identifier.' }))
    .exactOptional(),
  ApiMappingId: z
    .intersection(IdSchema, z.any().meta({ description: 'The API mapping identifier.' }))
    .exactOptional(),
  ApiMappingKey: z
    .intersection(SelectionKeySchema, z.any().meta({ description: 'The API mapping key.' }))
    .exactOptional(),
  Stage: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The API stage.' }),
    )
    .exactOptional(),
})

export type GetApiMappingResponse = z.infer<typeof GetApiMappingResponseSchema>

export const ApiMappingSchema = z
  .object({
    ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API identifier.' })),
    ApiMappingId: z
      .intersection(IdSchema, z.any().meta({ description: 'The API mapping identifier.' }))
      .exactOptional(),
    ApiMappingKey: z
      .intersection(SelectionKeySchema, z.any().meta({ description: 'The API mapping key.' }))
      .exactOptional(),
    Stage: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The API stage.' }),
    ),
  })
  .meta({ description: 'Represents an API mapping.' })

export type ApiMapping = z.infer<typeof ApiMappingSchema>

export const ListOfApiMappingSchema = z.array(ApiMappingSchema)

export type ListOfApiMapping = z.infer<typeof ListOfApiMappingSchema>

export const NextTokenSchema = z
  .string()
  .meta({
    description:
      'The next page of elements from this collection. Not valid for the last element of the collection.',
  })

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetApiMappingsResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfApiMappingSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetApiMappingsResponse = z.infer<typeof GetApiMappingsResponseSchema>

export const ApiSchema = z
  .object({
    ApiEndpoint: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
          }),
      )
      .exactOptional(),
    ApiGatewayManaged: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
          }),
      )
      .exactOptional(),
    ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API ID.' })).exactOptional(),
    ApiKeySelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
          }),
      )
      .exactOptional(),
    CorsConfiguration: z
      .intersection(
        CorsSchema,
        z.any().meta({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TimestampIso8601Schema,
        z.any().meta({ description: 'The timestamp when the API was created.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the API.' }),
      )
      .exactOptional(),
    DisableSchemaValidation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    DisableExecuteApiEndpoint: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          }),
      )
      .exactOptional(),
    ImportInfo: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the API.' }),
    ),
    ProtocolType: z.intersection(
      ProtocolTypeSchema,
      z.any().meta({ description: 'The API protocol.' }),
    ),
    RouteSelectionExpression: z.intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'A collection of tags associated with the API.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: 'A version identifier for the API.' }),
      )
      .exactOptional(),
    Warnings: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The warning messages reported when failonwarnings is turned on during API import.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an API.' })

export type Api = z.infer<typeof ApiSchema>

export const ListOfApiSchema = z.array(ApiSchema)

export type ListOfApi = z.infer<typeof ListOfApiSchema>

export const GetApisResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfApiSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetApisResponse = z.infer<typeof GetApisResponseSchema>

export const GetAuthorizerResponseSchema = z.object({
  AuthorizerCredentialsArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
    )
    .exactOptional(),
  AuthorizerId: z
    .intersection(IdSchema, z.any().meta({ description: 'The authorizer identifier.' }))
    .exactOptional(),
  AuthorizerPayloadFormatVersion: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
    )
    .exactOptional(),
  AuthorizerResultTtlInSeconds: z
    .intersection(
      IntegerWithLengthBetween0And3600Schema,
      z
        .any()
        .meta({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
    )
    .exactOptional(),
  AuthorizerType: z
    .intersection(
      AuthorizerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
    )
    .exactOptional(),
  AuthorizerUri: z
    .intersection(
      UriWithLengthBetween1And2048Schema,
      z
        .any()
        .meta({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
    )
    .exactOptional(),
  EnableSimpleResponses: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
    )
    .exactOptional(),
  IdentitySource: z
    .intersection(
      IdentitySourceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
    )
    .exactOptional(),
  IdentityValidationExpression: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z
        .any()
        .meta({
          description: 'The validation expression does not apply to the REQUEST authorizer.',
        }),
    )
    .exactOptional(),
  JwtConfiguration: z
    .intersection(
      JWTConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the authorizer.' }),
    )
    .exactOptional(),
})

export type GetAuthorizerResponse = z.infer<typeof GetAuthorizerResponseSchema>

export const AuthorizerSchema = z
  .object({
    AuthorizerCredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
          }),
      )
      .exactOptional(),
    AuthorizerId: z
      .intersection(IdSchema, z.any().meta({ description: 'The authorizer identifier.' }))
      .exactOptional(),
    AuthorizerPayloadFormatVersion: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
          }),
      )
      .exactOptional(),
    AuthorizerResultTtlInSeconds: z
      .intersection(
        IntegerWithLengthBetween0And3600Schema,
        z
          .any()
          .meta({
            description:
              'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
          }),
      )
      .exactOptional(),
    AuthorizerType: z
      .intersection(
        AuthorizerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          }),
      )
      .exactOptional(),
    AuthorizerUri: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
          }),
      )
      .exactOptional(),
    EnableSimpleResponses: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          }),
      )
      .exactOptional(),
    IdentitySource: z
      .intersection(
        IdentitySourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
          }),
      )
      .exactOptional(),
    IdentityValidationExpression: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z
          .any()
          .meta({
            description: 'The validation expression does not apply to the REQUEST authorizer.',
          }),
      )
      .exactOptional(),
    JwtConfiguration: z
      .intersection(
        JWTConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the authorizer.' }),
    ),
  })
  .meta({ description: 'Represents an authorizer.' })

export type Authorizer = z.infer<typeof AuthorizerSchema>

export const ListOfAuthorizerSchema = z.array(AuthorizerSchema)

export type ListOfAuthorizer = z.infer<typeof ListOfAuthorizerSchema>

export const GetAuthorizersResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfAuthorizerSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetAuthorizersResponse = z.infer<typeof GetAuthorizersResponseSchema>

export const GetDeploymentResponseSchema = z.object({
  AutoDeployed: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Specifies whether a deployment was automatically released.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time when the Deployment resource was created.' }),
    )
    .exactOptional(),
  DeploymentId: z
    .intersection(IdSchema, z.any().meta({ description: 'The identifier for the deployment.' }))
    .exactOptional(),
  DeploymentStatus: z
    .intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
    )
    .exactOptional(),
  DeploymentStatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'May contain additional feedback on the status of an API deployment.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description for the deployment.' }),
    )
    .exactOptional(),
})

export type GetDeploymentResponse = z.infer<typeof GetDeploymentResponseSchema>

export const DeploymentSchema = z
  .object({
    AutoDeployed: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether a deployment was automatically released.' }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TimestampIso8601Schema,
        z
          .any()
          .meta({ description: 'The date and time when the Deployment resource was created.' }),
      )
      .exactOptional(),
    DeploymentId: z
      .intersection(IdSchema, z.any().meta({ description: 'The identifier for the deployment.' }))
      .exactOptional(),
    DeploymentStatus: z
      .intersection(
        DeploymentStatusSchema,
        z
          .any()
          .meta({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
      )
      .exactOptional(),
    DeploymentStatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'May contain additional feedback on the status of an API deployment.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description for the deployment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An immutable representation of an API that can be called by users. A Deployment must be associated with a Stage for it to be callable over the internet.',
  })

export type Deployment = z.infer<typeof DeploymentSchema>

export const ListOfDeploymentSchema = z.array(DeploymentSchema)

export type ListOfDeployment = z.infer<typeof ListOfDeploymentSchema>

export const GetDeploymentsResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfDeploymentSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetDeploymentsResponse = z.infer<typeof GetDeploymentsResponseSchema>

export const GetDomainNameResponseSchema = z.object({
  ApiMappingSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z.any().meta({ description: 'The API mapping selection expression.' }),
    )
    .exactOptional(),
  DomainName: z
    .intersection(
      StringWithLengthBetween1And512Schema,
      z.any().meta({ description: 'The name of the DomainName resource.' }),
    )
    .exactOptional(),
  DomainNameConfigurations: z
    .intersection(
      DomainNameConfigurationsSchema,
      z.any().meta({ description: 'The domain name configurations.' }),
    )
    .exactOptional(),
  MutualTlsAuthentication: z
    .intersection(
      MutualTlsAuthenticationSchema,
      z
        .any()
        .meta({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The collection of tags associated with a domain name.' }),
    )
    .exactOptional(),
})

export type GetDomainNameResponse = z.infer<typeof GetDomainNameResponseSchema>

export const DomainNameSchema = z
  .object({
    ApiMappingSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z.any().meta({ description: 'The API mapping selection expression.' }),
      )
      .exactOptional(),
    DomainName: z.intersection(
      StringWithLengthBetween1And512Schema,
      z.any().meta({ description: 'The name of the DomainName resource.' }),
    ),
    DomainNameConfigurations: z
      .intersection(
        DomainNameConfigurationsSchema,
        z.any().meta({ description: 'The domain name configurations.' }),
      )
      .exactOptional(),
    MutualTlsAuthentication: z
      .intersection(
        MutualTlsAuthenticationSchema,
        z
          .any()
          .meta({
            description: 'The mutual TLS authentication configuration for a custom domain name.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The collection of tags associated with a domain name.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a domain name.' })

export type DomainName = z.infer<typeof DomainNameSchema>

export const ListOfDomainNameSchema = z.array(DomainNameSchema)

export type ListOfDomainName = z.infer<typeof ListOfDomainNameSchema>

export const GetDomainNamesResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfDomainNameSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetDomainNamesResponse = z.infer<typeof GetDomainNamesResponseSchema>

export const GetIntegrationResultSchema = z.object({
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        }),
    )
    .exactOptional(),
  ConnectionId: z
    .intersection(
      StringWithLengthBetween1And1024Schema,
      z
        .any()
        .meta({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  ConnectionType: z
    .intersection(
      ConnectionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
    )
    .exactOptional(),
  ContentHandlingStrategy: z
    .intersection(
      ContentHandlingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
    )
    .exactOptional(),
  CredentialsArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'Represents the description of an integration.' }),
    )
    .exactOptional(),
  IntegrationId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'Represents the identifier of an integration.' }),
    )
    .exactOptional(),
  IntegrationMethod: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: "Specifies the integration's HTTP method type." }),
    )
    .exactOptional(),
  IntegrationResponseSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  IntegrationSubtype: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z
        .any()
        .meta({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
    )
    .exactOptional(),
  IntegrationType: z
    .intersection(
      IntegrationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
    )
    .exactOptional(),
  IntegrationUri: z
    .intersection(
      UriWithLengthBetween1And2048Schema,
      z
        .any()
        .meta({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
    )
    .exactOptional(),
  PassthroughBehavior: z
    .intersection(
      PassthroughBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
    )
    .exactOptional(),
  PayloadFormatVersion: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
    )
    .exactOptional(),
  RequestParameters: z
    .intersection(
      IntegrationParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
    )
    .exactOptional(),
  RequestTemplates: z
    .intersection(
      TemplateMapSchema,
      z
        .any()
        .meta({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      ResponseParametersSchema,
      z
        .any()
        .meta({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
    )
    .exactOptional(),
  TemplateSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  TimeoutInMillis: z
    .intersection(
      IntegerWithLengthBetween50And30000Schema,
      z
        .any()
        .meta({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
    )
    .exactOptional(),
  TlsConfig: z
    .intersection(
      TlsConfigSchema,
      z
        .any()
        .meta({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
})

export type GetIntegrationResult = z.infer<typeof GetIntegrationResultSchema>

export const GetIntegrationResponseResponseSchema = z.object({
  ContentHandlingStrategy: z
    .intersection(
      ContentHandlingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
    )
    .exactOptional(),
  IntegrationResponseId: z
    .intersection(IdSchema, z.any().meta({ description: 'The integration response ID.' }))
    .exactOptional(),
  IntegrationResponseKey: z
    .intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The integration response key.' }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      IntegrationParametersSchema,
      z
        .any()
        .meta({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        }),
    )
    .exactOptional(),
  ResponseTemplates: z
    .intersection(
      TemplateMapSchema,
      z
        .any()
        .meta({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
    )
    .exactOptional(),
  TemplateSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({ description: 'The template selection expressions for the integration response.' }),
    )
    .exactOptional(),
})

export type GetIntegrationResponseResponse = z.infer<typeof GetIntegrationResponseResponseSchema>

export const IntegrationResponseSchema = z
  .object({
    ContentHandlingStrategy: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          }),
      )
      .exactOptional(),
    IntegrationResponseId: z
      .intersection(IdSchema, z.any().meta({ description: 'The integration response ID.' }))
      .exactOptional(),
    IntegrationResponseKey: z.intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The integration response key.' }),
    ),
    ResponseParameters: z
      .intersection(
        IntegrationParametersSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
          }),
      )
      .exactOptional(),
    ResponseTemplates: z
      .intersection(
        TemplateMapSchema,
        z
          .any()
          .meta({
            description:
              'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          }),
      )
      .exactOptional(),
    TemplateSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description: 'The template selection expressions for the integration response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an integration response.' })

export type IntegrationResponse = z.infer<typeof IntegrationResponseSchema>

export const ListOfIntegrationResponseSchema = z.array(IntegrationResponseSchema)

export type ListOfIntegrationResponse = z.infer<typeof ListOfIntegrationResponseSchema>

export const GetIntegrationResponsesResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfIntegrationResponseSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetIntegrationResponsesResponse = z.infer<typeof GetIntegrationResponsesResponseSchema>

export const IntegrationSchema = z
  .object({
    ApiGatewayManaged: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
          }),
      )
      .exactOptional(),
    ConnectionId: z
      .intersection(
        StringWithLengthBetween1And1024Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    ConnectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
          }),
      )
      .exactOptional(),
    ContentHandlingStrategy: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          }),
      )
      .exactOptional(),
    CredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'Represents the description of an integration.' }),
      )
      .exactOptional(),
    IntegrationId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'Represents the identifier of an integration.' }),
      )
      .exactOptional(),
    IntegrationMethod: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: "Specifies the integration's HTTP method type." }),
      )
      .exactOptional(),
    IntegrationResponseSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
          }),
      )
      .exactOptional(),
    IntegrationSubtype: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z
          .any()
          .meta({
            description:
              'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
          }),
      )
      .exactOptional(),
    IntegrationType: z
      .intersection(
        IntegrationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
          }),
      )
      .exactOptional(),
    IntegrationUri: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
          }),
      )
      .exactOptional(),
    PassthroughBehavior: z
      .intersection(
        PassthroughBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
          }),
      )
      .exactOptional(),
    PayloadFormatVersion: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
          }),
      )
      .exactOptional(),
    RequestParameters: z
      .intersection(
        IntegrationParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          }),
      )
      .exactOptional(),
    RequestTemplates: z
      .intersection(
        TemplateMapSchema,
        z
          .any()
          .meta({
            description:
              'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    ResponseParameters: z
      .intersection(
        ResponseParametersSchema,
        z
          .any()
          .meta({
            description:
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
          }),
      )
      .exactOptional(),
    TemplateSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The template selection expression for the integration. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    TimeoutInMillis: z
      .intersection(
        IntegerWithLengthBetween50And30000Schema,
        z
          .any()
          .meta({
            description:
              'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
          }),
      )
      .exactOptional(),
    TlsConfig: z
      .intersection(
        TlsConfigSchema,
        z
          .any()
          .meta({
            description:
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an integration.' })

export type Integration = z.infer<typeof IntegrationSchema>

export const ListOfIntegrationSchema = z.array(IntegrationSchema)

export type ListOfIntegration = z.infer<typeof ListOfIntegrationSchema>

export const GetIntegrationsResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfIntegrationSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetIntegrationsResponse = z.infer<typeof GetIntegrationsResponseSchema>

export const GetModelResponseSchema = z.object({
  ContentType: z
    .intersection(
      StringWithLengthBetween1And256Schema,
      z
        .any()
        .meta({ description: 'The content-type for the model, for example, "application/json".' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the model.' }),
    )
    .exactOptional(),
  ModelId: z
    .intersection(IdSchema, z.any().meta({ description: 'The model identifier.' }))
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the model. Must be alphanumeric.' }),
    )
    .exactOptional(),
  Schema: z
    .intersection(
      StringWithLengthBetween0And32KSchema,
      z
        .any()
        .meta({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
    )
    .exactOptional(),
})

export type GetModelResponse = z.infer<typeof GetModelResponseSchema>

export const GetModelTemplateResponseSchema = z.object({
  Value: z
    .intersection(StringSchema, z.any().meta({ description: 'The template value.' }))
    .exactOptional(),
})

export type GetModelTemplateResponse = z.infer<typeof GetModelTemplateResponseSchema>

export const ModelSchema = z
  .object({
    ContentType: z
      .intersection(
        StringWithLengthBetween1And256Schema,
        z
          .any()
          .meta({
            description: 'The content-type for the model, for example, "application/json".',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the model.' }),
      )
      .exactOptional(),
    ModelId: z
      .intersection(IdSchema, z.any().meta({ description: 'The model identifier.' }))
      .exactOptional(),
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the model. Must be alphanumeric.' }),
    ),
    Schema: z
      .intersection(
        StringWithLengthBetween0And32KSchema,
        z
          .any()
          .meta({
            description:
              'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a data model for an API. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html">Create Models and Mapping Templates for Request and Response Mappings</a>.',
  })

export type Model = z.infer<typeof ModelSchema>

export const ListOfModelSchema = z.array(ModelSchema)

export type ListOfModel = z.infer<typeof ListOfModelSchema>

export const GetModelsResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfModelSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetModelsResponse = z.infer<typeof GetModelsResponseSchema>

export const GetRouteResultSchema = z.object({
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        }),
    )
    .exactOptional(),
  ApiKeyRequired: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  AuthorizationScopes: z
    .intersection(
      AuthorizationScopesSchema,
      z
        .any()
        .meta({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
    )
    .exactOptional(),
  AuthorizationType: z
    .intersection(
      AuthorizationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
    )
    .exactOptional(),
  AuthorizerId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
    )
    .exactOptional(),
  ModelSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  OperationName: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'The operation name for the route.' }),
    )
    .exactOptional(),
  RequestModels: z
    .intersection(
      RouteModelsSchema,
      z
        .any()
        .meta({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  RequestParameters: z
    .intersection(
      RouteParametersSchema,
      z
        .any()
        .meta({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  RouteId: z.intersection(IdSchema, z.any().meta({ description: 'The route ID.' })).exactOptional(),
  RouteKey: z
    .intersection(SelectionKeySchema, z.any().meta({ description: 'The route key for the route.' }))
    .exactOptional(),
  RouteResponseSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Target: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The target for the route.' }),
    )
    .exactOptional(),
})

export type GetRouteResult = z.infer<typeof GetRouteResultSchema>

export const GetRouteResponseResponseSchema = z.object({
  ModelSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  ResponseModels: z
    .intersection(
      RouteModelsSchema,
      z.any().meta({ description: 'Represents the response models of a route response.' }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      RouteParametersSchema,
      z.any().meta({ description: 'Represents the response parameters of a route response.' }),
    )
    .exactOptional(),
  RouteResponseId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'Represents the identifier of a route response.' }),
    )
    .exactOptional(),
  RouteResponseKey: z
    .intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'Represents the route response key of a route response.' }),
    )
    .exactOptional(),
})

export type GetRouteResponseResponse = z.infer<typeof GetRouteResponseResponseSchema>

export const RouteResponseSchema = z
  .object({
    ModelSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    ResponseModels: z
      .intersection(
        RouteModelsSchema,
        z.any().meta({ description: 'Represents the response models of a route response.' }),
      )
      .exactOptional(),
    ResponseParameters: z
      .intersection(
        RouteParametersSchema,
        z.any().meta({ description: 'Represents the response parameters of a route response.' }),
      )
      .exactOptional(),
    RouteResponseId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'Represents the identifier of a route response.' }),
      )
      .exactOptional(),
    RouteResponseKey: z.intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'Represents the route response key of a route response.' }),
    ),
  })
  .meta({ description: 'Represents a route response.' })

export type RouteResponse = z.infer<typeof RouteResponseSchema>

export const ListOfRouteResponseSchema = z.array(RouteResponseSchema)

export type ListOfRouteResponse = z.infer<typeof ListOfRouteResponseSchema>

export const GetRouteResponsesResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfRouteResponseSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetRouteResponsesResponse = z.infer<typeof GetRouteResponsesResponseSchema>

export const RouteSchema = z
  .object({
    ApiGatewayManaged: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
          }),
      )
      .exactOptional(),
    ApiKeyRequired: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    AuthorizationScopes: z
      .intersection(
        AuthorizationScopesSchema,
        z
          .any()
          .meta({
            description:
              'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          }),
      )
      .exactOptional(),
    AuthorizationType: z
      .intersection(
        AuthorizationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          }),
      )
      .exactOptional(),
    AuthorizerId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          }),
      )
      .exactOptional(),
    ModelSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The model selection expression for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    OperationName: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: 'The operation name for the route.' }),
      )
      .exactOptional(),
    RequestModels: z
      .intersection(
        RouteModelsSchema,
        z
          .any()
          .meta({
            description: 'The request models for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    RequestParameters: z
      .intersection(
        RouteParametersSchema,
        z
          .any()
          .meta({
            description: 'The request parameters for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    RouteId: z
      .intersection(IdSchema, z.any().meta({ description: 'The route ID.' }))
      .exactOptional(),
    RouteKey: z.intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The route key for the route.' }),
    ),
    RouteResponseSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The route response selection expression for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The target for the route.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a route.' })

export type Route = z.infer<typeof RouteSchema>

export const ListOfRouteSchema = z.array(RouteSchema)

export type ListOfRoute = z.infer<typeof ListOfRouteSchema>

export const GetRoutesResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfRouteSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetRoutesResponse = z.infer<typeof GetRoutesResponseSchema>

export const GetStageResponseSchema = z.object({
  AccessLogSettings: z
    .intersection(
      AccessLogSettingsSchema,
      z.any().meta({ description: 'Settings for logging access in this stage.' }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        }),
    )
    .exactOptional(),
  AutoDeploy: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
    )
    .exactOptional(),
  ClientCertificateId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the stage was created.' }),
    )
    .exactOptional(),
  DefaultRouteSettings: z
    .intersection(
      RouteSettingsSchema,
      z.any().meta({ description: 'Default route settings for the stage.' }),
    )
    .exactOptional(),
  DeploymentId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the stage.' }),
    )
    .exactOptional(),
  LastDeploymentStatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        }),
    )
    .exactOptional(),
  LastUpdatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the stage was last updated.' }),
    )
    .exactOptional(),
  RouteSettings: z
    .intersection(
      RouteSettingsMapSchema,
      z.any().meta({ description: 'Route settings for the stage, by routeKey.' }),
    )
    .exactOptional(),
  StageName: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the stage.' }),
    )
    .exactOptional(),
  StageVariables: z
    .intersection(
      StageVariablesMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
    )
    .exactOptional(),
})

export type GetStageResponse = z.infer<typeof GetStageResponseSchema>

export const StageSchema = z
  .object({
    AccessLogSettings: z
      .intersection(
        AccessLogSettingsSchema,
        z.any().meta({ description: 'Settings for logging access in this stage.' }),
      )
      .exactOptional(),
    ApiGatewayManaged: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
          }),
      )
      .exactOptional(),
    AutoDeploy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          }),
      )
      .exactOptional(),
    ClientCertificateId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TimestampIso8601Schema,
        z.any().meta({ description: 'The timestamp when the stage was created.' }),
      )
      .exactOptional(),
    DefaultRouteSettings: z
      .intersection(
        RouteSettingsSchema,
        z.any().meta({ description: 'Default route settings for the stage.' }),
      )
      .exactOptional(),
    DeploymentId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the stage.' }),
      )
      .exactOptional(),
    LastDeploymentStatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
          }),
      )
      .exactOptional(),
    LastUpdatedDate: z
      .intersection(
        TimestampIso8601Schema,
        z.any().meta({ description: 'The timestamp when the stage was last updated.' }),
      )
      .exactOptional(),
    RouteSettings: z
      .intersection(
        RouteSettingsMapSchema,
        z.any().meta({ description: 'Route settings for the stage, by routeKey.' }),
      )
      .exactOptional(),
    StageName: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the stage.' }),
    ),
    StageVariables: z
      .intersection(
        StageVariablesMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an API stage.' })

export type Stage = z.infer<typeof StageSchema>

export const ListOfStageSchema = z.array(StageSchema)

export type ListOfStage = z.infer<typeof ListOfStageSchema>

export const GetStagesResponseSchema = z.object({
  Items: z
    .intersection(
      ListOfStageSchema,
      z.any().meta({ description: 'The elements from this collection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetStagesResponse = z.infer<typeof GetStagesResponseSchema>

export const GetTagsResponseSchema = z.object({
  Tags: z.intersection(TagsSchema, z.any()).exactOptional(),
})

export type GetTagsResponse = z.infer<typeof GetTagsResponseSchema>

export const GetVpcLinkResponseSchema = z.object({
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the VPC link was created.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the VPC link.' }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      SecurityGroupIdListSchema,
      z.any().meta({ description: 'A list of security group IDs for the VPC link.' }),
    )
    .exactOptional(),
  SubnetIds: z
    .intersection(
      SubnetIdListSchema,
      z.any().meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags for the VPC link.' }))
    .exactOptional(),
  VpcLinkId: z
    .intersection(IdSchema, z.any().meta({ description: 'The ID of the VPC link.' }))
    .exactOptional(),
  VpcLinkStatus: z
    .intersection(VpcLinkStatusSchema, z.any().meta({ description: 'The status of the VPC link.' }))
    .exactOptional(),
  VpcLinkStatusMessage: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z
        .any()
        .meta({ description: 'A message summarizing the cause of the status of the VPC link.' }),
    )
    .exactOptional(),
  VpcLinkVersion: z
    .intersection(
      VpcLinkVersionSchema,
      z.any().meta({ description: 'The version of the VPC link.' }),
    )
    .exactOptional(),
})

export type GetVpcLinkResponse = z.infer<typeof GetVpcLinkResponseSchema>

export const VpcLinkSchema = z
  .object({
    CreatedDate: z
      .intersection(
        TimestampIso8601Schema,
        z.any().meta({ description: 'The timestamp when the VPC link was created.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the VPC link.' }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdListSchema,
      z.any().meta({ description: 'A list of security group IDs for the VPC link.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdListSchema,
      z.any().meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
    ),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'Tags for the VPC link.' }))
      .exactOptional(),
    VpcLinkId: z.intersection(IdSchema, z.any().meta({ description: 'The ID of the VPC link.' })),
    VpcLinkStatus: z
      .intersection(
        VpcLinkStatusSchema,
        z.any().meta({ description: 'The status of the VPC link.' }),
      )
      .exactOptional(),
    VpcLinkStatusMessage: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z
          .any()
          .meta({ description: 'A message summarizing the cause of the status of the VPC link.' }),
      )
      .exactOptional(),
    VpcLinkVersion: z
      .intersection(
        VpcLinkVersionSchema,
        z.any().meta({ description: 'The version of the VPC link.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a VPC link.' })

export type VpcLink = z.infer<typeof VpcLinkSchema>

export const ListOfVpcLinkSchema = z.array(VpcLinkSchema)

export type ListOfVpcLink = z.infer<typeof ListOfVpcLinkSchema>

export const GetVpcLinksResponseSchema = z.object({
  Items: z
    .intersection(ListOfVpcLinkSchema, z.any().meta({ description: 'A collection of VPC links.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next page of elements from this collection. Not valid for the last element of the collection.',
        }),
    )
    .exactOptional(),
})

export type GetVpcLinksResponse = z.infer<typeof GetVpcLinksResponseSchema>

export const ImportApiResponseSchema = z.object({
  ApiEndpoint: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
    )
    .exactOptional(),
  ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API ID.' })).exactOptional(),
  ApiKeySelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  CorsConfiguration: z
    .intersection(
      CorsSchema,
      z.any().meta({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the API was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the API.' }),
    )
    .exactOptional(),
  DisableSchemaValidation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  DisableExecuteApiEndpoint: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
    )
    .exactOptional(),
  ImportInfo: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the API.' }),
    )
    .exactOptional(),
  ProtocolType: z
    .intersection(ProtocolTypeSchema, z.any().meta({ description: 'The API protocol.' }))
    .exactOptional(),
  RouteSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'A collection of tags associated with the API.' }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'A version identifier for the API.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
    )
    .exactOptional(),
})

export type ImportApiResponse = z.infer<typeof ImportApiResponseSchema>

export const ReimportApiResponseSchema = z.object({
  ApiEndpoint: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
    )
    .exactOptional(),
  ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API ID.' })).exactOptional(),
  ApiKeySelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  CorsConfiguration: z
    .intersection(
      CorsSchema,
      z.any().meta({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the API was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the API.' }),
    )
    .exactOptional(),
  DisableSchemaValidation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  DisableExecuteApiEndpoint: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
    )
    .exactOptional(),
  ImportInfo: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the API.' }),
    )
    .exactOptional(),
  ProtocolType: z
    .intersection(ProtocolTypeSchema, z.any().meta({ description: 'The API protocol.' }))
    .exactOptional(),
  RouteSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'A collection of tags associated with the API.' }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'A version identifier for the API.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
    )
    .exactOptional(),
})

export type ReimportApiResponse = z.infer<typeof ReimportApiResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UpdateApiResponseSchema = z.object({
  ApiEndpoint: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the API, of the form {api-id}.execute-api.{region}.amazonaws.com. The stage name is typically appended to this URI to form a complete path to a deployed API stage.',
        }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an API is managed by API Gateway. You can't update or delete a managed API by using API Gateway. A managed API can be deleted only through the tooling or service that created it.",
        }),
    )
    .exactOptional(),
  ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API ID.' })).exactOptional(),
  ApiKeySelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  CorsConfiguration: z
    .intersection(
      CorsSchema,
      z.any().meta({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the API was created.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the API.' }),
    )
    .exactOptional(),
  DisableSchemaValidation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  DisableExecuteApiEndpoint: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
    )
    .exactOptional(),
  ImportInfo: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The validation information during API import. This may include particular properties of your OpenAPI definition which are ignored during import. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the API.' }),
    )
    .exactOptional(),
  ProtocolType: z
    .intersection(ProtocolTypeSchema, z.any().meta({ description: 'The API protocol.' }))
    .exactOptional(),
  RouteSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'A collection of tags associated with the API.' }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'A version identifier for the API.' }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The warning messages reported when failonwarnings is turned on during API import.',
        }),
    )
    .exactOptional(),
})

export type UpdateApiResponse = z.infer<typeof UpdateApiResponseSchema>

export const UpdateApiMappingResponseSchema = z.object({
  ApiId: z
    .intersection(IdSchema, z.any().meta({ description: 'The API identifier.' }))
    .exactOptional(),
  ApiMappingId: z
    .intersection(IdSchema, z.any().meta({ description: 'The API mapping identifier.' }))
    .exactOptional(),
  ApiMappingKey: z
    .intersection(SelectionKeySchema, z.any().meta({ description: 'The API mapping key.' }))
    .exactOptional(),
  Stage: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The API stage.' }),
    )
    .exactOptional(),
})

export type UpdateApiMappingResponse = z.infer<typeof UpdateApiMappingResponseSchema>

export const UpdateAuthorizerResponseSchema = z.object({
  AuthorizerCredentialsArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
        }),
    )
    .exactOptional(),
  AuthorizerId: z
    .intersection(IdSchema, z.any().meta({ description: 'The authorizer identifier.' }))
    .exactOptional(),
  AuthorizerPayloadFormatVersion: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
        }),
    )
    .exactOptional(),
  AuthorizerResultTtlInSeconds: z
    .intersection(
      IntegerWithLengthBetween0And3600Schema,
      z
        .any()
        .meta({
          description:
            'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
        }),
    )
    .exactOptional(),
  AuthorizerType: z
    .intersection(
      AuthorizerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
    )
    .exactOptional(),
  AuthorizerUri: z
    .intersection(
      UriWithLengthBetween1And2048Schema,
      z
        .any()
        .meta({
          description:
            "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
        }),
    )
    .exactOptional(),
  EnableSimpleResponses: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        }),
    )
    .exactOptional(),
  IdentitySource: z
    .intersection(
      IdentitySourceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
    )
    .exactOptional(),
  IdentityValidationExpression: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z
        .any()
        .meta({
          description: 'The validation expression does not apply to the REQUEST authorizer.',
        }),
    )
    .exactOptional(),
  JwtConfiguration: z
    .intersection(
      JWTConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the authorizer.' }),
    )
    .exactOptional(),
})

export type UpdateAuthorizerResponse = z.infer<typeof UpdateAuthorizerResponseSchema>

export const UpdateDeploymentResponseSchema = z.object({
  AutoDeployed: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Specifies whether a deployment was automatically released.' }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The date and time when the Deployment resource was created.' }),
    )
    .exactOptional(),
  DeploymentId: z
    .intersection(IdSchema, z.any().meta({ description: 'The identifier for the deployment.' }))
    .exactOptional(),
  DeploymentStatus: z
    .intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The status of the deployment: PENDING, FAILED, or SUCCEEDED.' }),
    )
    .exactOptional(),
  DeploymentStatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'May contain additional feedback on the status of an API deployment.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description for the deployment.' }),
    )
    .exactOptional(),
})

export type UpdateDeploymentResponse = z.infer<typeof UpdateDeploymentResponseSchema>

export const UpdateDomainNameResponseSchema = z.object({
  ApiMappingSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z.any().meta({ description: 'The API mapping selection expression.' }),
    )
    .exactOptional(),
  DomainName: z
    .intersection(
      StringWithLengthBetween1And512Schema,
      z.any().meta({ description: 'The name of the DomainName resource.' }),
    )
    .exactOptional(),
  DomainNameConfigurations: z
    .intersection(
      DomainNameConfigurationsSchema,
      z.any().meta({ description: 'The domain name configurations.' }),
    )
    .exactOptional(),
  MutualTlsAuthentication: z
    .intersection(
      MutualTlsAuthenticationSchema,
      z
        .any()
        .meta({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The collection of tags associated with a domain name.' }),
    )
    .exactOptional(),
})

export type UpdateDomainNameResponse = z.infer<typeof UpdateDomainNameResponseSchema>

export const UpdateIntegrationResultSchema = z.object({
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether an integration is managed by API Gateway. If you created an API using using quick create, the resulting integration is managed by API Gateway. You can update a managed integration, but you can't delete it.",
        }),
    )
    .exactOptional(),
  ConnectionId: z
    .intersection(
      StringWithLengthBetween1And1024Schema,
      z
        .any()
        .meta({
          description:
            'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
  ConnectionType: z
    .intersection(
      ConnectionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
        }),
    )
    .exactOptional(),
  ContentHandlingStrategy: z
    .intersection(
      ContentHandlingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
    )
    .exactOptional(),
  CredentialsArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'Represents the description of an integration.' }),
    )
    .exactOptional(),
  IntegrationId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'Represents the identifier of an integration.' }),
    )
    .exactOptional(),
  IntegrationMethod: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: "Specifies the integration's HTTP method type." }),
    )
    .exactOptional(),
  IntegrationResponseSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The integration response selection expression for the integration. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-integration-response-selection-expressions">Integration Response Selection Expressions</a>.',
        }),
    )
    .exactOptional(),
  IntegrationSubtype: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z
        .any()
        .meta({
          description:
            'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
        }),
    )
    .exactOptional(),
  IntegrationType: z
    .intersection(
      IntegrationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
    )
    .exactOptional(),
  IntegrationUri: z
    .intersection(
      UriWithLengthBetween1And2048Schema,
      z
        .any()
        .meta({
          description:
            '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
        }),
    )
    .exactOptional(),
  PassthroughBehavior: z
    .intersection(
      PassthroughBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
        }),
    )
    .exactOptional(),
  PayloadFormatVersion: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z
        .any()
        .meta({
          description:
            'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
        }),
    )
    .exactOptional(),
  RequestParameters: z
    .intersection(
      IntegrationParametersSchema,
      z
        .any()
        .meta({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API itegrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to backend integrations. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt;. The action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        }),
    )
    .exactOptional(),
  RequestTemplates: z
    .intersection(
      TemplateMapSchema,
      z
        .any()
        .meta({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      ResponseParametersSchema,
      z
        .any()
        .meta({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
        }),
    )
    .exactOptional(),
  TemplateSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The template selection expression for the integration. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  TimeoutInMillis: z
    .intersection(
      IntegerWithLengthBetween50And30000Schema,
      z
        .any()
        .meta({
          description:
            'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
        }),
    )
    .exactOptional(),
  TlsConfig: z
    .intersection(
      TlsConfigSchema,
      z
        .any()
        .meta({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        }),
    )
    .exactOptional(),
})

export type UpdateIntegrationResult = z.infer<typeof UpdateIntegrationResultSchema>

export const UpdateIntegrationResponseResponseSchema = z.object({
  ContentHandlingStrategy: z
    .intersection(
      ContentHandlingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
        }),
    )
    .exactOptional(),
  IntegrationResponseId: z
    .intersection(IdSchema, z.any().meta({ description: 'The integration response ID.' }))
    .exactOptional(),
  IntegrationResponseKey: z
    .intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The integration response key.' }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      IntegrationParametersSchema,
      z
        .any()
        .meta({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where name is a valid and unique response header name and JSON-expression is a valid JSON expression without the $ prefix.',
        }),
    )
    .exactOptional(),
  ResponseTemplates: z
    .intersection(
      TemplateMapSchema,
      z
        .any()
        .meta({
          description:
            'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
    )
    .exactOptional(),
  TemplateSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({ description: 'The template selection expressions for the integration response.' }),
    )
    .exactOptional(),
})

export type UpdateIntegrationResponseResponse = z.infer<
  typeof UpdateIntegrationResponseResponseSchema
>

export const UpdateModelResponseSchema = z.object({
  ContentType: z
    .intersection(
      StringWithLengthBetween1And256Schema,
      z
        .any()
        .meta({ description: 'The content-type for the model, for example, "application/json".' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the model.' }),
    )
    .exactOptional(),
  ModelId: z
    .intersection(IdSchema, z.any().meta({ description: 'The model identifier.' }))
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the model. Must be alphanumeric.' }),
    )
    .exactOptional(),
  Schema: z
    .intersection(
      StringWithLengthBetween0And32KSchema,
      z
        .any()
        .meta({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
    )
    .exactOptional(),
})

export type UpdateModelResponse = z.infer<typeof UpdateModelResponseSchema>

export const UpdateRouteResultSchema = z.object({
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether a route is managed by API Gateway. If you created an API using quick create, the $default route is managed by API Gateway. You can't modify the $default route key.",
        }),
    )
    .exactOptional(),
  ApiKeyRequired: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether an API key is required for this route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  AuthorizationScopes: z
    .intersection(
      AuthorizationScopesSchema,
      z
        .any()
        .meta({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
    )
    .exactOptional(),
  AuthorizationType: z
    .intersection(
      AuthorizationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        }),
    )
    .exactOptional(),
  AuthorizerId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
    )
    .exactOptional(),
  ModelSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The model selection expression for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  OperationName: z
    .intersection(
      StringWithLengthBetween1And64Schema,
      z.any().meta({ description: 'The operation name for the route.' }),
    )
    .exactOptional(),
  RequestModels: z
    .intersection(
      RouteModelsSchema,
      z
        .any()
        .meta({
          description: 'The request models for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  RequestParameters: z
    .intersection(
      RouteParametersSchema,
      z
        .any()
        .meta({
          description: 'The request parameters for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  RouteId: z.intersection(IdSchema, z.any().meta({ description: 'The route ID.' })).exactOptional(),
  RouteKey: z
    .intersection(SelectionKeySchema, z.any().meta({ description: 'The route key for the route.' }))
    .exactOptional(),
  RouteResponseSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The route response selection expression for the route. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  Target: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The target for the route.' }),
    )
    .exactOptional(),
})

export type UpdateRouteResult = z.infer<typeof UpdateRouteResultSchema>

export const UpdateRouteResponseResponseSchema = z.object({
  ModelSelectionExpression: z
    .intersection(
      SelectionExpressionSchema,
      z
        .any()
        .meta({
          description:
            'Represents the model selection expression of a route response. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  ResponseModels: z
    .intersection(
      RouteModelsSchema,
      z.any().meta({ description: 'Represents the response models of a route response.' }),
    )
    .exactOptional(),
  ResponseParameters: z
    .intersection(
      RouteParametersSchema,
      z.any().meta({ description: 'Represents the response parameters of a route response.' }),
    )
    .exactOptional(),
  RouteResponseId: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'Represents the identifier of a route response.' }),
    )
    .exactOptional(),
  RouteResponseKey: z
    .intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'Represents the route response key of a route response.' }),
    )
    .exactOptional(),
})

export type UpdateRouteResponseResponse = z.infer<typeof UpdateRouteResponseResponseSchema>

export const UpdateStageResponseSchema = z.object({
  AccessLogSettings: z
    .intersection(
      AccessLogSettingsSchema,
      z.any().meta({ description: 'Settings for logging access in this stage.' }),
    )
    .exactOptional(),
  ApiGatewayManaged: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether a stage is managed by API Gateway. If you created an API using quick create, the $default stage is managed by API Gateway. You can't modify the $default stage.",
        }),
    )
    .exactOptional(),
  AutoDeploy: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        }),
    )
    .exactOptional(),
  ClientCertificateId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
        }),
    )
    .exactOptional(),
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the stage was created.' }),
    )
    .exactOptional(),
  DefaultRouteSettings: z
    .intersection(
      RouteSettingsSchema,
      z.any().meta({ description: 'Default route settings for the stage.' }),
    )
    .exactOptional(),
  DeploymentId: z
    .intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the Deployment that the Stage is associated with. Can't be updated if autoDeploy is enabled.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z.any().meta({ description: 'The description of the stage.' }),
    )
    .exactOptional(),
  LastDeploymentStatusMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Describes the status of the last deployment of a stage. Supported only for stages with autoDeploy enabled.',
        }),
    )
    .exactOptional(),
  LastUpdatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the stage was last updated.' }),
    )
    .exactOptional(),
  RouteSettings: z
    .intersection(
      RouteSettingsMapSchema,
      z.any().meta({ description: 'Route settings for the stage, by routeKey.' }),
    )
    .exactOptional(),
  StageName: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the stage.' }),
    )
    .exactOptional(),
  StageVariables: z
    .intersection(
      StageVariablesMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that defines the stage variables for a stage resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
    )
    .exactOptional(),
})

export type UpdateStageResponse = z.infer<typeof UpdateStageResponseSchema>

export const UpdateVpcLinkResponseSchema = z.object({
  CreatedDate: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The timestamp when the VPC link was created.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the VPC link.' }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      SecurityGroupIdListSchema,
      z.any().meta({ description: 'A list of security group IDs for the VPC link.' }),
    )
    .exactOptional(),
  SubnetIds: z
    .intersection(
      SubnetIdListSchema,
      z.any().meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'Tags for the VPC link.' }))
    .exactOptional(),
  VpcLinkId: z
    .intersection(IdSchema, z.any().meta({ description: 'The ID of the VPC link.' }))
    .exactOptional(),
  VpcLinkStatus: z
    .intersection(VpcLinkStatusSchema, z.any().meta({ description: 'The status of the VPC link.' }))
    .exactOptional(),
  VpcLinkStatusMessage: z
    .intersection(
      StringWithLengthBetween0And1024Schema,
      z
        .any()
        .meta({ description: 'A message summarizing the cause of the status of the VPC link.' }),
    )
    .exactOptional(),
  VpcLinkVersion: z
    .intersection(
      VpcLinkVersionSchema,
      z.any().meta({ description: 'The version of the VPC link.' }),
    )
    .exactOptional(),
})

export type UpdateVpcLinkResponse = z.infer<typeof UpdateVpcLinkResponseSchema>

export const CreateApiMappingRequestSchema = z
  .object({
    ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API identifier.' })),
    ApiMappingKey: z
      .intersection(SelectionKeySchema, z.any().meta({ description: 'The API mapping key.' }))
      .exactOptional(),
    Stage: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The API stage.' }),
    ),
  })
  .meta({ description: 'Creates a new ApiMapping resource to represent an API mapping.' })

export type CreateApiMappingRequest = z.infer<typeof CreateApiMappingRequestSchema>

export const CreateApiRequestSchema = z
  .object({
    ApiKeySelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
          }),
      )
      .exactOptional(),
    CorsConfiguration: z
      .intersection(
        CorsSchema,
        z
          .any()
          .meta({
            description:
              'A CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          }),
      )
      .exactOptional(),
    CredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null. Currently, this property is not used for HTTP integrations. Supported only for HTTP APIs.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the API.' }),
      )
      .exactOptional(),
    DisableSchemaValidation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    DisableExecuteApiEndpoint: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the API.' }),
    ),
    ProtocolType: z.intersection(
      ProtocolTypeSchema,
      z.any().meta({ description: 'The API protocol.' }),
    ),
    RouteKey: z
      .intersection(
        SelectionKeySchema,
        z
          .any()
          .meta({
            description:
              "This property is part of quick create. If you don't specify a routeKey, a default route of $default is created. The $default route acts as a catch-all for any request made to your API, for a particular stage. The $default route key can't be modified. You can add routes after creating the API, and you can update the route keys of additional routes. Supported only for HTTP APIs.",
          }),
      )
      .exactOptional(),
    RouteSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              'This property is part of quick create. Quick create produces an API with an integration, a default catch-all route, and a default stage which is configured to automatically deploy changes. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: 'A version identifier for the API.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new Api resource to represent an API.' })

export type CreateApiRequest = z.infer<typeof CreateApiRequestSchema>

export const CreateAuthorizerRequestSchema = z
  .object({
    AuthorizerCredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter. Supported only for REQUEST authorizers.",
          }),
      )
      .exactOptional(),
    AuthorizerPayloadFormatVersion: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
          }),
      )
      .exactOptional(),
    AuthorizerResultTtlInSeconds: z
      .intersection(
        IntegerWithLengthBetween0And3600Schema,
        z
          .any()
          .meta({
            description:
              'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
          }),
      )
      .exactOptional(),
    AuthorizerType: z.intersection(
      AuthorizerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
    ),
    AuthorizerUri: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
          }),
      )
      .exactOptional(),
    EnableSimpleResponses: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          }),
      )
      .exactOptional(),
    IdentitySource: z.intersection(
      IdentitySourceListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
        }),
    ),
    IdentityValidationExpression: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'This parameter is not used.' }),
      )
      .exactOptional(),
    JwtConfiguration: z
      .intersection(
        JWTConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the authorizer.' }),
    ),
  })
  .meta({ description: 'Creates a new Authorizer resource to represent an authorizer.' })

export type CreateAuthorizerRequest = z.infer<typeof CreateAuthorizerRequestSchema>

export const CreateDeploymentRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description for the deployment resource.' }),
      )
      .exactOptional(),
    StageName: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z
          .any()
          .meta({
            description: 'The name of the Stage resource for the Deployment resource to create.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new Deployment resource to represent a deployment.' })

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const MutualTlsAuthenticationInputSchema = z.object({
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

export type MutualTlsAuthenticationInput = z.infer<typeof MutualTlsAuthenticationInputSchema>

export const CreateDomainNameRequestSchema = z
  .object({
    DomainName: z.intersection(
      StringWithLengthBetween1And512Schema,
      z.any().meta({ description: 'The domain name.' }),
    ),
    DomainNameConfigurations: z
      .intersection(
        DomainNameConfigurationsSchema,
        z.any().meta({ description: 'The domain name configurations.' }),
      )
      .exactOptional(),
    MutualTlsAuthentication: z
      .intersection(
        MutualTlsAuthenticationInputSchema,
        z
          .any()
          .meta({
            description: 'The mutual TLS authentication configuration for a custom domain name.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The collection of tags associated with a domain name.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new DomainName resource to represent a domain name.' })

export type CreateDomainNameRequest = z.infer<typeof CreateDomainNameRequestSchema>

export const TlsConfigInputSchema = z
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

export type TlsConfigInput = z.infer<typeof TlsConfigInputSchema>

export const CreateIntegrationRequestSchema = z
  .object({
    ConnectionId: z
      .intersection(
        StringWithLengthBetween1And1024Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    ConnectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
          }),
      )
      .exactOptional(),
    ContentHandlingStrategy: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          }),
      )
      .exactOptional(),
    CredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the integration.' }),
      )
      .exactOptional(),
    IntegrationMethod: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: "Specifies the integration's HTTP method type." }),
      )
      .exactOptional(),
    IntegrationSubtype: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z
          .any()
          .meta({
            description:
              'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
          }),
      )
      .exactOptional(),
    IntegrationType: z.intersection(
      IntegrationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
        }),
    ),
    IntegrationUri: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
          }),
      )
      .exactOptional(),
    PassthroughBehavior: z
      .intersection(
        PassthroughBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
          }),
      )
      .exactOptional(),
    PayloadFormatVersion: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
          }),
      )
      .exactOptional(),
    RequestParameters: z
      .intersection(
        IntegrationParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n               , where \n                  <replaceable>{location}</replaceable>\n                is querystring, path, or header; and \n                  <replaceable>{name}</replaceable>\n                must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          }),
      )
      .exactOptional(),
    RequestTemplates: z
      .intersection(
        TemplateMapSchema,
        z
          .any()
          .meta({
            description:
              'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    ResponseParameters: z
      .intersection(
        ResponseParametersSchema,
        z
          .any()
          .meta({
            description:
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
          }),
      )
      .exactOptional(),
    TemplateSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z.any().meta({ description: 'The template selection expression for the integration.' }),
      )
      .exactOptional(),
    TimeoutInMillis: z
      .intersection(
        IntegerWithLengthBetween50And30000Schema,
        z
          .any()
          .meta({
            description:
              'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
          }),
      )
      .exactOptional(),
    TlsConfig: z
      .intersection(
        TlsConfigInputSchema,
        z
          .any()
          .meta({
            description:
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new Integration resource to represent an integration.' })

export type CreateIntegrationRequest = z.infer<typeof CreateIntegrationRequestSchema>

export const CreateIntegrationResponseRequestSchema = z
  .object({
    ContentHandlingStrategy: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          }),
      )
      .exactOptional(),
    IntegrationResponseKey: z.intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The integration response key.' }),
    ),
    ResponseParameters: z
      .intersection(
        IntegrationParametersSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.{name}, where {name} is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.{name} or integration.response.body.{JSON-expression}, where {name} is a valid and unique response header name and {JSON-expression} is a valid JSON expression without the $ prefix.',
          }),
      )
      .exactOptional(),
    ResponseTemplates: z
      .intersection(
        TemplateMapSchema,
        z
          .any()
          .meta({
            description:
              'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          }),
      )
      .exactOptional(),
    TemplateSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The template selection expression for the integration response. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Creates a new IntegrationResponse resource to represent an integration response.',
  })

export type CreateIntegrationResponseRequest = z.infer<
  typeof CreateIntegrationResponseRequestSchema
>

export const CreateModelRequestSchema = z
  .object({
    ContentType: z
      .intersection(
        StringWithLengthBetween1And256Schema,
        z
          .any()
          .meta({
            description: 'The content-type for the model, for example, "application/json".',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the model.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the model. Must be alphanumeric.' }),
    ),
    Schema: z.intersection(
      StringWithLengthBetween0And32KSchema,
      z
        .any()
        .meta({
          description:
            'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
        }),
    ),
  })
  .meta({ description: 'Creates a new Model.' })

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const CreateRouteRequestSchema = z
  .object({
    ApiKeyRequired: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    AuthorizationScopes: z
      .intersection(
        AuthorizationScopesSchema,
        z.any().meta({ description: 'The authorization scopes supported by this route.' }),
      )
      .exactOptional(),
    AuthorizationType: z
      .intersection(
        AuthorizationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          }),
      )
      .exactOptional(),
    AuthorizerId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          }),
      )
      .exactOptional(),
    ModelSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The model selection expression for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    OperationName: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: 'The operation name for the route.' }),
      )
      .exactOptional(),
    RequestModels: z
      .intersection(
        RouteModelsSchema,
        z
          .any()
          .meta({
            description: 'The request models for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    RequestParameters: z
      .intersection(
        RouteParametersSchema,
        z
          .any()
          .meta({
            description: 'The request parameters for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    RouteKey: z.intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The route key for the route.' }),
    ),
    RouteResponseSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The route response selection expression for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The target for the route.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new Route resource to represent a route.' })

export type CreateRouteRequest = z.infer<typeof CreateRouteRequestSchema>

export const CreateRouteResponseRequestSchema = z
  .object({
    ModelSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The model selection expression for the route response. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    ResponseModels: z
      .intersection(
        RouteModelsSchema,
        z.any().meta({ description: 'The response models for the route response.' }),
      )
      .exactOptional(),
    ResponseParameters: z
      .intersection(
        RouteParametersSchema,
        z.any().meta({ description: 'The route response parameters.' }),
      )
      .exactOptional(),
    RouteResponseKey: z.intersection(
      SelectionKeySchema,
      z.any().meta({ description: 'The route response key.' }),
    ),
  })
  .meta({ description: 'Creates a new RouteResponse resource to represent a route response.' })

export type CreateRouteResponseRequest = z.infer<typeof CreateRouteResponseRequestSchema>

export const CreateStageRequestSchema = z
  .object({
    AccessLogSettings: z
      .intersection(
        AccessLogSettingsSchema,
        z.any().meta({ description: 'Settings for logging access in this stage.' }),
      )
      .exactOptional(),
    AutoDeploy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          }),
      )
      .exactOptional(),
    ClientCertificateId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of a client certificate for a Stage. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    DefaultRouteSettings: z
      .intersection(
        RouteSettingsSchema,
        z.any().meta({ description: 'The default route settings for the stage.' }),
      )
      .exactOptional(),
    DeploymentId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The deployment identifier of the API stage.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description for the API stage.' }),
      )
      .exactOptional(),
    RouteSettings: z
      .intersection(
        RouteSettingsMapSchema,
        z.any().meta({ description: 'Route settings for the stage, by routeKey.' }),
      )
      .exactOptional(),
    StageName: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the stage.' }),
    ),
    StageVariables: z
      .intersection(
        StageVariablesMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new Stage resource to represent a stage.' })

export type CreateStageRequest = z.infer<typeof CreateStageRequestSchema>

export const CreateVpcLinkRequestSchema = z
  .object({
    Name: z.intersection(
      StringWithLengthBetween1And128Schema,
      z.any().meta({ description: 'The name of the VPC link.' }),
    ),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdListSchema,
        z.any().meta({ description: 'A list of security group IDs for the VPC link.' }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      SubnetIdListSchema,
      z.any().meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
    ),
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A list of tags.' }))
      .exactOptional(),
  })
  .meta({ description: 'Creates a VPC link' })

export type CreateVpcLinkRequest = z.infer<typeof CreateVpcLinkRequestSchema>

export const DeleteAccessLogSettingsRequestSchema = z.object({})

export type DeleteAccessLogSettingsRequest = z.infer<typeof DeleteAccessLogSettingsRequestSchema>

export const DeleteApiMappingRequestSchema = z.object({})

export type DeleteApiMappingRequest = z.infer<typeof DeleteApiMappingRequestSchema>

export const DeleteApiRequestSchema = z.object({})

export type DeleteApiRequest = z.infer<typeof DeleteApiRequestSchema>

export const DeleteAuthorizerRequestSchema = z.object({})

export type DeleteAuthorizerRequest = z.infer<typeof DeleteAuthorizerRequestSchema>

export const DeleteCorsConfigurationRequestSchema = z.object({})

export type DeleteCorsConfigurationRequest = z.infer<typeof DeleteCorsConfigurationRequestSchema>

export const DeleteDeploymentRequestSchema = z.object({})

export type DeleteDeploymentRequest = z.infer<typeof DeleteDeploymentRequestSchema>

export const DeleteDomainNameRequestSchema = z.object({})

export type DeleteDomainNameRequest = z.infer<typeof DeleteDomainNameRequestSchema>

export const DeleteIntegrationRequestSchema = z.object({})

export type DeleteIntegrationRequest = z.infer<typeof DeleteIntegrationRequestSchema>

export const DeleteIntegrationResponseRequestSchema = z.object({})

export type DeleteIntegrationResponseRequest = z.infer<
  typeof DeleteIntegrationResponseRequestSchema
>

export const DeleteModelRequestSchema = z.object({})

export type DeleteModelRequest = z.infer<typeof DeleteModelRequestSchema>

export const DeleteRouteRequestSchema = z.object({})

export type DeleteRouteRequest = z.infer<typeof DeleteRouteRequestSchema>

export const DeleteRouteRequestParameterRequestSchema = z.object({})

export type DeleteRouteRequestParameterRequest = z.infer<
  typeof DeleteRouteRequestParameterRequestSchema
>

export const DeleteRouteResponseRequestSchema = z.object({})

export type DeleteRouteResponseRequest = z.infer<typeof DeleteRouteResponseRequestSchema>

export const DeleteRouteSettingsRequestSchema = z.object({})

export type DeleteRouteSettingsRequest = z.infer<typeof DeleteRouteSettingsRequestSchema>

export const DeleteStageRequestSchema = z.object({})

export type DeleteStageRequest = z.infer<typeof DeleteStageRequestSchema>

export const DeleteVpcLinkRequestSchema = z.object({})

export type DeleteVpcLinkRequest = z.infer<typeof DeleteVpcLinkRequestSchema>

export const ExportApiRequestSchema = z.object({})

export type ExportApiRequest = z.infer<typeof ExportApiRequestSchema>

export const ResetAuthorizersCacheRequestSchema = z.object({})

export type ResetAuthorizersCacheRequest = z.infer<typeof ResetAuthorizersCacheRequestSchema>

export const GetApiMappingRequestSchema = z.object({})

export type GetApiMappingRequest = z.infer<typeof GetApiMappingRequestSchema>

export const GetApiMappingsRequestSchema = z.object({})

export type GetApiMappingsRequest = z.infer<typeof GetApiMappingsRequestSchema>

export const GetApiRequestSchema = z.object({})

export type GetApiRequest = z.infer<typeof GetApiRequestSchema>

export const GetApisRequestSchema = z.object({})

export type GetApisRequest = z.infer<typeof GetApisRequestSchema>

export const GetAuthorizerRequestSchema = z.object({})

export type GetAuthorizerRequest = z.infer<typeof GetAuthorizerRequestSchema>

export const GetAuthorizersRequestSchema = z.object({})

export type GetAuthorizersRequest = z.infer<typeof GetAuthorizersRequestSchema>

export const GetDeploymentRequestSchema = z.object({})

export type GetDeploymentRequest = z.infer<typeof GetDeploymentRequestSchema>

export const GetDeploymentsRequestSchema = z.object({})

export type GetDeploymentsRequest = z.infer<typeof GetDeploymentsRequestSchema>

export const GetDomainNameRequestSchema = z.object({})

export type GetDomainNameRequest = z.infer<typeof GetDomainNameRequestSchema>

export const GetDomainNamesRequestSchema = z.object({})

export type GetDomainNamesRequest = z.infer<typeof GetDomainNamesRequestSchema>

export const GetIntegrationRequestSchema = z.object({})

export type GetIntegrationRequest = z.infer<typeof GetIntegrationRequestSchema>

export const GetIntegrationResponseRequestSchema = z.object({})

export type GetIntegrationResponseRequest = z.infer<typeof GetIntegrationResponseRequestSchema>

export const GetIntegrationResponsesRequestSchema = z.object({})

export type GetIntegrationResponsesRequest = z.infer<typeof GetIntegrationResponsesRequestSchema>

export const GetIntegrationsRequestSchema = z.object({})

export type GetIntegrationsRequest = z.infer<typeof GetIntegrationsRequestSchema>

export const GetModelRequestSchema = z.object({})

export type GetModelRequest = z.infer<typeof GetModelRequestSchema>

export const GetModelTemplateRequestSchema = z.object({})

export type GetModelTemplateRequest = z.infer<typeof GetModelTemplateRequestSchema>

export const GetModelsRequestSchema = z.object({})

export type GetModelsRequest = z.infer<typeof GetModelsRequestSchema>

export const GetRouteRequestSchema = z.object({})

export type GetRouteRequest = z.infer<typeof GetRouteRequestSchema>

export const GetRouteResponseRequestSchema = z.object({})

export type GetRouteResponseRequest = z.infer<typeof GetRouteResponseRequestSchema>

export const GetRouteResponsesRequestSchema = z.object({})

export type GetRouteResponsesRequest = z.infer<typeof GetRouteResponsesRequestSchema>

export const GetRoutesRequestSchema = z.object({})

export type GetRoutesRequest = z.infer<typeof GetRoutesRequestSchema>

export const GetStageRequestSchema = z.object({})

export type GetStageRequest = z.infer<typeof GetStageRequestSchema>

export const GetStagesRequestSchema = z.object({})

export type GetStagesRequest = z.infer<typeof GetStagesRequestSchema>

export const GetTagsRequestSchema = z.object({})

export type GetTagsRequest = z.infer<typeof GetTagsRequestSchema>

export const GetVpcLinkRequestSchema = z.object({})

export type GetVpcLinkRequest = z.infer<typeof GetVpcLinkRequestSchema>

export const GetVpcLinksRequestSchema = z.object({})

export type GetVpcLinksRequest = z.infer<typeof GetVpcLinksRequestSchema>

export const ImportApiRequestSchema = z
  .object({
    Body: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
    ),
  })
  .meta({ description: '' })

export type ImportApiRequest = z.infer<typeof ImportApiRequestSchema>

export const ReimportApiRequestSchema = z
  .object({
    Body: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
    ),
  })
  .meta({ description: '' })

export type ReimportApiRequest = z.infer<typeof ReimportApiRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new Tag resource to represent a tag.' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApiMappingRequestSchema = z
  .object({
    ApiId: z.intersection(IdSchema, z.any().meta({ description: 'The API identifier.' })),
    ApiMappingKey: z
      .intersection(SelectionKeySchema, z.any().meta({ description: 'The API mapping key.' }))
      .exactOptional(),
    Stage: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The API stage.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an ApiMapping.' })

export type UpdateApiMappingRequest = z.infer<typeof UpdateApiMappingRequestSchema>

export const UpdateApiRequestSchema = z
  .object({
    ApiKeySelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'An API key selection expression. Supported only for WebSocket APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">API Key Selection Expressions</a>.',
          }),
      )
      .exactOptional(),
    CorsConfiguration: z
      .intersection(
        CorsSchema,
        z.any().meta({ description: 'A CORS configuration. Supported only for HTTP APIs.' }),
      )
      .exactOptional(),
    CredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "This property is part of quick create. It specifies the credentials required for the integration, if any. For a Lambda integration, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, don't specify this parameter. Currently, this property is not used for HTTP integrations. If provided, this value replaces the credentials associated with the quick create integration. Supported only for HTTP APIs.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the API.' }),
      )
      .exactOptional(),
    DisableSchemaValidation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    DisableExecuteApiEndpoint: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The name of the API.' }),
      )
      .exactOptional(),
    RouteKey: z
      .intersection(
        SelectionKeySchema,
        z
          .any()
          .meta({
            description:
              'This property is part of quick create. If not specified, the route created using quick create is kept. Otherwise, this value replaces the route key of the quick create route. Additional routes may still be added after the API is updated. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    RouteSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The route selection expression for the API. For HTTP APIs, the routeSelectionExpression must be ${request.method} ${request.path}. If not provided, this will be the default for HTTP APIs. This property is required for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              "This property is part of quick create. For HTTP integrations, specify a fully qualified URL. For Lambda integrations, specify a function ARN. The type of the integration will be HTTP_PROXY or AWS_PROXY, respectively. The value provided updates the integration URI and integration type. You can update a quick-created target, but you can't remove it from an API. Supported only for HTTP APIs.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: 'A version identifier for the API.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an Api.' })

export type UpdateApiRequest = z.infer<typeof UpdateApiRequestSchema>

export const UpdateAuthorizerRequestSchema = z
  .object({
    AuthorizerCredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, don't specify this parameter.",
          }),
      )
      .exactOptional(),
    AuthorizerPayloadFormatVersion: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the format of the payload sent to an HTTP API Lambda authorizer. Required for HTTP API Lambda authorizers. Supported values are 1.0 and 2.0. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.',
          }),
      )
      .exactOptional(),
    AuthorizerResultTtlInSeconds: z
      .intersection(
        IntegerWithLengthBetween0And3600Schema,
        z
          .any()
          .meta({
            description:
              'The time to live (TTL) for cached authorizer results, in seconds. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway caches authorizer responses. The maximum value is 3600, or 1 hour. Supported only for HTTP API Lambda authorizers.',
          }),
      )
      .exactOptional(),
    AuthorizerType: z
      .intersection(
        AuthorizerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          }),
      )
      .exactOptional(),
    AuthorizerUri: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              "The authorizer's Uniform Resource Identifier (URI). For REQUEST authorizers, this must be a well-formed Lambda function URI, for example, arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:<replaceable>{account_id}</replaceable>:function:<replaceable>{lambda_function_name}</replaceable>/invocations. In general, the URI has this form: arn:aws:apigateway:<replaceable>{region}</replaceable>:lambda:path/<replaceable>{service_api}</replaceable>\n               , where <replaceable></replaceable>{region} is the same as the region hosting the Lambda function, path indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial /. For Lambda functions, this is usually of the form /2015-03-31/functions/[FunctionARN]/invocations. Supported only for REQUEST authorizers.",
          }),
      )
      .exactOptional(),
    EnableSimpleResponses: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          }),
      )
      .exactOptional(),
    IdentitySource: z
      .intersection(
        IdentitySourceListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identity source for which authorization is requested.</p> <p>For a REQUEST authorizer, this is optional. The value is a set of one or more mapping expressions of the specified request parameters. The identity source can be headers, query string parameters, stage variables, and context parameters. For example, if an Auth header and a Name query string parameter are defined as identity sources, this value is route.request.header.Auth, route.request.querystring.Name for WebSocket APIs. For HTTP APIs, use selection expressions prefixed with $, for example, $request.header.Auth, $request.querystring.Name. These parameters are used to perform runtime validation for Lambda-based authorizers by verifying all of the identity-related request parameters are present in the request, not null, and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function. Otherwise, it returns a 401 Unauthorized response without calling the Lambda function. For HTTP APIs, identity sources are also used as the cache key when caching is enabled. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>.</p> <p>For JWT, a single entry that specifies where to extract the JSON Web Token (JWT) from inbound requests. Currently only header-based and query parameter-based selections are supported, for example $request.header.Authorization.</p>',
          }),
      )
      .exactOptional(),
    IdentityValidationExpression: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'This parameter is not used.' }),
      )
      .exactOptional(),
    JwtConfiguration: z
      .intersection(
        JWTConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The name of the authorizer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an Authorizer.' })

export type UpdateAuthorizerRequest = z.infer<typeof UpdateAuthorizerRequestSchema>

export const UpdateDeploymentRequestSchema = z
  .object({
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description for the deployment resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates a Deployment.' })

export type UpdateDeploymentRequest = z.infer<typeof UpdateDeploymentRequestSchema>

export const UpdateDomainNameRequestSchema = z
  .object({
    DomainNameConfigurations: z
      .intersection(
        DomainNameConfigurationsSchema,
        z.any().meta({ description: 'The domain name configurations.' }),
      )
      .exactOptional(),
    MutualTlsAuthentication: z
      .intersection(
        MutualTlsAuthenticationInputSchema,
        z
          .any()
          .meta({
            description: 'The mutual TLS authentication configuration for a custom domain name.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates a DomainName.' })

export type UpdateDomainNameRequest = z.infer<typeof UpdateDomainNameRequestSchema>

export const UpdateIntegrationRequestSchema = z
  .object({
    ConnectionId: z
      .intersection(
        StringWithLengthBetween1And1024Schema,
        z
          .any()
          .meta({
            description:
              'The ID of the VPC link for a private integration. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
    ConnectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the network connection to the integration endpoint. Specify INTERNET for connections through the public routable internet or VPC_LINK for private connections between API Gateway and resources in a VPC. The default value is INTERNET.',
          }),
      )
      .exactOptional(),
    ContentHandlingStrategy: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          }),
      )
      .exactOptional(),
    CredentialsArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string arn:aws:iam::*:user/*. To use resource-based permissions on supported AWS services, specify null.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the integration' }),
      )
      .exactOptional(),
    IntegrationMethod: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: "Specifies the integration's HTTP method type." }),
      )
      .exactOptional(),
    IntegrationSubtype: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z
          .any()
          .meta({
            description:
              'Supported only for HTTP API AWS_PROXY integrations. Specifies the AWS service action to invoke. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services-reference.html">Integration subtype reference</a>.',
          }),
      )
      .exactOptional(),
    IntegrationType: z
      .intersection(
        IntegrationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The integration type of an integration. One of the following:</p> <p>AWS: for integrating the route or method request with an AWS service action, including the Lambda function-invoking action. With the Lambda function-invoking action, this is referred to as the Lambda custom integration. With any other AWS service action, this is known as AWS integration. Supported only for WebSocket APIs.</p> <p>AWS_PROXY: for integrating the route or method request with a Lambda function or other AWS service action. This integration is also referred to as a Lambda proxy integration.</p> <p>HTTP: for integrating the route or method request with an HTTP endpoint. This integration is also referred to as the HTTP custom integration. Supported only for WebSocket APIs.</p> <p>HTTP_PROXY: for integrating the route or method request with an HTTP endpoint, with the client request passed through as-is. This is also referred to as HTTP proxy integration. For HTTP API private integrations, use an HTTP_PROXY integration.</p> <p>MOCK: for integrating the route or method request with API Gateway as a "loopback" endpoint without invoking any backend. Supported only for WebSocket APIs.</p>',
          }),
      )
      .exactOptional(),
    IntegrationUri: z
      .intersection(
        UriWithLengthBetween1And2048Schema,
        z
          .any()
          .meta({
            description:
              '<p>For a Lambda integration, specify the URI of a Lambda function.</p> <p>For an HTTP integration, specify a fully-qualified URL.</p> <p>For an HTTP API private integration, specify the ARN of an Application Load Balancer listener, Network Load Balancer listener, or AWS Cloud Map service. If you specify the ARN of an AWS Cloud Map service, API Gateway uses DiscoverInstances to identify resources. You can use query parameters to target specific resources. To learn more, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_DiscoverInstances.html">DiscoverInstances</a>. For private integrations, all resources must be owned by the same AWS account.</p>',
          }),
      )
      .exactOptional(),
    PassthroughBehavior: z
      .intersection(
        PassthroughBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the requestTemplates property on the Integration resource. There are three valid values: WHEN_NO_MATCH, WHEN_NO_TEMPLATES, and NEVER. Supported only for WebSocket APIs.</p> <p>WHEN_NO_MATCH passes the request body for unmapped content types through to the integration backend without transformation.</p> <p>NEVER rejects unmapped content types with an HTTP 415 Unsupported Media Type response.</p> <p>WHEN_NO_TEMPLATES allows pass-through when the integration has no content types mapped to templates. However, if there is at least one content type defined, unmapped content types will be rejected with the same HTTP 415 Unsupported Media Type response.</p>',
          }),
      )
      .exactOptional(),
    PayloadFormatVersion: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the format of the payload sent to an integration. Required for HTTP APIs.',
          }),
      )
      .exactOptional(),
    RequestParameters: z
      .intersection(
        IntegrationParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations, without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.">Transforming API requests and responses</a>.</p>',
          }),
      )
      .exactOptional(),
    RequestTemplates: z
      .intersection(
        TemplateMapSchema,
        z
          .any()
          .meta({
            description:
              'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    ResponseParameters: z
      .intersection(
        ResponseParametersSchema,
        z
          .any()
          .meta({
            description:
              'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients. Specify a key-value map from a selection key to response parameters. The selection key must be a valid HTTP status code within the range of 200-599. Response parameters are a key-value map. The key must match pattern &lt;action&gt;:&lt;header&gt;.&lt;location&gt; or overwrite.statuscode. The action can be append, overwrite or remove. The value can be a static value, or map to response data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.',
          }),
      )
      .exactOptional(),
    TemplateSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z.any().meta({ description: 'The template selection expression for the integration.' }),
      )
      .exactOptional(),
    TimeoutInMillis: z
      .intersection(
        IntegerWithLengthBetween50And30000Schema,
        z
          .any()
          .meta({
            description:
              'Custom timeout between 50 and 29,000 milliseconds for WebSocket APIs and between 50 and 30,000 milliseconds for HTTP APIs. The default timeout is 29 seconds for WebSocket APIs and 30 seconds for HTTP APIs.',
          }),
      )
      .exactOptional(),
    TlsConfig: z
      .intersection(
        TlsConfigInputSchema,
        z
          .any()
          .meta({
            description:
              'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an Integration.' })

export type UpdateIntegrationRequest = z.infer<typeof UpdateIntegrationRequestSchema>

export const UpdateIntegrationResponseRequestSchema = z
  .object({
    ContentHandlingStrategy: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Supported only for WebSocket APIs. Specifies how to handle response payload content type conversions. Supported values are CONVERT_TO_BINARY and CONVERT_TO_TEXT, with the following behaviors:</p> <p>CONVERT_TO_BINARY: Converts a response payload from a Base64-encoded string to the corresponding binary blob.</p> <p>CONVERT_TO_TEXT: Converts a response payload from a binary blob to a Base64-encoded string.</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the route response or method response without modification.</p>',
          }),
      )
      .exactOptional(),
    IntegrationResponseKey: z
      .intersection(
        SelectionKeySchema,
        z.any().meta({ description: 'The integration response key.' }),
      )
      .exactOptional(),
    ResponseParameters: z
      .intersection(
        IntegrationParametersSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying response parameters that are passed to the method response from the backend. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of method.response.header.<replaceable>{name}</replaceable>\n               , where name is a valid and unique header name. The mapped non-static value must match the pattern of integration.response.header.<replaceable>{name}</replaceable>\n                or integration.response.body.<replaceable>{JSON-expression}</replaceable>\n               , where \n                  <replaceable>{name}</replaceable>\n                is a valid and unique response header name and \n                  <replaceable>{JSON-expression}</replaceable>\n                is a valid JSON expression without the $ prefix.',
          }),
      )
      .exactOptional(),
    ResponseTemplates: z
      .intersection(
        TemplateMapSchema,
        z
          .any()
          .meta({
            description:
              'The collection of response templates for the integration response as a string-to-string map of key-value pairs. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          }),
      )
      .exactOptional(),
    TemplateSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The template selection expression for the integration response. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an IntegrationResponses.' })

export type UpdateIntegrationResponseRequest = z.infer<
  typeof UpdateIntegrationResponseRequestSchema
>

export const UpdateModelRequestSchema = z
  .object({
    ContentType: z
      .intersection(
        StringWithLengthBetween1And256Schema,
        z
          .any()
          .meta({
            description: 'The content-type for the model, for example, "application/json".',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description of the model.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The name of the model.' }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        StringWithLengthBetween0And32KSchema,
        z
          .any()
          .meta({
            description:
              'The schema for the model. For application/json models, this should be JSON schema draft 4 model.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates a Model.' })

export type UpdateModelRequest = z.infer<typeof UpdateModelRequestSchema>

export const UpdateRouteRequestSchema = z
  .object({
    ApiKeyRequired: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    AuthorizationScopes: z
      .intersection(
        AuthorizationScopesSchema,
        z.any().meta({ description: 'The authorization scopes supported by this route.' }),
      )
      .exactOptional(),
    AuthorizationType: z
      .intersection(
        AuthorizationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authorization type for the route. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          }),
      )
      .exactOptional(),
    AuthorizerId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Authorizer resource to be associated with this route. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          }),
      )
      .exactOptional(),
    ModelSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The model selection expression for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    OperationName: z
      .intersection(
        StringWithLengthBetween1And64Schema,
        z.any().meta({ description: 'The operation name for the route.' }),
      )
      .exactOptional(),
    RequestModels: z
      .intersection(
        RouteModelsSchema,
        z
          .any()
          .meta({
            description: 'The request models for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    RequestParameters: z
      .intersection(
        RouteParametersSchema,
        z
          .any()
          .meta({
            description: 'The request parameters for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    RouteKey: z
      .intersection(
        SelectionKeySchema,
        z.any().meta({ description: 'The route key for the route.' }),
      )
      .exactOptional(),
    RouteResponseSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The route response selection expression for the route. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The target for the route.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates a Route.' })

export type UpdateRouteRequest = z.infer<typeof UpdateRouteRequestSchema>

export const UpdateRouteResponseRequestSchema = z
  .object({
    ModelSelectionExpression: z
      .intersection(
        SelectionExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The model selection expression for the route response. Supported only for WebSocket APIs.',
          }),
      )
      .exactOptional(),
    ResponseModels: z
      .intersection(
        RouteModelsSchema,
        z.any().meta({ description: 'The response models for the route response.' }),
      )
      .exactOptional(),
    ResponseParameters: z
      .intersection(
        RouteParametersSchema,
        z.any().meta({ description: 'The route response parameters.' }),
      )
      .exactOptional(),
    RouteResponseKey: z
      .intersection(SelectionKeySchema, z.any().meta({ description: 'The route response key.' }))
      .exactOptional(),
  })
  .meta({ description: 'Updates a RouteResponse.' })

export type UpdateRouteResponseRequest = z.infer<typeof UpdateRouteResponseRequestSchema>

export const UpdateStageRequestSchema = z
  .object({
    AccessLogSettings: z
      .intersection(
        AccessLogSettingsSchema,
        z.any().meta({ description: 'Settings for logging access in this stage.' }),
      )
      .exactOptional(),
    AutoDeploy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          }),
      )
      .exactOptional(),
    ClientCertificateId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The identifier of a client certificate for a Stage.' }),
      )
      .exactOptional(),
    DefaultRouteSettings: z
      .intersection(
        RouteSettingsSchema,
        z.any().meta({ description: 'The default route settings for the stage.' }),
      )
      .exactOptional(),
    DeploymentId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              "The deployment identifier for the API stage. Can't be updated if autoDeploy is enabled.",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringWithLengthBetween0And1024Schema,
        z.any().meta({ description: 'The description for the API stage.' }),
      )
      .exactOptional(),
    RouteSettings: z
      .intersection(
        RouteSettingsMapSchema,
        z.any().meta({ description: 'Route settings for the stage.' }),
      )
      .exactOptional(),
    StageVariables: z
      .intersection(
        StageVariablesMapSchema,
        z
          .any()
          .meta({
            description:
              'A map that defines the stage variables for a Stage. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9-._~:/?#&amp;=,]+.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates a Stage.' })

export type UpdateStageRequest = z.infer<typeof UpdateStageRequestSchema>

export const UpdateVpcLinkRequestSchema = z
  .object({
    Name: z
      .intersection(
        StringWithLengthBetween1And128Schema,
        z.any().meta({ description: 'The name of the VPC link.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates a VPC link.' })

export type UpdateVpcLinkRequest = z.infer<typeof UpdateVpcLinkRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV2ApisHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApisResponseSchema,
})

export const putV2ApisHandler = defineHandler({
  query: z.object({
    basepath: z.string().exactOptional(),
    failOnWarnings: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    body: z.string().meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
  }),
  response: ImportApiResponseSchema,
})

export const postV2ApisHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateApiResponseSchema,
})

export const getV2DomainnamesDomainNameApimappingsHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApiMappingsResponseSchema,
})

export const postV2DomainnamesDomainNameApimappingsHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateApiMappingResponseSchema,
})

export const getV2ApisApiIdAuthorizersHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAuthorizersResponseSchema,
})

export const postV2ApisApiIdAuthorizersHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateAuthorizerResponseSchema,
})

export const getV2ApisApiIdDeploymentsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDeploymentsResponseSchema,
})

export const postV2ApisApiIdDeploymentsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .meta({ description: 'A string with a length between [0-1024].' })
      .exactOptional(),
    stageName: z
      .string()
      .meta({ description: 'A string with a length between [1-128].' })
      .exactOptional(),
  }),
  response: CreateDeploymentResponseSchema,
})

export const getV2DomainnamesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDomainNamesResponseSchema,
})

export const postV2DomainnamesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateDomainNameResponseSchema,
})

export const getV2ApisApiIdIntegrationsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetIntegrationsResponseSchema,
})

export const postV2ApisApiIdIntegrationsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateIntegrationResultSchema,
})

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler = defineHandler({
  param: z.object({ apiId: z.string(), integrationId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetIntegrationResponsesResponseSchema,
})

export const postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesHandler = defineHandler({
  param: z.object({ apiId: z.string(), integrationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateIntegrationResponseResponseSchema,
})

export const getV2ApisApiIdModelsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetModelsResponseSchema,
})

export const postV2ApisApiIdModelsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateModelResponseSchema,
})

export const getV2ApisApiIdRoutesHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRoutesResponseSchema,
})

export const postV2ApisApiIdRoutesHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateRouteResultSchema,
})

export const getV2ApisApiIdRoutesRouteIdRouteresponsesHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRouteResponsesResponseSchema,
})

export const postV2ApisApiIdRoutesRouteIdRouteresponsesHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateRouteResponseResponseSchema,
})

export const getV2ApisApiIdStagesHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetStagesResponseSchema,
})

export const postV2ApisApiIdStagesHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateStageResponseSchema,
})

export const getV2VpclinksHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVpcLinksResponseSchema,
})

export const postV2VpclinksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: CreateVpcLinkResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameAccesslogsettingsHandler = defineHandler({
  param: z.object({ apiId: z.string(), stageName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV2ApisApiIdHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApiResponseSchema,
})

export const putV2ApisApiIdHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  query: z.object({
    basepath: z.string().exactOptional(),
    failOnWarnings: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    body: z.string().meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
  }),
  response: ReimportApiResponseSchema,
})

export const deleteV2ApisApiIdHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateApiResponseSchema,
})

export const getV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: z.object({ apiMappingId: z.string(), domainName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetApiMappingResponseSchema,
})

export const deleteV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: z.object({ apiMappingId: z.string(), domainName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2DomainnamesDomainNameApimappingsApiMappingIdHandler = defineHandler({
  param: z.object({ apiMappingId: z.string(), domainName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateApiMappingResponseSchema,
})

export const getV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), authorizerId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetAuthorizerResponseSchema,
})

export const deleteV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), authorizerId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), authorizerId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateAuthorizerResponseSchema,
})

export const deleteV2ApisApiIdCorsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), deploymentId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDeploymentResponseSchema,
})

export const deleteV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), deploymentId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), deploymentId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .meta({ description: 'A string with a length between [0-1024].' })
      .exactOptional(),
  }),
  response: UpdateDeploymentResponseSchema,
})

export const getV2DomainnamesDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDomainNameResponseSchema,
})

export const deleteV2DomainnamesDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2DomainnamesDomainNameHandler = defineHandler({
  param: z.object({ domainName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateDomainNameResponseSchema,
})

export const getV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), integrationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetIntegrationResultSchema,
})

export const deleteV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), integrationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdIntegrationsIntegrationIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), integrationId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateIntegrationResultSchema,
})

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: z.object({
      apiId: z.string(),
      integrationId: z.string(),
      integrationResponseId: z.string(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetIntegrationResponseResponseSchema,
  })

export const deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: z.object({
      apiId: z.string(),
      integrationId: z.string(),
      integrationResponseId: z.string(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseIdHandler =
  defineHandler({
    param: z.object({
      apiId: z.string(),
      integrationId: z.string(),
      integrationResponseId: z.string(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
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
    response: UpdateIntegrationResponseResponseSchema,
  })

export const getV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), modelId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetModelResponseSchema,
})

export const deleteV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), modelId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdModelsModelIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), modelId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateModelResponseSchema,
})

export const getV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRouteResultSchema,
})

export const deleteV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdRoutesRouteIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateRouteResultSchema,
})

export const deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKeyHandler =
  defineHandler({
    param: z.object({ apiId: z.string(), requestParameterKey: z.string(), routeId: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRouteResponseResponseSchema,
})

export const deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateRouteResponseResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKeyHandler = defineHandler({
  param: z.object({ apiId: z.string(), routeKey: z.string(), stageName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: z.object({ apiId: z.string(), stageName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetStageResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: z.object({ apiId: z.string(), stageName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchV2ApisApiIdStagesStageNameHandler = defineHandler({
  param: z.object({ apiId: z.string(), stageName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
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
  response: UpdateStageResponseSchema,
})

export const getV2VpclinksVpcLinkIdHandler = defineHandler({
  param: z.object({ vpcLinkId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetVpcLinkResponseSchema,
})

export const deleteV2VpclinksVpcLinkIdHandler = defineHandler({
  param: z.object({ vpcLinkId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteVpcLinkResponseSchema,
})

export const patchV2VpclinksVpcLinkIdHandler = defineHandler({
  param: z.object({ vpcLinkId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'A string with a length between [1-128].' })
      .exactOptional(),
  }),
  response: UpdateVpcLinkResponseSchema,
})

export const getV2ApisApiIdExportsSpecificationOutputTypeHandler = defineHandler({
  param: z.object({ apiId: z.string(), specification: z.string() }),
  query: z.object({
    exportVersion: z.string().exactOptional(),
    includeExtensions: z.stringbool().exactOptional(),
    outputType: z.string(),
    stageName: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ExportApiResponseSchema,
})

export const deleteV2ApisApiIdStagesStageNameCacheAuthorizersHandler = defineHandler({
  param: z.object({ apiId: z.string(), stageName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV2ApisApiIdModelsModelIdTemplateHandler = defineHandler({
  param: z.object({ apiId: z.string(), modelId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetModelTemplateResponseSchema,
})

export const getV2TagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetTagsResponseSchema,
})

export const postV2TagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringWithLengthBetween1And1600Schema)
      .meta({ description: 'Represents a collection of tags associated with the resource.' })
      .exactOptional(),
  }),
  response: TagResourceResponseSchema,
})

export const deleteV2TagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
