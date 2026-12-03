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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: 'ListOfString' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const MapOfStringToStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'MapOfStringToString',
})

export type MapOfStringToString = Static<typeof MapOfStringToStringSchema>

export const ApiKeySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identifier of the API Key.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the API Key.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the API Key.' })]),
    ),
    customerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the API Key.' })]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the API Key can be used by callers.' }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the API Key was created.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the API Key was last updated.' }),
      ]),
    ),
    stageKeys: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'A list of Stage resources that are associated with the ApiKey resource.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApiKey',
    description:
      'A resource that can be distributed to callers for executing Method resources that require an API key. API keys can be mapped to any Stage on any RestApi, which indicates that the callers with the API key can make requests to that stage.',
  },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const StageKeySchema = Type.Object(
  {
    restApiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The string identifier of the associated RestApi.' }),
      ]),
    ),
    stageName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The stage name associated with the stage key.' }),
      ]),
    ),
  },
  {
    ref: 'StageKey',
    description:
      'A reference to a unique stage identified in the format <code>{restApiId}/{stage}</code>.',
  },
)

export type StageKey = Static<typeof StageKeySchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const AuthorizerTypeSchema = Type.Union(
  [Type.Literal('TOKEN'), Type.Literal('REQUEST'), Type.Literal('COGNITO_USER_POOLS')],
  {
    ref: 'AuthorizerType',
    description:
      'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
  },
)

export type AuthorizerType = Static<typeof AuthorizerTypeSchema>

export const ProviderARNSchema = Type.String({ ref: 'ProviderARN' })

export type ProviderARN = Static<typeof ProviderARNSchema>

export const ListOfARNsSchema = Type.Array(ProviderARNSchema, { ref: 'ListOfARNs' })

export type ListOfARNs = Static<typeof ListOfARNsSchema>

export const NullableIntegerSchema = Type.Integer({ ref: 'NullableInteger' })

export type NullableInteger = Static<typeof NullableIntegerSchema>

export const AuthorizerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the authorizer resource.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the authorizer.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        AuthorizerTypeSchema,
        Type.Any({
          description:
            'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
        }),
      ]),
    ),
    providerARNs: Type.Optional(
      Type.Intersect([
        ListOfARNsSchema,
        Type.Any({
          description:
            'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
        }),
      ]),
    ),
    authType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
        }),
      ]),
    ),
    authorizerUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
        }),
      ]),
    ),
    authorizerCredentials: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
        }),
      ]),
    ),
    identitySource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth</code>, <code>method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional. ',
        }),
      ]),
    ),
    identityValidationExpression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
        }),
      ]),
    ),
    authorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
        }),
      ]),
    ),
  },
  {
    ref: 'Authorizer',
    description:
      'Represents an authorization layer for methods. If enabled on a method, API Gateway will activate the authorizer when a client calls the method.',
  },
)

export type Authorizer = Static<typeof AuthorizerSchema>

export const BasePathMappingSchema = Type.Object(
  {
    basePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The base path name that callers of the API must provide as part of the URL after the domain name.',
        }),
      ]),
    ),
    restApiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The string identifier of the associated RestApi.' }),
      ]),
    ),
    stage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the associated stage.' }),
      ]),
    ),
  },
  {
    ref: 'BasePathMapping',
    description:
      'Represents the base path that callers of the API must provide as part of the URL after the domain name.',
  },
)

export type BasePathMapping = Static<typeof BasePathMappingSchema>

export const MethodSnapshotSchema = Type.Object(
  {
    authorizationType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
        }),
      ]),
    ),
    apiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the method requires a valid ApiKey.' }),
      ]),
    ),
  },
  {
    ref: 'MethodSnapshot',
    description: 'Represents a summary of a Method resource, given a particular date and time.',
  },
)

export type MethodSnapshot = Static<typeof MethodSnapshotSchema>

export const MapOfMethodSnapshotSchema = Type.Record(Type.String(), MethodSnapshotSchema, {
  ref: 'MapOfMethodSnapshot',
})

export type MapOfMethodSnapshot = Static<typeof MapOfMethodSnapshotSchema>

export const PathToMapOfMethodSnapshotSchema = Type.Record(
  Type.String(),
  MapOfMethodSnapshotSchema,
  { ref: 'PathToMapOfMethodSnapshot' },
)

export type PathToMapOfMethodSnapshot = Static<typeof PathToMapOfMethodSnapshotSchema>

export const DeploymentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the deployment resource.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description for the deployment resource.' }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the deployment resource was created.' }),
      ]),
    ),
    apiSummary: Type.Optional(
      Type.Intersect([
        PathToMapOfMethodSnapshotSchema,
        Type.Any({
          description:
            'A summary of the RestApi at the date and time that the deployment resource was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'Deployment',
    description:
      'An immutable representation of a RestApi resource that can be called by users using Stages. A deployment must be associated with a Stage for it to be callable over the Internet.',
  },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const DocumentationPartTypeSchema = Type.Union(
  [
    Type.Literal('API'),
    Type.Literal('AUTHORIZER'),
    Type.Literal('MODEL'),
    Type.Literal('RESOURCE'),
    Type.Literal('METHOD'),
    Type.Literal('PATH_PARAMETER'),
    Type.Literal('QUERY_PARAMETER'),
    Type.Literal('REQUEST_HEADER'),
    Type.Literal('REQUEST_BODY'),
    Type.Literal('RESPONSE'),
    Type.Literal('RESPONSE_HEADER'),
    Type.Literal('RESPONSE_BODY'),
  ],
  { ref: 'DocumentationPartType' },
)

export type DocumentationPartType = Static<typeof DocumentationPartTypeSchema>

export const DocumentationPartLocationStatusCodeSchema = Type.String({
  ref: 'DocumentationPartLocationStatusCode',
  pattern: '^([1-5]\\d\\d|\\*|\\s*)$',
})

export type DocumentationPartLocationStatusCode = Static<
  typeof DocumentationPartLocationStatusCodeSchema
>

export const DocumentationPartLocationSchema = Type.Object(
  {
    type: Type.Intersect([
      DocumentationPartTypeSchema,
      Type.Any({
        description:
          'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
      }),
    ]),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
        }),
      ]),
    ),
    method: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
        }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        DocumentationPartLocationStatusCodeSchema,
        Type.Any({
          description:
            "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentationPartLocation',
    description: 'Specifies the target API entity to which the documentation applies.',
  },
)

export type DocumentationPartLocation = Static<typeof DocumentationPartLocationSchema>

export const DocumentationPartSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The DocumentationPart identifier, generated by API Gateway when the <code>DocumentationPart</code> is created.',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        DocumentationPartLocationSchema,
        Type.Any({
          description:
            'The location of the API entity to which the documentation applies. Valid fields depend on the targeted API entity type. All the valid location fields are not required. If not explicitly specified, a valid location field is treated as a wildcard and associated documentation content may be inherited by matching entities, unless overridden.',
        }),
      ]),
    ),
    properties: Type.Optional(
      Type.Any({
        description:
          'A content map of API-specific key-value pairs describing the targeted API entity. The map must be encoded as a JSON string, e.g., <code>"{ \\"description\\": \\"The API does ...\\" }"</code>. Only OpenAPI-compliant documentation-related fields from the properties map are exported and, hence, published as part of the API entity definitions, while the original documentation parts are exported in a OpenAPI extension of <code>x-amazon-apigateway-documentation</code>.',
      }),
    ),
  },
  { ref: 'DocumentationPart', description: 'A documentation part for a targeted API entity.' },
)

export type DocumentationPart = Static<typeof DocumentationPartSchema>

export const DocumentationVersionSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version identifier of the API documentation snapshot.' }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the API documentation snapshot is created.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the API documentation snapshot.' }),
      ]),
    ),
  },
  { ref: 'DocumentationVersion', description: 'A snapshot of the documentation of an API.' },
)

export type DocumentationVersion = Static<typeof DocumentationVersionSchema>

export const EndpointTypeSchema = Type.Union(
  [Type.Literal('REGIONAL'), Type.Literal('EDGE'), Type.Literal('PRIVATE')],
  {
    ref: 'EndpointType',
    description:
      'The endpoint type. The valid values are <code>EDGE</code> for edge-optimized API setup, most suitable for mobile applications; <code>REGIONAL</code> for regional API endpoint setup, most suitable for calling from AWS Region; and <code>PRIVATE</code> for private APIs.',
  },
)

export type EndpointType = Static<typeof EndpointTypeSchema>

export const ListOfEndpointTypeSchema = Type.Array(EndpointTypeSchema, {
  ref: 'ListOfEndpointType',
})

export type ListOfEndpointType = Static<typeof ListOfEndpointTypeSchema>

export const EndpointConfigurationSchema = Type.Object(
  {
    types: Type.Optional(
      Type.Intersect([
        ListOfEndpointTypeSchema,
        Type.Any({
          description:
            'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
        }),
      ]),
    ),
    vpcEndpointIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointConfiguration',
    description:
      'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
  },
)

export type EndpointConfiguration = Static<typeof EndpointConfigurationSchema>

export const DomainNameStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('UPDATING'),
    Type.Literal('PENDING'),
    Type.Literal('PENDING_CERTIFICATE_REIMPORT'),
    Type.Literal('PENDING_OWNERSHIP_VERIFICATION'),
  ],
  { ref: 'DomainNameStatus' },
)

export type DomainNameStatus = Static<typeof DomainNameStatusSchema>

export const SecurityPolicySchema = Type.Union([Type.Literal('TLS_1_0'), Type.Literal('TLS_1_2')], {
  ref: 'SecurityPolicy',
})

export type SecurityPolicy = Static<typeof SecurityPolicySchema>

export const MutualTlsAuthenticationSchema = Type.Object(
  {
    truststoreUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
        }),
      ]),
    ),
    truststoreVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
        }),
      ]),
    ),
    truststoreWarnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of warnings that API Gateway returns while processing your truststore. Invalid certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able to access your API. To resolve warnings, upload a new truststore to S3, and then update you domain name to use the new version.',
        }),
      ]),
    ),
  },
  {
    ref: 'MutualTlsAuthentication',
    description:
      'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  },
)

export type MutualTlsAuthentication = Static<typeof MutualTlsAuthenticationSchema>

export const DomainNameSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The custom domain name as an API host name, for example, <code>my-api.example.com</code>.',
        }),
      ]),
    ),
    certificateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the certificate that will be used by edge-optimized endpoint for this domain name.',
        }),
      ]),
    ),
    certificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        }),
      ]),
    ),
    certificateUploadDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
        }),
      ]),
    ),
    regionalDomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The domain name associated with the regional endpoint for this custom domain name. You set up this association by adding a DNS record that points the custom domain name to this regional domain name. The regional domain name is returned by API Gateway when you create a regional endpoint.',
        }),
      ]),
    ),
    regionalHostedZoneId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The region-specific Amazon Route 53 Hosted Zone ID of the regional endpoint. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
        }),
      ]),
    ),
    regionalCertificateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the certificate that will be used for validating the regional domain name.',
        }),
      ]),
    ),
    regionalCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reference to an AWS-managed certificate that will be used for validating the regional domain name. AWS Certificate Manager is the only supported source.',
        }),
      ]),
    ),
    distributionDomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The domain name of the Amazon CloudFront distribution associated with this custom domain name for an edge-optimized endpoint. You set up this association when adding a DNS record pointing the custom domain name to this distribution name. For more information about CloudFront distributions, see the Amazon CloudFront documentation.',
        }),
      ]),
    ),
    distributionHostedZoneId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The region-agnostic Amazon Route 53 Hosted Zone ID of the edge-optimized endpoint. The valid value is <code>Z2FDTNDATAQYW2</code> for all the regions. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
        }),
      ]),
    ),
    endpointConfiguration: Type.Optional(
      Type.Intersect([
        EndpointConfigurationSchema,
        Type.Any({
          description:
            'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
        }),
      ]),
    ),
    domainNameStatus: Type.Optional(
      Type.Intersect([
        DomainNameStatusSchema,
        Type.Any({
          description:
            'The status of the DomainName migration. The valid values are <code>AVAILABLE</code> and <code>UPDATING</code>. If the status is <code>UPDATING</code>, the domain cannot be modified further until the existing operation is complete. If it is <code>AVAILABLE</code>, the domain can be updated.',
        }),
      ]),
    ),
    domainNameStatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional text message containing detailed information about status of the DomainName migration.',
        }),
      ]),
    ),
    securityPolicy: Type.Optional(
      Type.Intersect([
        SecurityPolicySchema,
        Type.Any({
          description:
            'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
    mutualTlsAuthentication: Type.Optional(
      Type.Intersect([
        MutualTlsAuthenticationSchema,
        Type.Any({
          description:
            'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
        }),
      ]),
    ),
    ownershipVerificationCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
        }),
      ]),
    ),
  },
  {
    ref: 'DomainName',
    description:
      'Represents a custom domain name as a user-friendly host name of an API (RestApi).',
  },
)

export type DomainName = Static<typeof DomainNameSchema>

export const ModelSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for the model resource.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the model. Must be an alphanumeric string.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the model.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model. Do not include "\\*/" characters in the description of any properties because such "\\*/" characters may be interpreted as the closing marker for comments in some languages, such as Java or JavaScript, causing the installation of your API\'s SDK generated by API Gateway to fail.',
        }),
      ]),
    ),
    contentType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The content-type for the model.' })]),
    ),
  },
  {
    ref: 'Model',
    description: "Represents the data structure of a method's request or response payload.",
  },
)

export type Model = Static<typeof ModelSchema>

export const RequestValidatorSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of this RequestValidator.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of this RequestValidator' }),
      ]),
    ),
    validateRequestBody: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean flag to indicate whether to validate a request body according to the configured Model schema.',
        }),
      ]),
    ),
    validateRequestParameters: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean flag to indicate whether to validate request parameters (<code>true</code>) or not (<code>false</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'RequestValidator',
    description: 'A set of validation rules for incoming Method requests.',
  },
)

export type RequestValidator = Static<typeof RequestValidatorSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const MapOfStringToBooleanSchema = Type.Record(Type.String(), NullableBooleanSchema, {
  ref: 'MapOfStringToBoolean',
})

export type MapOfStringToBoolean = Static<typeof MapOfStringToBooleanSchema>

export const StatusCodeSchema = Type.String({
  ref: 'StatusCode',
  pattern: '[1-5]\\d\\d',
  description: 'The status code.',
})

export type StatusCode = Static<typeof StatusCodeSchema>

export const MethodResponseSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: "The method response's status code." }),
      ]),
    ),
    responseParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToBooleanSchema,
        Type.Any({
          description:
            "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header and the value specifies whether the associated method response header is required or not. The expression of the key must match the pattern <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. API Gateway passes certain integration response data to the method response headers specified here according to the mapping you prescribe in the API's IntegrationResponse. The integration response data that can be mapped include an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
        }),
      ]),
    ),
    responseModels: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            "Specifies the Model resources used for the response's content-type. Response models are represented as a key/value map, with a content-type as the key and a Model name as the value.",
        }),
      ]),
    ),
  },
  {
    ref: 'MethodResponse',
    description:
      'Represents a method response of a given HTTP status code returned to the client. The method response is passed from the back end through the associated integration response that can be transformed using a mapping template. ',
  },
)

export type MethodResponse = Static<typeof MethodResponseSchema>

export const MapOfMethodResponseSchema = Type.Record(Type.String(), MethodResponseSchema, {
  ref: 'MapOfMethodResponse',
})

export type MapOfMethodResponse = Static<typeof MapOfMethodResponseSchema>

export const IntegrationTypeSchema = Type.Union(
  [
    Type.Literal('HTTP'),
    Type.Literal('AWS'),
    Type.Literal('MOCK'),
    Type.Literal('HTTP_PROXY'),
    Type.Literal('AWS_PROXY'),
  ],
  {
    ref: 'IntegrationType',
    description:
      'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
  },
)

export type IntegrationType = Static<typeof IntegrationTypeSchema>

export const ConnectionTypeSchema = Type.Union(
  [Type.Literal('INTERNET'), Type.Literal('VPC_LINK')],
  { ref: 'ConnectionType' },
)

export type ConnectionType = Static<typeof ConnectionTypeSchema>

export const ContentHandlingStrategySchema = Type.Union(
  [Type.Literal('CONVERT_TO_BINARY'), Type.Literal('CONVERT_TO_TEXT')],
  { ref: 'ContentHandlingStrategy' },
)

export type ContentHandlingStrategy = Static<typeof ContentHandlingStrategySchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const IntegrationResponseSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({
          description:
            'Specifies the status code that is used to map the integration response to an existing MethodResponse.',
        }),
      ]),
    ),
    selectionPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the regular expression (regex) pattern used to choose an integration response based on the response from the back end. For example, if the success response returns nothing and the error response returns some string, you could use the <code>.+</code> regex to match error response. However, make sure that the error response does not contain any newline (<code>\\n</code>) character in such cases. If the back end is an AWS Lambda function, the AWS Lambda function error header is matched. For all other HTTP and AWS back ends, the HTTP status code is matched.',
        }),
      ]),
    ),
    responseParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> is a valid and unique response header name and <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.',
        }),
      ]),
    ),
    responseTemplates: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Specifies the templates used to transform the integration response body. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
        }),
      ]),
    ),
    contentHandling: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'IntegrationResponse',
    description:
      'Represents an integration response. The status code must map to an existing MethodResponse, and parameters and templates can be used to transform the back-end response.',
  },
)

export type IntegrationResponse = Static<typeof IntegrationResponseSchema>

export const MapOfIntegrationResponseSchema = Type.Record(
  Type.String(),
  IntegrationResponseSchema,
  { ref: 'MapOfIntegrationResponse' },
)

export type MapOfIntegrationResponse = Static<typeof MapOfIntegrationResponseSchema>

export const TlsConfigSchema = Type.Object(
  {
    insecureSkipVerification: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
        }),
      ]),
    ),
  },
  { ref: 'TlsConfig', description: 'Specifies the TLS configuration for an integration.' },
)

export type TlsConfig = Static<typeof TlsConfigSchema>

export const IntegrationSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        IntegrationTypeSchema,
        Type.Any({
          description:
            '<p>Specifies an API method integration type. The valid value is one of the following:</p> <p>For the HTTP and HTTP proxy integrations, each integration can specify a protocol (<code>http/https</code>), port and path. Standard 80 and 443 ports are supported as well as custom ports above 1024. An HTTP or HTTP proxy integration with a <code>connectionType</code> of <code>VPC_LINK</code> is referred to as a private integration and uses a VpcLink to connect API Gateway to a network load balancer of a VPC.</p>',
        }),
      ]),
    ),
    httpMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Specifies the integration's HTTP method type." }),
      ]),
    ),
    uri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies Uniform Resource Identifier (URI) of the integration endpoint.</p> <p>For <code>HTTP</code> or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api}</code>. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an AWS service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of GetObject, the uri can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code> </p>',
        }),
      ]),
    ),
    connectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
        }),
      ]),
    ),
    connectionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the VpcLink used for the integration when <code>connectionType=VPC_LINK</code> and undefined, otherwise.',
        }),
      ]),
    ),
    credentials: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string <code>arn:aws:iam::\\*:user/\\*</code>. To use resource-based permissions on supported AWS services, specify null.",
        }),
      ]),
    ),
    requestParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
        }),
      ]),
    ),
    requestTemplates: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
        }),
      ]),
    ),
    passthroughBehavior: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies how the method request body of an unmapped content type will be passed through the integration request to the back end without transformation. A content type is unmapped if no mapping template is defined in the integration or the content type does not match any of the mapped content types, as specified in <code>requestTemplates</code>. The valid value is one of the following: <code>WHEN_NO_MATCH</code>: passes the method request body through the integration request to the back end without transformation when the method request content type does not match any content type associated with the mapping templates defined in the integration request. <code>WHEN_NO_TEMPLATES</code>: passes the method request body through the integration request to the back end without transformation when no mapping template is defined in the integration request. If a template is defined when this option is selected, the method request of an unmapped content-type will be rejected with an HTTP 415 Unsupported Media Type response. <code>NEVER</code>: rejects the method request with an HTTP 415 Unsupported Media Type response when either the method request content type does not match any content type associated with the mapping templates defined in the integration request or no mapping template is defined in the integration request.',
        }),
      ]),
    ),
    contentHandling: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
        }),
      ]),
    ),
    timeoutInMillis: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
        }),
      ]),
    ),
    cacheNamespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
        }),
      ]),
    ),
    cacheKeyParameters: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
        }),
      ]),
    ),
    integrationResponses: Type.Optional(
      Type.Intersect([
        MapOfIntegrationResponseSchema,
        Type.Any({ description: "Specifies the integration's responses." }),
      ]),
    ),
    tlsConfig: Type.Optional(
      Type.Intersect([
        TlsConfigSchema,
        Type.Any({ description: 'Specifies the TLS configuration for an integration.' }),
      ]),
    ),
  },
  {
    ref: 'Integration',
    description: 'Represents an HTTP, HTTP_PROXY, AWS, AWS_PROXY, or Mock integration.',
  },
)

export type Integration = Static<typeof IntegrationSchema>

export const MethodSchema = Type.Object(
  {
    httpMethod: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The method's HTTP verb." })]),
    ),
    authorizationType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
        }),
      ]),
    ),
    authorizerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of an Authorizer to use on this method. The <code>authorizationType</code> must be <code>CUSTOM</code>.',
        }),
      ]),
    ),
    apiKeyRequired: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'A boolean flag specifying whether a valid ApiKey is required to invoke this method.',
        }),
      ]),
    ),
    requestValidatorId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of a RequestValidator for request validation.' }),
      ]),
    ),
    operationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
        }),
      ]),
    ),
    requestParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToBooleanSchema,
        Type.Any({
          description:
            'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key is a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or templates.',
        }),
      ]),
    ),
    requestModels: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map specifying data schemas, represented by Model resources, (as the mapped value) of the request payloads of given content types (as the mapping key).',
        }),
      ]),
    ),
    methodResponses: Type.Optional(
      Type.Intersect([
        MapOfMethodResponseSchema,
        Type.Any({
          description: 'Gets a method response associated with a given HTTP status code. ',
        }),
      ]),
    ),
    methodIntegration: Type.Optional(
      Type.Intersect([
        IntegrationSchema,
        Type.Any({
          description:
            "Gets the method's integration responsible for passing the client-submitted request to the back end and performing necessary transformations to make the request compliant with the back end.",
        }),
      ]),
    ),
    authorizationScopes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
      ]),
    ),
  },
  {
    ref: 'Method',
    description:
      ' Represents a client-facing interface by which the client calls the API to access back-end resources. A Method resource is integrated with an Integration resource. Both consist of a request and one or more responses. The method request takes the client input that is passed to the back end through the integration request. A method response returns the output from the back end to the client through an integration response. A method request is embodied in a Method resource, whereas an integration request is embodied in an Integration resource. On the other hand, a method response is represented by a MethodResponse resource, whereas an integration response is represented by an IntegrationResponse resource. ',
  },
)

export type Method = Static<typeof MethodSchema>

export const MapOfMethodSchema = Type.Record(Type.String(), MethodSchema, { ref: 'MapOfMethod' })

export type MapOfMethod = Static<typeof MapOfMethodSchema>

export const ResourceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The resource's identifier." })]),
    ),
    parentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The parent resource's identifier." }),
      ]),
    ),
    pathPart: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The last path segment for this resource.' }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The full path for this resource.' })]),
    ),
    resourceMethods: Type.Optional(
      Type.Intersect([
        MapOfMethodSchema,
        Type.Any({ description: "Gets an API resource's method of a given HTTP verb." }),
      ]),
    ),
  },
  { ref: 'Resource', description: 'Represents an API resource.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ApiKeySourceTypeSchema = Type.Union(
  [Type.Literal('HEADER'), Type.Literal('AUTHORIZER')],
  { ref: 'ApiKeySourceType' },
)

export type ApiKeySourceType = Static<typeof ApiKeySourceTypeSchema>

export const RestApiSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The API's identifier. This identifier is unique across all of your APIs in API Gateway.",
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The API's name." })]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The API's description." })]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the API was created.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The warning messages reported when <code>failonwarnings</code> is turned on during API import.',
        }),
      ]),
    ),
    binaryMediaTypes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
        }),
      ]),
    ),
    minimumCompressionSize: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
        }),
      ]),
    ),
    apiKeySource: Type.Optional(
      Type.Intersect([
        ApiKeySourceTypeSchema,
        Type.Any({
          description:
            'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
        }),
      ]),
    ),
    endpointConfiguration: Type.Optional(
      Type.Intersect([
        EndpointConfigurationSchema,
        Type.Any({
          description:
            'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
        }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
    disableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'RestApi', description: 'Represents a REST API.' },
)

export type RestApi = Static<typeof RestApiSchema>

export const CacheClusterSizeSchema = Type.Union(
  [
    Type.Literal('0.5'),
    Type.Literal('1.6'),
    Type.Literal('6.1'),
    Type.Literal('13.5'),
    Type.Literal('28.4'),
    Type.Literal('58.2'),
    Type.Literal('118'),
    Type.Literal('237'),
  ],
  { ref: 'CacheClusterSize', description: 'Returns the size of the CacheCluster.' },
)

export type CacheClusterSize = Static<typeof CacheClusterSizeSchema>

export const CacheClusterStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('NOT_AVAILABLE'),
    Type.Literal('FLUSH_IN_PROGRESS'),
  ],
  { ref: 'CacheClusterStatus', description: 'Returns the status of the CacheCluster.' },
)

export type CacheClusterStatus = Static<typeof CacheClusterStatusSchema>

export const UnauthorizedCacheControlHeaderStrategySchema = Type.Union(
  [
    Type.Literal('FAIL_WITH_403'),
    Type.Literal('SUCCEED_WITH_RESPONSE_HEADER'),
    Type.Literal('SUCCEED_WITHOUT_RESPONSE_HEADER'),
  ],
  { ref: 'UnauthorizedCacheControlHeaderStrategy' },
)

export type UnauthorizedCacheControlHeaderStrategy = Static<
  typeof UnauthorizedCacheControlHeaderStrategySchema
>

export const MethodSettingSchema = Type.Object(
  {
    metricsEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether Amazon CloudWatch metrics are enabled for this method. The PATCH path for this setting is <code>/{method_setting_key}/metrics/enabled</code>, and the value is a Boolean.',
        }),
      ]),
    ),
    loggingLevel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the logging level for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/loglevel</code>, and the available levels are <code>OFF</code>, <code>ERROR</code>, and <code>INFO</code>. Choose <code>ERROR</code> to write only error-level entries to CloudWatch Logs, or choose <code>INFO</code> to include all <code>ERROR</code> events as well as extra informational events.',
        }),
      ]),
    ),
    dataTraceEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether data trace logging is enabled for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/dataTrace</code>, and the value is a Boolean.',
        }),
      ]),
    ),
    throttlingBurstLimit: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the throttling burst limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/burstLimit</code>, and the value is an integer.',
        }),
      ]),
    ),
    throttlingRateLimit: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Specifies the throttling rate limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/rateLimit</code>, and the value is a double.',
        }),
      ]),
    ),
    cachingEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether responses should be cached and returned for requests. A cache cluster must be enabled on the stage for responses to be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/enabled</code>, and the value is a Boolean.',
        }),
      ]),
    ),
    cacheTtlInSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the longer the response will be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/ttlInSeconds</code>, and the value is an integer.',
        }),
      ]),
    ),
    cacheDataEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the cached responses are encrypted. The PATCH path for this setting is <code>/{method_setting_key}/caching/dataEncrypted</code>, and the value is a Boolean.',
        }),
      ]),
    ),
    requireAuthorizationForCacheControl: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether authorization is required for a cache invalidation request. The PATCH path for this setting is <code>/{method_setting_key}/caching/requireAuthorizationForCacheControl</code>, and the value is a Boolean.',
        }),
      ]),
    ),
    unauthorizedCacheControlHeaderStrategy: Type.Optional(
      Type.Intersect([
        UnauthorizedCacheControlHeaderStrategySchema,
        Type.Any({
          description:
            'Specifies how to handle unauthorized requests for cache invalidation. The PATCH path for this setting is <code>/{method_setting_key}/caching/unauthorizedCacheControlHeaderStrategy</code>, and the available values are <code>FAIL_WITH_403</code>, <code>SUCCEED_WITH_RESPONSE_HEADER</code>, <code>SUCCEED_WITHOUT_RESPONSE_HEADER</code>.',
        }),
      ]),
    ),
  },
  { ref: 'MethodSetting', description: 'Specifies the method setting properties.' },
)

export type MethodSetting = Static<typeof MethodSettingSchema>

export const MapOfMethodSettingsSchema = Type.Record(Type.String(), MethodSettingSchema, {
  ref: 'MapOfMethodSettings',
})

export type MapOfMethodSettings = Static<typeof MapOfMethodSettingsSchema>

export const AccessLogSettingsSchema = Type.Object(
  {
    format: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least <code>$context.requestId</code>.',
        }),
      ]),
    ),
    destinationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with <code>amazon-apigateway-</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessLogSettings',
    description:
      'Access log settings, including the access log format and access log destination ARN.',
  },
)

export type AccessLogSettings = Static<typeof AccessLogSettingsSchema>

export const CanarySettingsSchema = Type.Object(
  {
    percentTraffic: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The percent (0-100) of traffic diverted to a canary deployment.',
        }),
      ]),
    ),
    deploymentId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the canary deployment.' })]),
    ),
    stageVariableOverrides: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
        }),
      ]),
    ),
    useStageCache: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
        }),
      ]),
    ),
  },
  { ref: 'CanarySettings', description: 'Configuration settings of a canary deployment.' },
)

export type CanarySettings = Static<typeof CanarySettingsSchema>

export const StageSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the Deployment that the stage points to.' }),
      ]),
    ),
    clientCertificateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of a client certificate for an API stage.' }),
      ]),
    ),
    stageName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the stage is the first path segment in the Uniform Resource Identifier (URI) of a call to API Gateway. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The stage's description." })]),
    ),
    cacheClusterEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether a cache cluster is enabled for the stage.' }),
      ]),
    ),
    cacheClusterSize: Type.Optional(
      Type.Intersect([
        CacheClusterSizeSchema,
        Type.Any({
          description:
            'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
        }),
      ]),
    ),
    cacheClusterStatus: Type.Optional(
      Type.Intersect([
        CacheClusterStatusSchema,
        Type.Any({ description: 'The status of the cache cluster for the stage, if enabled.' }),
      ]),
    ),
    methodSettings: Type.Optional(
      Type.Intersect([
        MapOfMethodSettingsSchema,
        Type.Any({
          description:
            'A map that defines the method settings for a Stage resource. Keys (designated as <code>/{method_setting_key</code> below) are method paths defined as <code>{resource_path}/{http_method}</code> for an individual method override, or <code>/\\*/\\*</code> for overriding all methods in the stage. ',
        }),
      ]),
    ),
    variables: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for a Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
        }),
      ]),
    ),
    documentationVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the associated API documentation.' }),
      ]),
    ),
    accessLogSettings: Type.Optional(
      Type.Intersect([
        AccessLogSettingsSchema,
        Type.Any({ description: 'Settings for logging access in this stage.' }),
      ]),
    ),
    canarySettings: Type.Optional(
      Type.Intersect([
        CanarySettingsSchema,
        Type.Any({ description: 'Settings for the canary deployment in this stage.' }),
      ]),
    ),
    tracingEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
        }),
      ]),
    ),
    webAclArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the WebAcl associated with the Stage.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the stage was created.' }),
      ]),
    ),
    lastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the stage last updated.' }),
      ]),
    ),
  },
  {
    ref: 'Stage',
    description:
      'Represents a unique identifier for a version of a deployed RestApi that is callable by users.',
  },
)

export type Stage = Static<typeof StageSchema>

export const ThrottleSettingsSchema = Type.Object(
  {
    burstLimit: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
        }),
      ]),
    ),
    rateLimit: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The API target request rate limit.' }),
      ]),
    ),
  },
  { ref: 'ThrottleSettings', description: ' The API request rate limits.' },
)

export type ThrottleSettings = Static<typeof ThrottleSettingsSchema>

export const MapOfApiStageThrottleSettingsSchema = Type.Record(
  Type.String(),
  ThrottleSettingsSchema,
  { ref: 'MapOfApiStageThrottleSettings' },
)

export type MapOfApiStageThrottleSettings = Static<typeof MapOfApiStageThrottleSettingsSchema>

export const ApiStageSchema = Type.Object(
  {
    apiId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'API Id of the associated API stage in a usage plan.' }),
      ]),
    ),
    stage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'API stage name of the associated API stage in a usage plan.' }),
      ]),
    ),
    throttle: Type.Optional(
      Type.Intersect([
        MapOfApiStageThrottleSettingsSchema,
        Type.Any({
          description:
            'Map containing method level throttling information for API stage in a usage plan.',
        }),
      ]),
    ),
  },
  { ref: 'ApiStage', description: 'API stage name of the associated API stage in a usage plan.' },
)

export type ApiStage = Static<typeof ApiStageSchema>

export const ListOfApiStageSchema = Type.Array(ApiStageSchema, { ref: 'ListOfApiStage' })

export type ListOfApiStage = Static<typeof ListOfApiStageSchema>

export const QuotaPeriodTypeSchema = Type.Union(
  [Type.Literal('DAY'), Type.Literal('WEEK'), Type.Literal('MONTH')],
  { ref: 'QuotaPeriodType' },
)

export type QuotaPeriodType = Static<typeof QuotaPeriodTypeSchema>

export const QuotaSettingsSchema = Type.Object(
  {
    limit: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The target maximum number of requests that can be made in a given time period.',
        }),
      ]),
    ),
    offset: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of requests subtracted from the given limit in the initial time period.',
        }),
      ]),
    ),
    period: Type.Optional(
      Type.Intersect([
        QuotaPeriodTypeSchema,
        Type.Any({
          description:
            'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
        }),
      ]),
    ),
  },
  { ref: 'QuotaSettings', description: 'Quotas configured for a usage plan.' },
)

export type QuotaSettings = Static<typeof QuotaSettingsSchema>

export const UsagePlanSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of a UsagePlan resource.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a usage plan.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of a usage plan.' })]),
    ),
    apiStages: Type.Optional(
      Type.Intersect([
        ListOfApiStageSchema,
        Type.Any({ description: 'The associated API stages of a usage plan.' }),
      ]),
    ),
    throttle: Type.Optional(
      Type.Intersect([
        ThrottleSettingsSchema,
        Type.Any({
          description:
            'A map containing method level throttling information for API stage in a usage plan.',
        }),
      ]),
    ),
    quota: Type.Optional(
      Type.Intersect([
        QuotaSettingsSchema,
        Type.Any({
          description:
            'The target maximum number of permitted requests per a given unit time interval.',
        }),
      ]),
    ),
    productCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The AWS Markeplace product identifier to associate with the usage plan as a SaaS product on AWS Marketplace.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'UsagePlan',
    description:
      'Represents a usage plan used to specify who can assess associated API stages. Optionally, target request rate and quota limits can be set. In some cases clients can exceed the targets that you set. Don’t rely on usage plans to control costs. Consider using <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html">Amazon Web Services Budgets</a> to monitor costs and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF</a> to manage API requests.',
  },
)

export type UsagePlan = Static<typeof UsagePlanSchema>

export const UsagePlanKeySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Id of a usage plan key.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of a usage plan key. Currently, the valid key type is <code>API_KEY</code>.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of a usage plan key.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of a usage plan key.' })]),
    ),
  },
  { ref: 'UsagePlanKey', description: 'Represents a usage plan key to identify a plan customer.' },
)

export type UsagePlanKey = Static<typeof UsagePlanKeySchema>

export const VpcLinkStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('PENDING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'VpcLinkStatus' },
)

export type VpcLinkStatus = Static<typeof VpcLinkStatusSchema>

export const VpcLinkSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the VpcLink. It is used in an Integration to reference this VpcLink.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name used to label and identify the VPC link.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the VPC link.' })]),
    ),
    targetArns: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        VpcLinkStatusSchema,
        Type.Any({
          description:
            'The status of the VPC link. The valid values are <code>AVAILABLE</code>, <code>PENDING</code>, <code>DELETING</code>, or <code>FAILED</code>. Deploying an API will wait if the status is <code>PENDING</code> and will fail if the status is <code>DELETING</code>. ',
        }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description about the VPC link status.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcLink',
    description:
      'An API Gateway VPC link for a RestApi to access resources in an Amazon Virtual Private Cloud (VPC).',
  },
)

export type VpcLink = Static<typeof VpcLinkSchema>

export const ClientCertificateSchema = Type.Object(
  {
    clientCertificateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the client certificate.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the client certificate.' }),
      ]),
    ),
    pemEncodedCertificate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The PEM-encoded public key of the client certificate, which can be used to configure certificate authentication in the integration endpoint .',
        }),
      ]),
    ),
    createdDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the client certificate was created.' }),
      ]),
    ),
    expirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp when the client certificate will expire.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClientCertificate',
    description:
      'Represents a client certificate used to configure client-side SSL authentication while sending requests to the integration endpoint.',
  },
)

export type ClientCertificate = Static<typeof ClientCertificateSchema>

export const AccountSchema = Type.Object(
  {
    cloudwatchRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of an Amazon CloudWatch role for the current Account. ' }),
      ]),
    ),
    throttleSettings: Type.Optional(
      Type.Intersect([
        ThrottleSettingsSchema,
        Type.Any({
          description: 'Specifies the API request limits configured for the current Account.',
        }),
      ]),
    ),
    features: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of features supported for the account. When usage plans are enabled, the features list will include an entry of <code>"UsagePlans"</code>.',
        }),
      ]),
    ),
    apiKeyVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the API keys used for the account.' }),
      ]),
    ),
  },
  { ref: 'Account', description: 'Represents an AWS account that is associated with API Gateway.' },
)

export type Account = Static<typeof AccountSchema>

export const ListOfApiKeySchema = Type.Array(ApiKeySchema, { ref: 'ListOfApiKey' })

export type ListOfApiKey = Static<typeof ListOfApiKeySchema>

export const ApiKeysSchema = Type.Object(
  {
    warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of warning messages logged during the import of API keys when the <code>failOnWarnings</code> option is set to true.',
        }),
      ]),
    ),
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfApiKeySchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'ApiKeys',
    description: 'Represents a collection of API keys as represented by an ApiKeys resource.',
  },
)

export type ApiKeys = Static<typeof ApiKeysSchema>

export const ListOfAuthorizerSchema = Type.Array(AuthorizerSchema, { ref: 'ListOfAuthorizer' })

export type ListOfAuthorizer = Static<typeof ListOfAuthorizerSchema>

export const AuthorizersSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfAuthorizerSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'Authorizers', description: 'Represents a collection of Authorizer resources.' },
)

export type Authorizers = Static<typeof AuthorizersSchema>

export const ListOfBasePathMappingSchema = Type.Array(BasePathMappingSchema, {
  ref: 'ListOfBasePathMapping',
})

export type ListOfBasePathMapping = Static<typeof ListOfBasePathMappingSchema>

export const BasePathMappingsSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfBasePathMappingSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'BasePathMappings', description: 'Represents a collection of BasePathMapping resources.' },
)

export type BasePathMappings = Static<typeof BasePathMappingsSchema>

export const ListOfClientCertificateSchema = Type.Array(ClientCertificateSchema, {
  ref: 'ListOfClientCertificate',
})

export type ListOfClientCertificate = Static<typeof ListOfClientCertificateSchema>

export const ClientCertificatesSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfClientCertificateSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'ClientCertificates',
    description: 'Represents a collection of ClientCertificate resources.',
  },
)

export type ClientCertificates = Static<typeof ClientCertificatesSchema>

export const ListOfDeploymentSchema = Type.Array(DeploymentSchema, { ref: 'ListOfDeployment' })

export type ListOfDeployment = Static<typeof ListOfDeploymentSchema>

export const DeploymentsSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfDeploymentSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'Deployments',
    description:
      'Represents a collection resource that contains zero or more references to your existing deployments, and links that guide you on how to interact with your collection. The collection offers a paginated view of the contained deployments.',
  },
)

export type Deployments = Static<typeof DeploymentsSchema>

export const ListOfDocumentationPartSchema = Type.Array(DocumentationPartSchema, {
  ref: 'ListOfDocumentationPart',
})

export type ListOfDocumentationPart = Static<typeof ListOfDocumentationPartSchema>

export const DocumentationPartsSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfDocumentationPartSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'DocumentationParts', description: 'The collection of documentation parts of an API.' },
)

export type DocumentationParts = Static<typeof DocumentationPartsSchema>

export const ListOfDocumentationVersionSchema = Type.Array(DocumentationVersionSchema, {
  ref: 'ListOfDocumentationVersion',
})

export type ListOfDocumentationVersion = Static<typeof ListOfDocumentationVersionSchema>

export const DocumentationVersionsSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfDocumentationVersionSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'DocumentationVersions',
    description: 'The collection of documentation snapshots of an API. ',
  },
)

export type DocumentationVersions = Static<typeof DocumentationVersionsSchema>

export const ListOfDomainNameSchema = Type.Array(DomainNameSchema, { ref: 'ListOfDomainName' })

export type ListOfDomainName = Static<typeof ListOfDomainNameSchema>

export const DomainNamesSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfDomainNameSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'DomainNames', description: 'Represents a collection of DomainName resources.' },
)

export type DomainNames = Static<typeof DomainNamesSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const ExportResponseSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description: 'The binary blob response to GetExport, which contains the export.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExportResponse',
    description: 'The binary blob response to GetExport, which contains the generated SDK.',
  },
)

export type ExportResponse = Static<typeof ExportResponseSchema>

export const GatewayResponseTypeSchema = Type.Union(
  [
    Type.Literal('DEFAULT_4XX'),
    Type.Literal('DEFAULT_5XX'),
    Type.Literal('RESOURCE_NOT_FOUND'),
    Type.Literal('UNAUTHORIZED'),
    Type.Literal('INVALID_API_KEY'),
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('AUTHORIZER_FAILURE'),
    Type.Literal('AUTHORIZER_CONFIGURATION_ERROR'),
    Type.Literal('INVALID_SIGNATURE'),
    Type.Literal('EXPIRED_TOKEN'),
    Type.Literal('MISSING_AUTHENTICATION_TOKEN'),
    Type.Literal('INTEGRATION_FAILURE'),
    Type.Literal('INTEGRATION_TIMEOUT'),
    Type.Literal('API_CONFIGURATION_ERROR'),
    Type.Literal('UNSUPPORTED_MEDIA_TYPE'),
    Type.Literal('BAD_REQUEST_PARAMETERS'),
    Type.Literal('BAD_REQUEST_BODY'),
    Type.Literal('REQUEST_TOO_LARGE'),
    Type.Literal('THROTTLED'),
    Type.Literal('QUOTA_EXCEEDED'),
    Type.Literal('WAF_FILTERED'),
  ],
  { ref: 'GatewayResponseType' },
)

export type GatewayResponseType = Static<typeof GatewayResponseTypeSchema>

export const GatewayResponseSchema = Type.Object(
  {
    responseType: Type.Optional(
      Type.Intersect([
        GatewayResponseTypeSchema,
        Type.Any({ description: 'The response type of the associated GatewayResponse.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status code for this GatewayResponse.' }),
      ]),
    ),
    responseParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
        }),
      ]),
    ),
    responseTemplates: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
        }),
      ]),
    ),
    defaultResponse: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean flag to indicate whether this GatewayResponse is the default gateway response (<code>true</code>) or not (<code>false</code>). A default gateway response is one generated by API Gateway without any customization by an API developer. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GatewayResponse',
    description:
      'A gateway response of a given response type and status code, with optional response parameters and mapping templates.',
  },
)

export type GatewayResponse = Static<typeof GatewayResponseSchema>

export const ListOfGatewayResponseSchema = Type.Array(GatewayResponseSchema, {
  ref: 'ListOfGatewayResponse',
})

export type ListOfGatewayResponse = Static<typeof ListOfGatewayResponseSchema>

export const GatewayResponsesSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfGatewayResponseSchema,
        Type.Any({
          description: 'Returns the entire collection, because of no pagination support.',
        }),
      ]),
    ),
  },
  {
    ref: 'GatewayResponses',
    description:
      'The collection of the GatewayResponse instances of a RestApi as a <code>responseType</code>-to-GatewayResponse object map of key-value pairs. As such, pagination is not supported for querying this collection.',
  },
)

export type GatewayResponses = Static<typeof GatewayResponsesSchema>

export const TemplateSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Apache Velocity Template Language (VTL) template content used for the template resource.',
        }),
      ]),
    ),
  },
  { ref: 'Template', description: 'Represents a mapping template used to transform a payload.' },
)

export type Template = Static<typeof TemplateSchema>

export const ListOfModelSchema = Type.Array(ModelSchema, { ref: 'ListOfModel' })

export type ListOfModel = Static<typeof ListOfModelSchema>

export const ModelsSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfModelSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'Models', description: 'Represents a collection of Model resources.' },
)

export type Models = Static<typeof ModelsSchema>

export const ListOfRequestValidatorSchema = Type.Array(RequestValidatorSchema, {
  ref: 'ListOfRequestValidator',
})

export type ListOfRequestValidator = Static<typeof ListOfRequestValidatorSchema>

export const RequestValidatorsSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfRequestValidatorSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'RequestValidators',
    description: 'A collection of RequestValidator resources of a given RestApi.',
  },
)

export type RequestValidators = Static<typeof RequestValidatorsSchema>

export const ListOfResourceSchema = Type.Array(ResourceSchema, { ref: 'ListOfResource' })

export type ListOfResource = Static<typeof ListOfResourceSchema>

export const ResourcesSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfResourceSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'Resources', description: 'Represents a collection of Resource resources.' },
)

export type Resources = Static<typeof ResourcesSchema>

export const ListOfRestApiSchema = Type.Array(RestApiSchema, { ref: 'ListOfRestApi' })

export type ListOfRestApi = Static<typeof ListOfRestApiSchema>

export const RestApisSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfRestApiSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'RestApis',
    description:
      'Contains references to your APIs and links that guide you in how to interact with your collection. A collection offers a paginated view of your APIs.',
  },
)

export type RestApis = Static<typeof RestApisSchema>

export const SdkResponseSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description: 'The binary blob response to GetSdk, which contains the generated SDK.',
        }),
      ]),
    ),
  },
  {
    ref: 'SdkResponse',
    description: 'The binary blob response to GetSdk, which contains the generated SDK.',
  },
)

export type SdkResponse = Static<typeof SdkResponseSchema>

export const SdkConfigurationPropertySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a an SdkType configuration property.' }),
      ]),
    ),
    friendlyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user-friendly name of an SdkType configuration property.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of an SdkType configuration property.' }),
      ]),
    ),
    required: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean flag of an SdkType configuration property to indicate if the associated SDK configuration property is required (<code>true</code>) or not (<code>false</code>).',
        }),
      ]),
    ),
    defaultValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The default value of an SdkType configuration property.' }),
      ]),
    ),
  },
  { ref: 'SdkConfigurationProperty', description: 'A configuration property of an SDK type.' },
)

export type SdkConfigurationProperty = Static<typeof SdkConfigurationPropertySchema>

export const ListOfSdkConfigurationPropertySchema = Type.Array(SdkConfigurationPropertySchema, {
  ref: 'ListOfSdkConfigurationProperty',
})

export type ListOfSdkConfigurationProperty = Static<typeof ListOfSdkConfigurationPropertySchema>

export const SdkTypeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of an SdkType instance.' }),
      ]),
    ),
    friendlyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user-friendly name of an SdkType instance.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of an SdkType.' })]),
    ),
    configurationProperties: Type.Optional(
      Type.Intersect([
        ListOfSdkConfigurationPropertySchema,
        Type.Any({ description: 'A list of configuration properties of an SdkType.' }),
      ]),
    ),
  },
  { ref: 'SdkType', description: 'A type of SDK that API Gateway can generate.' },
)

export type SdkType = Static<typeof SdkTypeSchema>

export const ListOfSdkTypeSchema = Type.Array(SdkTypeSchema, { ref: 'ListOfSdkType' })

export type ListOfSdkType = Static<typeof ListOfSdkTypeSchema>

export const SdkTypesSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfSdkTypeSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'SdkTypes', description: 'The collection of SdkType instances.' },
)

export type SdkTypes = Static<typeof SdkTypesSchema>

export const ListOfStageSchema = Type.Array(StageSchema, { ref: 'ListOfStage' })

export type ListOfStage = Static<typeof ListOfStageSchema>

export const StagesSchema = Type.Object(
  {
    item: Type.Optional(
      Type.Intersect([
        ListOfStageSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'Stages',
    description: 'A list of Stage resources that are associated with the ApiKey resource.',
  },
)

export type Stages = Static<typeof StagesSchema>

export const TagsSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The collection of tags. Each tag element is associated with a given resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'Tags',
    description: 'The collection of tags. Each tag element is associated with a given resource.',
  },
)

export type Tags = Static<typeof TagsSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ListOfLongSchema = Type.Array(LongSchema, { ref: 'ListOfLong' })

export type ListOfLong = Static<typeof ListOfLongSchema>

export const ListOfUsageSchema = Type.Array(ListOfLongSchema, { ref: 'ListOfUsage' })

export type ListOfUsage = Static<typeof ListOfUsageSchema>

export const MapOfKeyUsagesSchema = Type.Record(Type.String(), ListOfUsageSchema, {
  ref: 'MapOfKeyUsages',
})

export type MapOfKeyUsages = Static<typeof MapOfKeyUsagesSchema>

export const UsageSchema = Type.Object(
  {
    usagePlanId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The plan Id associated with this usage data.' }),
      ]),
    ),
    startDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The starting date of the usage data.' }),
      ]),
    ),
    endDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ending date of the usage data.' }),
      ]),
    ),
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        MapOfKeyUsagesSchema,
        Type.Any({
          description:
            'The usage data, as daily logs of used and remaining quotas, over the specified time interval indexed over the API keys in a usage plan. For example, <code>{..., "values" : { "{api_key}" : [ [0, 100], [10, 90], [100, 10]]}</code>, where <code>{api_key}</code> stands for an API key value and the daily log entry is of the format <code>[used quota, remaining quota]</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Usage', description: 'Represents the usage data of a usage plan.' },
)

export type Usage = Static<typeof UsageSchema>

export const ListOfUsagePlanKeySchema = Type.Array(UsagePlanKeySchema, {
  ref: 'ListOfUsagePlanKey',
})

export type ListOfUsagePlanKey = Static<typeof ListOfUsagePlanKeySchema>

export const UsagePlanKeysSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfUsagePlanKeySchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'UsagePlanKeys',
    description:
      'Represents the collection of usage plan keys added to usage plans for the associated API keys and, possibly, other types of keys.',
  },
)

export type UsagePlanKeys = Static<typeof UsagePlanKeysSchema>

export const ListOfUsagePlanSchema = Type.Array(UsagePlanSchema, { ref: 'ListOfUsagePlan' })

export type ListOfUsagePlan = Static<typeof ListOfUsagePlanSchema>

export const UsagePlansSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfUsagePlanSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  { ref: 'UsagePlans', description: 'Represents a collection of usage plans for an AWS account.' },
)

export type UsagePlans = Static<typeof UsagePlansSchema>

export const ListOfVpcLinkSchema = Type.Array(VpcLinkSchema, { ref: 'ListOfVpcLink' })

export type ListOfVpcLink = Static<typeof ListOfVpcLinkSchema>

export const VpcLinksSchema = Type.Object(
  {
    position: Type.Optional(StringSchema),
    items: Type.Optional(
      Type.Intersect([
        ListOfVpcLinkSchema,
        Type.Any({ description: 'The current page of elements from this collection.' }),
      ]),
    ),
  },
  {
    ref: 'VpcLinks',
    description: "The collection of VPC links under the caller's account in a region.",
  },
)

export type VpcLinks = Static<typeof VpcLinksSchema>

export const ApiKeyIdsSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of all the ApiKey identifiers.' }),
      ]),
    ),
    warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of warning messages.' }),
      ]),
    ),
  },
  { ref: 'ApiKeyIds', description: 'The identifier of an ApiKey used in a UsagePlan.' },
)

export type ApiKeyIds = Static<typeof ApiKeyIdsSchema>

export const DocumentationPartIdsSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of the returned documentation part identifiers.' }),
      ]),
    ),
    warnings: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'A list of warning messages reported during import of documentation parts.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentationPartIds',
    description: 'A collection of the imported DocumentationPart identifiers.',
  },
)

export type DocumentationPartIds = Static<typeof DocumentationPartIdsSchema>

export const MapOfStringToListSchema = Type.Record(Type.String(), ListOfStringSchema, {
  ref: 'MapOfStringToList',
})

export type MapOfStringToList = Static<typeof MapOfStringToListSchema>

export const TestInvokeAuthorizerResponseSchema = Type.Object(
  {
    clientStatus: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The HTTP status code that the client would have received. Value is 0 if the authorizer succeeded.',
        }),
      ]),
    ),
    log: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The API Gateway execution log for the test authorizer request.' }),
      ]),
    ),
    latency: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The execution latency of the test authorizer request.' }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The principal identity returned by the Authorizer' }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The JSON policy document returned by the Authorizer' }),
      ]),
    ),
    authorization: Type.Optional(
      Type.Intersect([
        MapOfStringToListSchema,
        Type.Any({ description: 'The authorization response.' }),
      ]),
    ),
    claims: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The open identity claims, with any supported custom attributes, returned from the Cognito Your User Pool configured for the API.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestInvokeAuthorizerResponse',
    description: 'Represents the response of the test invoke request for a custom Authorizer',
  },
)

export type TestInvokeAuthorizerResponse = Static<typeof TestInvokeAuthorizerResponseSchema>

export const TestInvokeMethodResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The HTTP status code.' })]),
    ),
    body: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The body of the HTTP response.' })]),
    ),
    headers: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({ description: 'The headers of the HTTP response.' }),
      ]),
    ),
    multiValueHeaders: Type.Optional(
      Type.Intersect([
        MapOfStringToListSchema,
        Type.Any({
          description: 'The headers of the HTTP response as a map from string to list of values.',
        }),
      ]),
    ),
    log: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The API Gateway execution log for the test invoke request.' }),
      ]),
    ),
    latency: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The execution latency of the test invoke request.' }),
      ]),
    ),
  },
  {
    ref: 'TestInvokeMethodResponse',
    description: 'Represents the response of the test invoke request in the HTTP method.',
  },
)

export type TestInvokeMethodResponse = Static<typeof TestInvokeMethodResponseSchema>

export const OpSchema = Type.Union(
  [
    Type.Literal('add'),
    Type.Literal('remove'),
    Type.Literal('replace'),
    Type.Literal('move'),
    Type.Literal('copy'),
    Type.Literal('test'),
  ],
  { ref: 'Op' },
)

export type Op = Static<typeof OpSchema>

export const PatchOperationSchema = Type.Object(
  {
    op: Type.Optional(
      Type.Intersect([
        OpSchema,
        Type.Any({
          description:
            'An update operation to be performed with this PATCH request. The valid value can be add, remove, replace or copy. Not all valid operations are supported for a given resource. Support of the operations depends on specific operational contexts. Attempts to apply an unsupported operation on a resource will return an error message..',
        }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The op operation\'s target, as identified by a JSON Pointer value that references a location within the targeted resource. For example, if the target resource has an updateable property of {"name":"value"}, the path for this property is /name. If the name property value is a JSON object (e.g., {"name": {"child/name": "child-value"}}), the path for the child/name property will be /name/child~1name. Any slash ("/") character appearing in path names must be escaped with "~1", as shown in the example above. Each op operation can have only one path associated with it.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The new target value of the update operation. It is applicable for the add or replace operation. When using AWS CLI to update a property of a JSON value, enclose the JSON object with a pair of single quotes in a Linux shell, e.g., \'{"a": ...}\'.',
        }),
      ]),
    ),
    from: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The copy update operation\'s source as identified by a JSON-Pointer value referencing the location within the targeted resource to copy the value from. For example, to promote a canary deployment, you copy the canary deployment ID to the affiliated deployment ID by calling a PATCH request on a Stage resource with "op":"copy", "from":"/canarySettings/deploymentId" and "path":"/deploymentId".',
        }),
      ]),
    ),
  },
  {
    ref: 'PatchOperation',
    description:
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
  },
)

export type PatchOperation = Static<typeof PatchOperationSchema>

export const ApiKeysFormatSchema = Type.Literal('csv', { ref: 'ApiKeysFormat' })

export type ApiKeysFormat = Static<typeof ApiKeysFormatSchema>

export const ListOfStageKeysSchema = Type.Array(StageKeySchema, { ref: 'ListOfStageKeys' })

export type ListOfStageKeys = Static<typeof ListOfStageKeysSchema>

export const CreateApiKeyRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the ApiKey.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the ApiKey.' })]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the ApiKey can be used by callers.' }),
      ]),
    ),
    generateDistinctId: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies a value of the API key.' }),
      ]),
    ),
    stageKeys: Type.Optional(
      Type.Intersect([
        ListOfStageKeysSchema,
        Type.Any({
          description: 'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
        }),
      ]),
    ),
    customerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApiKeyRequest', description: 'Request to create an ApiKey resource.' },
)

export type CreateApiKeyRequest = Static<typeof CreateApiKeyRequestSchema>

export const CreateAuthorizerRequestSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the authorizer.' })]),
    type: Type.Intersect([
      AuthorizerTypeSchema,
      Type.Any({
        description:
          'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
      }),
    ]),
    providerARNs: Type.Optional(
      Type.Intersect([
        ListOfARNsSchema,
        Type.Any({
          description:
            'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
        }),
      ]),
    ),
    authType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
        }),
      ]),
    ),
    authorizerUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
        }),
      ]),
    ),
    authorizerCredentials: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
        }),
      ]),
    ),
    identitySource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
        }),
      ]),
    ),
    identityValidationExpression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
        }),
      ]),
    ),
    authorizerResultTtlInSeconds: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateAuthorizerRequest',
    description: 'Request to add a new Authorizer to an existing RestApi resource.',
  },
)

export type CreateAuthorizerRequest = Static<typeof CreateAuthorizerRequestSchema>

export const CreateBasePathMappingRequestSchema = Type.Object(
  {
    basePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
        }),
      ]),
    ),
    restApiId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The string identifier of the associated RestApi.' }),
    ]),
    stage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBasePathMappingRequest',
    description: 'Requests API Gateway to create a new BasePathMapping resource.',
  },
)

export type CreateBasePathMappingRequest = Static<typeof CreateBasePathMappingRequestSchema>

export const DeploymentCanarySettingsSchema = Type.Object(
  {
    percentTraffic: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
        }),
      ]),
    ),
    stageVariableOverrides: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
        }),
      ]),
    ),
    useStageCache: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentCanarySettings',
    description: 'The input configuration for a canary deployment.',
  },
)

export type DeploymentCanarySettings = Static<typeof DeploymentCanarySettingsSchema>

export const CreateDeploymentRequestSchema = Type.Object(
  {
    stageName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the Stage resource for the Deployment resource to create.',
        }),
      ]),
    ),
    stageDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The description of the Stage resource for the Deployment resource to create.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description for the Deployment resource to create.' }),
      ]),
    ),
    cacheClusterEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Enables a cache cluster for the Stage resource specified in the input.',
        }),
      ]),
    ),
    cacheClusterSize: Type.Optional(
      Type.Intersect([
        CacheClusterSizeSchema,
        Type.Any({
          description:
            'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
        }),
      ]),
    ),
    variables: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
        }),
      ]),
    ),
    canarySettings: Type.Optional(
      Type.Intersect([
        DeploymentCanarySettingsSchema,
        Type.Any({
          description:
            'The input configuration for the canary deployment when the deployment is a canary release deployment. ',
        }),
      ]),
    ),
    tracingEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentRequest',
    description: 'Requests API Gateway to create a Deployment resource.',
  },
)

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const CreateDocumentationPartRequestSchema = Type.Object(
  {
    location: Type.Intersect([
      DocumentationPartLocationSchema,
      Type.Any({
        description:
          'The location of the targeted API entity of the to-be-created documentation part.',
      }),
    ]),
    properties: Type.Any({
      description:
        'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
    }),
  },
  {
    ref: 'CreateDocumentationPartRequest',
    description: 'Creates a new documentation part of a given API.',
  },
)

export type CreateDocumentationPartRequest = Static<typeof CreateDocumentationPartRequestSchema>

export const CreateDocumentationVersionRequestSchema = Type.Object(
  {
    documentationVersion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The version identifier of the new snapshot.' }),
    ]),
    stageName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The stage name to be associated with the new documentation snapshot.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description about the new documentation snapshot.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDocumentationVersionRequest',
    description: 'Creates a new documentation version of a given API.',
  },
)

export type CreateDocumentationVersionRequest = Static<
  typeof CreateDocumentationVersionRequestSchema
>

export const MutualTlsAuthenticationInputSchema = Type.Object(
  {
    truststoreUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
        }),
      ]),
    ),
    truststoreVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
        }),
      ]),
    ),
  },
  {
    ref: 'MutualTlsAuthenticationInput',
    description:
      'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  },
)

export type MutualTlsAuthenticationInput = Static<typeof MutualTlsAuthenticationInputSchema>

export const CreateDomainNameRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DomainName resource.' }),
    ]),
    certificateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
        }),
      ]),
    ),
    certificateBody: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
        }),
      ]),
    ),
    certificatePrivateKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
        }),
      ]),
    ),
    certificateChain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
        }),
      ]),
    ),
    certificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        }),
      ]),
    ),
    regionalCertificateName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
        }),
      ]),
    ),
    regionalCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        }),
      ]),
    ),
    endpointConfiguration: Type.Optional(
      Type.Intersect([
        EndpointConfigurationSchema,
        Type.Any({
          description:
            'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
      ]),
    ),
    securityPolicy: Type.Optional(
      Type.Intersect([
        SecurityPolicySchema,
        Type.Any({
          description:
            'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
        }),
      ]),
    ),
    mutualTlsAuthentication: Type.Optional(MutualTlsAuthenticationInputSchema),
    ownershipVerificationCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainNameRequest', description: 'A request to create a new domain name.' },
)

export type CreateDomainNameRequest = Static<typeof CreateDomainNameRequestSchema>

export const CreateModelRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the model. Must be alphanumeric.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the model.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
        }),
      ]),
    ),
    contentType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The content-type for the model.' }),
    ]),
  },
  {
    ref: 'CreateModelRequest',
    description: 'Request to add a new Model to an existing RestApi resource.',
  },
)

export type CreateModelRequest = Static<typeof CreateModelRequestSchema>

export const CreateRequestValidatorRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the to-be-created RequestValidator.' }),
      ]),
    ),
    validateRequestBody: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
        }),
      ]),
    ),
    validateRequestParameters: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateRequestValidatorRequest',
    description: 'Creates a RequestValidator of a given RestApi.',
  },
)

export type CreateRequestValidatorRequest = Static<typeof CreateRequestValidatorRequestSchema>

export const CreateResourceRequestSchema = Type.Object(
  {
    pathPart: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The last path segment for this resource.' }),
    ]),
  },
  {
    ref: 'CreateResourceRequest',
    description: 'Requests API Gateway to create a Resource resource.',
  },
)

export type CreateResourceRequest = Static<typeof CreateResourceRequestSchema>

export const CreateRestApiRequestSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the RestApi.' })]),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the RestApi.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A version identifier for the API.' }),
      ]),
    ),
    cloneFrom: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the RestApi that you want to clone from.' }),
      ]),
    ),
    binaryMediaTypes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
        }),
      ]),
    ),
    minimumCompressionSize: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
        }),
      ]),
    ),
    apiKeySource: Type.Optional(
      Type.Intersect([
        ApiKeySourceTypeSchema,
        Type.Any({
          description:
            'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
        }),
      ]),
    ),
    endpointConfiguration: Type.Optional(
      Type.Intersect([
        EndpointConfigurationSchema,
        Type.Any({
          description:
            'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
        }),
      ]),
    ),
    policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
      ]),
    ),
    disableExecuteApiEndpoint: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateRestApiRequest',
    description: 'The POST Request to add a new RestApi resource to your collection.',
  },
)

export type CreateRestApiRequest = Static<typeof CreateRestApiRequestSchema>

export const CreateStageRequestSchema = Type.Object(
  {
    stageName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
      }),
    ]),
    deploymentId: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The identifier of the Deployment resource for the Stage resource.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the Stage resource.' }),
      ]),
    ),
    cacheClusterEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether cache clustering is enabled for the stage.' }),
      ]),
    ),
    cacheClusterSize: Type.Optional(
      Type.Intersect([
        CacheClusterSizeSchema,
        Type.Any({
          description:
            'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
        }),
      ]),
    ),
    variables: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
        }),
      ]),
    ),
    documentationVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The version of the associated API documentation.' }),
      ]),
    ),
    canarySettings: Type.Optional(
      Type.Intersect([
        CanarySettingsSchema,
        Type.Any({ description: 'The canary deployment settings of this stage.' }),
      ]),
    ),
    tracingEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStageRequest', description: 'Requests API Gateway to create a Stage resource.' },
)

export type CreateStageRequest = Static<typeof CreateStageRequestSchema>

export const CreateUsagePlanKeyRequestSchema = Type.Object(
  {
    keyId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of a UsagePlanKey resource for a plan customer.' }),
    ]),
    keyType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The type of a UsagePlanKey resource for a plan customer.' }),
    ]),
  },
  {
    ref: 'CreateUsagePlanKeyRequest',
    description:
      'The POST request to create a usage plan key for adding an existing API key to a usage plan.',
  },
)

export type CreateUsagePlanKeyRequest = Static<typeof CreateUsagePlanKeyRequestSchema>

export const CreateUsagePlanRequestSchema = Type.Object(
  {
    name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the usage plan.' })]),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the usage plan.' }),
      ]),
    ),
    apiStages: Type.Optional(
      Type.Intersect([
        ListOfApiStageSchema,
        Type.Any({ description: 'The associated API stages of the usage plan.' }),
      ]),
    ),
    throttle: Type.Optional(
      Type.Intersect([
        ThrottleSettingsSchema,
        Type.Any({ description: 'The throttling limits of the usage plan.' }),
      ]),
    ),
    quota: Type.Optional(
      Type.Intersect([
        QuotaSettingsSchema,
        Type.Any({ description: 'The quota of the usage plan.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateUsagePlanRequest',
    description:
      'The POST request to create a usage plan with the name, description, throttle limits and quota limits, as well as the associated API stages, specified in the payload.',
  },
)

export type CreateUsagePlanRequest = Static<typeof CreateUsagePlanRequestSchema>

export const CreateVpcLinkRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name used to label and identify the VPC link.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the VPC link.' })]),
    ),
    targetArns: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateVpcLinkRequest',
    description:
      "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
  },
)

export type CreateVpcLinkRequest = Static<typeof CreateVpcLinkRequestSchema>

export const DeleteApiKeyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteApiKeyRequest', description: 'A request to delete the ApiKey resource.' },
)

export type DeleteApiKeyRequest = Static<typeof DeleteApiKeyRequestSchema>

export const DeleteAuthorizerRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteAuthorizerRequest',
    description: 'Request to delete an existing Authorizer resource.',
  },
)

export type DeleteAuthorizerRequest = Static<typeof DeleteAuthorizerRequestSchema>

export const DeleteBasePathMappingRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteBasePathMappingRequest',
    description: 'A request to delete the BasePathMapping resource.',
  },
)

export type DeleteBasePathMappingRequest = Static<typeof DeleteBasePathMappingRequestSchema>

export const DeleteClientCertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteClientCertificateRequest',
    description: 'A request to delete the ClientCertificate resource.',
  },
)

export type DeleteClientCertificateRequest = Static<typeof DeleteClientCertificateRequestSchema>

export const DeleteDeploymentRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteDeploymentRequest',
    description: 'Requests API Gateway to delete a Deployment resource.',
  },
)

export type DeleteDeploymentRequest = Static<typeof DeleteDeploymentRequestSchema>

export const DeleteDocumentationPartRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteDocumentationPartRequest',
    description: 'Deletes an existing documentation part of an API.',
  },
)

export type DeleteDocumentationPartRequest = Static<typeof DeleteDocumentationPartRequestSchema>

export const DeleteDocumentationVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteDocumentationVersionRequest',
    description: 'Deletes an existing documentation version of an API.',
  },
)

export type DeleteDocumentationVersionRequest = Static<
  typeof DeleteDocumentationVersionRequestSchema
>

export const DeleteDomainNameRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDomainNameRequest', description: 'A request to delete the DomainName resource.' },
)

export type DeleteDomainNameRequest = Static<typeof DeleteDomainNameRequestSchema>

export const DeleteGatewayResponseRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteGatewayResponseRequest',
    description:
      'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
  },
)

export type DeleteGatewayResponseRequest = Static<typeof DeleteGatewayResponseRequestSchema>

export const DeleteIntegrationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteIntegrationRequest', description: 'Represents a delete integration request.' },
)

export type DeleteIntegrationRequest = Static<typeof DeleteIntegrationRequestSchema>

export const DeleteIntegrationResponseRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteIntegrationResponseRequest',
    description: 'Represents a delete integration response request.',
  },
)

export type DeleteIntegrationResponseRequest = Static<typeof DeleteIntegrationResponseRequestSchema>

export const DeleteMethodRequestSchema = Type.Object(
  {},
  { ref: 'DeleteMethodRequest', description: 'Request to delete an existing Method resource.' },
)

export type DeleteMethodRequest = Static<typeof DeleteMethodRequestSchema>

export const DeleteMethodResponseRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteMethodResponseRequest',
    description: 'A request to delete an existing MethodResponse resource.',
  },
)

export type DeleteMethodResponseRequest = Static<typeof DeleteMethodResponseRequestSchema>

export const DeleteModelRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteModelRequest',
    description: 'Request to delete an existing model in an existing RestApi resource.',
  },
)

export type DeleteModelRequest = Static<typeof DeleteModelRequestSchema>

export const DeleteRequestValidatorRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteRequestValidatorRequest',
    description: 'Deletes a specified RequestValidator of a given RestApi.',
  },
)

export type DeleteRequestValidatorRequest = Static<typeof DeleteRequestValidatorRequestSchema>

export const DeleteResourceRequestSchema = Type.Object(
  {},
  { ref: 'DeleteResourceRequest', description: 'Request to delete a Resource.' },
)

export type DeleteResourceRequest = Static<typeof DeleteResourceRequestSchema>

export const DeleteRestApiRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteRestApiRequest',
    description: 'Request to delete the specified API from your collection.',
  },
)

export type DeleteRestApiRequest = Static<typeof DeleteRestApiRequestSchema>

export const DeleteStageRequestSchema = Type.Object(
  {},
  { ref: 'DeleteStageRequest', description: 'Requests API Gateway to delete a Stage resource.' },
)

export type DeleteStageRequest = Static<typeof DeleteStageRequestSchema>

export const DeleteUsagePlanKeyRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteUsagePlanKeyRequest',
    description:
      'The DELETE request to delete a usage plan key and remove the underlying API key from the associated usage plan.',
  },
)

export type DeleteUsagePlanKeyRequest = Static<typeof DeleteUsagePlanKeyRequestSchema>

export const DeleteUsagePlanRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteUsagePlanRequest',
    description: 'The DELETE request to delete a usage plan of a given plan Id.',
  },
)

export type DeleteUsagePlanRequest = Static<typeof DeleteUsagePlanRequestSchema>

export const DeleteVpcLinkRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteVpcLinkRequest',
    description: 'Deletes an existing VpcLink of a specified identifier.',
  },
)

export type DeleteVpcLinkRequest = Static<typeof DeleteVpcLinkRequestSchema>

export const FlushStageAuthorizersCacheRequestSchema = Type.Object(
  {},
  {
    ref: 'FlushStageAuthorizersCacheRequest',
    description: 'Request to flush authorizer cache entries on a specified stage.',
  },
)

export type FlushStageAuthorizersCacheRequest = Static<
  typeof FlushStageAuthorizersCacheRequestSchema
>

export const FlushStageCacheRequestSchema = Type.Object(
  {},
  { ref: 'FlushStageCacheRequest', description: "Requests API Gateway to flush a stage's cache." },
)

export type FlushStageCacheRequest = Static<typeof FlushStageCacheRequestSchema>

export const GenerateClientCertificateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the ClientCertificate.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'GenerateClientCertificateRequest',
    description: 'A request to generate a ClientCertificate resource.',
  },
)

export type GenerateClientCertificateRequest = Static<typeof GenerateClientCertificateRequestSchema>

export const GetAccountRequestSchema = Type.Object(
  {},
  {
    ref: 'GetAccountRequest',
    description: 'Requests API Gateway to get information about the current Account resource.',
  },
)

export type GetAccountRequest = Static<typeof GetAccountRequestSchema>

export const GetApiKeyRequestSchema = Type.Object(
  {},
  {
    ref: 'GetApiKeyRequest',
    description: 'A request to get information about the current ApiKey resource.',
  },
)

export type GetApiKeyRequest = Static<typeof GetApiKeyRequestSchema>

export const GetApiKeysRequestSchema = Type.Object(
  {},
  {
    ref: 'GetApiKeysRequest',
    description: 'A request to get information about the current ApiKeys resource.',
  },
)

export type GetApiKeysRequest = Static<typeof GetApiKeysRequestSchema>

export const GetAuthorizerRequestSchema = Type.Object(
  {},
  {
    ref: 'GetAuthorizerRequest',
    description: 'Request to describe an existing Authorizer resource.',
  },
)

export type GetAuthorizerRequest = Static<typeof GetAuthorizerRequestSchema>

export const GetAuthorizersRequestSchema = Type.Object(
  {},
  {
    ref: 'GetAuthorizersRequest',
    description: 'Request to describe an existing Authorizers resource.',
  },
)

export type GetAuthorizersRequest = Static<typeof GetAuthorizersRequestSchema>

export const GetBasePathMappingRequestSchema = Type.Object(
  {},
  {
    ref: 'GetBasePathMappingRequest',
    description: 'Request to describe a BasePathMapping resource.',
  },
)

export type GetBasePathMappingRequest = Static<typeof GetBasePathMappingRequestSchema>

export const GetBasePathMappingsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetBasePathMappingsRequest',
    description: 'A request to get information about a collection of BasePathMapping resources.',
  },
)

export type GetBasePathMappingsRequest = Static<typeof GetBasePathMappingsRequestSchema>

export const GetClientCertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'GetClientCertificateRequest',
    description: 'A request to get information about the current ClientCertificate resource.',
  },
)

export type GetClientCertificateRequest = Static<typeof GetClientCertificateRequestSchema>

export const GetClientCertificatesRequestSchema = Type.Object(
  {},
  {
    ref: 'GetClientCertificatesRequest',
    description: 'A request to get information about a collection of ClientCertificate resources.',
  },
)

export type GetClientCertificatesRequest = Static<typeof GetClientCertificatesRequestSchema>

export const GetDeploymentRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDeploymentRequest',
    description: 'Requests API Gateway to get information about a Deployment resource.',
  },
)

export type GetDeploymentRequest = Static<typeof GetDeploymentRequestSchema>

export const GetDeploymentsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDeploymentsRequest',
    description: 'Requests API Gateway to get information about a Deployments collection.',
  },
)

export type GetDeploymentsRequest = Static<typeof GetDeploymentsRequestSchema>

export const GetDocumentationPartRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDocumentationPartRequest',
    description: 'Gets a specified documentation part of a given API.',
  },
)

export type GetDocumentationPartRequest = Static<typeof GetDocumentationPartRequestSchema>

export const LocationStatusTypeSchema = Type.Union(
  [Type.Literal('DOCUMENTED'), Type.Literal('UNDOCUMENTED')],
  { ref: 'LocationStatusType' },
)

export type LocationStatusType = Static<typeof LocationStatusTypeSchema>

export const GetDocumentationPartsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDocumentationPartsRequest',
    description:
      'Gets the documentation parts of an API. The result may be filtered by the type, name, or path of API entities (targets).',
  },
)

export type GetDocumentationPartsRequest = Static<typeof GetDocumentationPartsRequestSchema>

export const GetDocumentationVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDocumentationVersionRequest',
    description: 'Gets a documentation snapshot of an API.',
  },
)

export type GetDocumentationVersionRequest = Static<typeof GetDocumentationVersionRequestSchema>

export const GetDocumentationVersionsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDocumentationVersionsRequest',
    description: 'Gets the documentation versions of an API.',
  },
)

export type GetDocumentationVersionsRequest = Static<typeof GetDocumentationVersionsRequestSchema>

export const GetDomainNameRequestSchema = Type.Object(
  {},
  { ref: 'GetDomainNameRequest', description: 'Request to get the name of a DomainName resource.' },
)

export type GetDomainNameRequest = Static<typeof GetDomainNameRequestSchema>

export const GetDomainNamesRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDomainNamesRequest',
    description: 'Request to describe a collection of DomainName resources.',
  },
)

export type GetDomainNamesRequest = Static<typeof GetDomainNamesRequestSchema>

export const GetExportRequestSchema = Type.Object(
  {},
  {
    ref: 'GetExportRequest',
    description: 'Request a new export of a RestApi for a particular Stage.',
  },
)

export type GetExportRequest = Static<typeof GetExportRequestSchema>

export const GetGatewayResponseRequestSchema = Type.Object(
  {},
  {
    ref: 'GetGatewayResponseRequest',
    description: 'Gets a GatewayResponse of a specified response type on the given RestApi.',
  },
)

export type GetGatewayResponseRequest = Static<typeof GetGatewayResponseRequestSchema>

export const GetGatewayResponsesRequestSchema = Type.Object(
  {},
  {
    ref: 'GetGatewayResponsesRequest',
    description:
      'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
  },
)

export type GetGatewayResponsesRequest = Static<typeof GetGatewayResponsesRequestSchema>

export const GetIntegrationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetIntegrationRequest',
    description: 'Represents a request to get the integration configuration.',
  },
)

export type GetIntegrationRequest = Static<typeof GetIntegrationRequestSchema>

export const GetIntegrationResponseRequestSchema = Type.Object(
  {},
  {
    ref: 'GetIntegrationResponseRequest',
    description: 'Represents a get integration response request.',
  },
)

export type GetIntegrationResponseRequest = Static<typeof GetIntegrationResponseRequestSchema>

export const GetMethodRequestSchema = Type.Object(
  {},
  { ref: 'GetMethodRequest', description: 'Request to describe an existing Method resource.' },
)

export type GetMethodRequest = Static<typeof GetMethodRequestSchema>

export const GetMethodResponseRequestSchema = Type.Object(
  {},
  {
    ref: 'GetMethodResponseRequest',
    description: 'Request to describe a MethodResponse resource.',
  },
)

export type GetMethodResponseRequest = Static<typeof GetMethodResponseRequestSchema>

export const GetModelRequestSchema = Type.Object(
  {},
  {
    ref: 'GetModelRequest',
    description: 'Request to list information about a model in an existing RestApi resource.',
  },
)

export type GetModelRequest = Static<typeof GetModelRequestSchema>

export const GetModelTemplateRequestSchema = Type.Object(
  {},
  {
    ref: 'GetModelTemplateRequest',
    description: 'Request to generate a sample mapping template used to transform the payload.',
  },
)

export type GetModelTemplateRequest = Static<typeof GetModelTemplateRequestSchema>

export const GetModelsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetModelsRequest',
    description: 'Request to list existing Models defined for a RestApi resource.',
  },
)

export type GetModelsRequest = Static<typeof GetModelsRequestSchema>

export const GetRequestValidatorRequestSchema = Type.Object(
  {},
  { ref: 'GetRequestValidatorRequest', description: 'Gets a RequestValidator of a given RestApi.' },
)

export type GetRequestValidatorRequest = Static<typeof GetRequestValidatorRequestSchema>

export const GetRequestValidatorsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetRequestValidatorsRequest',
    description: 'Gets the RequestValidators collection of a given RestApi.',
  },
)

export type GetRequestValidatorsRequest = Static<typeof GetRequestValidatorsRequestSchema>

export const GetResourceRequestSchema = Type.Object(
  {},
  { ref: 'GetResourceRequest', description: 'Request to list information about a resource.' },
)

export type GetResourceRequest = Static<typeof GetResourceRequestSchema>

export const GetResourcesRequestSchema = Type.Object(
  {},
  {
    ref: 'GetResourcesRequest',
    description: 'Request to list information about a collection of resources.',
  },
)

export type GetResourcesRequest = Static<typeof GetResourcesRequestSchema>

export const GetRestApiRequestSchema = Type.Object(
  {},
  {
    ref: 'GetRestApiRequest',
    description: 'The GET request to list an existing RestApi defined for your collection. ',
  },
)

export type GetRestApiRequest = Static<typeof GetRestApiRequestSchema>

export const GetRestApisRequestSchema = Type.Object(
  {},
  {
    ref: 'GetRestApisRequest',
    description: 'The GET request to list existing RestApis defined for your collection.',
  },
)

export type GetRestApisRequest = Static<typeof GetRestApisRequestSchema>

export const GetSdkRequestSchema = Type.Object(
  {},
  {
    ref: 'GetSdkRequest',
    description: 'Request a new generated client SDK for a RestApi and Stage.',
  },
)

export type GetSdkRequest = Static<typeof GetSdkRequestSchema>

export const GetSdkTypeRequestSchema = Type.Object(
  {},
  { ref: 'GetSdkTypeRequest', description: 'Get an SdkType instance.' },
)

export type GetSdkTypeRequest = Static<typeof GetSdkTypeRequestSchema>

export const GetSdkTypesRequestSchema = Type.Object(
  {},
  { ref: 'GetSdkTypesRequest', description: 'Get the SdkTypes collection.' },
)

export type GetSdkTypesRequest = Static<typeof GetSdkTypesRequestSchema>

export const GetStageRequestSchema = Type.Object(
  {},
  {
    ref: 'GetStageRequest',
    description: 'Requests API Gateway to get information about a Stage resource.',
  },
)

export type GetStageRequest = Static<typeof GetStageRequestSchema>

export const GetStagesRequestSchema = Type.Object(
  {},
  {
    ref: 'GetStagesRequest',
    description: 'Requests API Gateway to get information about one or more Stage resources.',
  },
)

export type GetStagesRequest = Static<typeof GetStagesRequestSchema>

export const GetTagsRequestSchema = Type.Object(
  {},
  { ref: 'GetTagsRequest', description: 'Gets the Tags collection for a given resource.' },
)

export type GetTagsRequest = Static<typeof GetTagsRequestSchema>

export const GetUsagePlanKeyRequestSchema = Type.Object(
  {},
  {
    ref: 'GetUsagePlanKeyRequest',
    description: 'The GET request to get a usage plan key of a given key identifier.',
  },
)

export type GetUsagePlanKeyRequest = Static<typeof GetUsagePlanKeyRequestSchema>

export const GetUsagePlanKeysRequestSchema = Type.Object(
  {},
  {
    ref: 'GetUsagePlanKeysRequest',
    description:
      'The GET request to get all the usage plan keys representing the API keys added to a specified usage plan.',
  },
)

export type GetUsagePlanKeysRequest = Static<typeof GetUsagePlanKeysRequestSchema>

export const GetUsagePlanRequestSchema = Type.Object(
  {},
  {
    ref: 'GetUsagePlanRequest',
    description: 'The GET request to get a usage plan of a given plan identifier.',
  },
)

export type GetUsagePlanRequest = Static<typeof GetUsagePlanRequestSchema>

export const GetUsagePlansRequestSchema = Type.Object(
  {},
  {
    ref: 'GetUsagePlansRequest',
    description: "The GET request to get all the usage plans of the caller's account.",
  },
)

export type GetUsagePlansRequest = Static<typeof GetUsagePlansRequestSchema>

export const GetUsageRequestSchema = Type.Object(
  {},
  {
    ref: 'GetUsageRequest',
    description:
      'The GET request to get the usage data of a usage plan in a specified time interval.',
  },
)

export type GetUsageRequest = Static<typeof GetUsageRequestSchema>

export const GetVpcLinkRequestSchema = Type.Object(
  {},
  {
    ref: 'GetVpcLinkRequest',
    description: "Gets a specified VPC link under the caller's account in a region.",
  },
)

export type GetVpcLinkRequest = Static<typeof GetVpcLinkRequestSchema>

export const GetVpcLinksRequestSchema = Type.Object(
  {},
  {
    ref: 'GetVpcLinksRequest',
    description: "Gets the VpcLinks collection under the caller's account in a selected region.",
  },
)

export type GetVpcLinksRequest = Static<typeof GetVpcLinksRequestSchema>

export const ImportApiKeysRequestSchema = Type.Object(
  {
    body: Type.Intersect([
      BlobSchema,
      Type.Any({
        description:
          'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
      }),
    ]),
  },
  {
    ref: 'ImportApiKeysRequest',
    description:
      'The POST request to import API keys from an external source, such as a CSV-formatted file.',
  },
)

export type ImportApiKeysRequest = Static<typeof ImportApiKeysRequestSchema>

export const PutModeSchema = Type.Union([Type.Literal('merge'), Type.Literal('overwrite')], {
  ref: 'PutMode',
})

export type PutMode = Static<typeof PutModeSchema>

export const ImportDocumentationPartsRequestSchema = Type.Object(
  {
    body: Type.Intersect([
      BlobSchema,
      Type.Any({
        description:
          'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
      }),
    ]),
  },
  {
    ref: 'ImportDocumentationPartsRequest',
    description: 'Import documentation parts from an external (e.g., OpenAPI) definition file. ',
  },
)

export type ImportDocumentationPartsRequest = Static<typeof ImportDocumentationPartsRequestSchema>

export const ImportRestApiRequestSchema = Type.Object(
  {
    body: Type.Intersect([
      BlobSchema,
      Type.Any({
        description:
          'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      }),
    ]),
  },
  {
    ref: 'ImportRestApiRequest',
    description:
      'A POST request to import an API to API Gateway using an input of an API definition file.',
  },
)

export type ImportRestApiRequest = Static<typeof ImportRestApiRequestSchema>

export const ListOfPatchOperationSchema = Type.Array(PatchOperationSchema, {
  ref: 'ListOfPatchOperation',
  description:
    'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
})

export type ListOfPatchOperation = Static<typeof ListOfPatchOperationSchema>

export const PutGatewayResponseRequestSchema = Type.Object(
  {
    statusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({ description: 'The HTTP status code of the GatewayResponse.' }),
      ]),
    ),
    responseParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
        }),
      ]),
    ),
    responseTemplates: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutGatewayResponseRequest',
    description:
      'Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.',
  },
)

export type PutGatewayResponseRequest = Static<typeof PutGatewayResponseRequestSchema>

export const PutIntegrationRequestSchema = Type.Object(
  {
    type: Type.Intersect([
      IntegrationTypeSchema,
      Type.Any({ description: "Specifies a put integration input's type." }),
    ]),
    integrationHttpMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The HTTP method for the integration.' }),
      ]),
    ),
    uri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
        }),
      ]),
    ),
    connectionType: Type.Optional(
      Type.Intersect([
        ConnectionTypeSchema,
        Type.Any({
          description:
            'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
        }),
      ]),
    ),
    connectionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
        }),
      ]),
    ),
    credentials: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies whether credentials are required for a put integration.',
        }),
      ]),
    ),
    requestParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
        }),
      ]),
    ),
    requestTemplates: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
        }),
      ]),
    ),
    passthroughBehavior: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
        }),
      ]),
    ),
    cacheNamespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
        }),
      ]),
    ),
    cacheKeyParameters: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
        }),
      ]),
    ),
    contentHandling: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
        }),
      ]),
    ),
    timeoutInMillis: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
        }),
      ]),
    ),
    tlsConfig: Type.Optional(TlsConfigSchema),
  },
  { ref: 'PutIntegrationRequest', description: "Sets up a method's integration." },
)

export type PutIntegrationRequest = Static<typeof PutIntegrationRequestSchema>

export const PutIntegrationResponseRequestSchema = Type.Object(
  {
    selectionPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the selection pattern of a put integration response.' }),
      ]),
    ),
    responseParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
        }),
      ]),
    ),
    responseTemplates: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({ description: "Specifies a put integration response's templates." }),
      ]),
    ),
    contentHandling: Type.Optional(
      Type.Intersect([
        ContentHandlingStrategySchema,
        Type.Any({
          description:
            '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PutIntegrationResponseRequest',
    description: 'Represents a put integration response request.',
  },
)

export type PutIntegrationResponseRequest = Static<typeof PutIntegrationResponseRequestSchema>

export const PutMethodRequestSchema = Type.Object(
  {
    authorizationType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
      }),
    ]),
    authorizerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        }),
      ]),
    ),
    apiKeyRequired: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the method required a valid ApiKey.' }),
      ]),
    ),
    operationName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
        }),
      ]),
    ),
    requestParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToBooleanSchema,
        Type.Any({
          description:
            'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
        }),
      ]),
    ),
    requestModels: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
        }),
      ]),
    ),
    requestValidatorId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier of a RequestValidator for validating the method request.',
        }),
      ]),
    ),
    authorizationScopes: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutMethodRequest',
    description: 'Request to add a method to an existing Resource resource.',
  },
)

export type PutMethodRequest = Static<typeof PutMethodRequestSchema>

export const PutMethodResponseRequestSchema = Type.Object(
  {
    responseParameters: Type.Optional(
      Type.Intersect([
        MapOfStringToBooleanSchema,
        Type.Any({
          description:
            "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
        }),
      ]),
    ),
    responseModels: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
        }),
      ]),
    ),
  },
  {
    ref: 'PutMethodResponseRequest',
    description: 'Request to add a MethodResponse to an existing Method resource.',
  },
)

export type PutMethodResponseRequest = Static<typeof PutMethodResponseRequestSchema>

export const PutRestApiRequestSchema = Type.Object(
  {
    body: Type.Intersect([
      BlobSchema,
      Type.Any({
        description:
          'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      }),
    ]),
  },
  {
    ref: 'PutRestApiRequest',
    description:
      'A PUT request to update an existing API, with external API definitions specified as the request body.',
  },
)

export type PutRestApiRequest = Static<typeof PutRestApiRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      MapOfStringToStringSchema,
      Type.Any({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest', description: 'Adds or updates a tag on a given resource.' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestInvokeAuthorizerRequestSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
        }),
      ]),
    ),
    multiValueHeaders: Type.Optional(
      Type.Intersect([
        MapOfStringToListSchema,
        Type.Any({
          description:
            'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
        }),
      ]),
    ),
    pathWithQueryString: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
        }),
      ]),
    ),
    body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The simulated request body of an incoming invocation request.' }),
      ]),
    ),
    stageVariables: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
        }),
      ]),
    ),
    additionalContext: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({ description: 'A key-value map of additional context variables.' }),
      ]),
    ),
  },
  {
    ref: 'TestInvokeAuthorizerRequest',
    description: 'Make a request to simulate the invocation of an Authorizer.',
  },
)

export type TestInvokeAuthorizerRequest = Static<typeof TestInvokeAuthorizerRequestSchema>

export const TestInvokeMethodRequestSchema = Type.Object(
  {
    pathWithQueryString: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
        }),
      ]),
    ),
    body: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The simulated request body of an incoming invocation request.' }),
      ]),
    ),
    headers: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description: 'A key-value map of headers to simulate an incoming invocation request.',
        }),
      ]),
    ),
    multiValueHeaders: Type.Optional(
      Type.Intersect([
        MapOfStringToListSchema,
        Type.Any({
          description:
            'The headers as a map from string to list of values to simulate an incoming invocation request.',
        }),
      ]),
    ),
    clientCertificateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
        }),
      ]),
    ),
    stageVariables: Type.Optional(
      Type.Intersect([
        MapOfStringToStringSchema,
        Type.Any({
          description:
            'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestInvokeMethodRequest',
    description: 'Make a request to simulate the invocation of a Method.',
  },
)

export type TestInvokeMethodRequest = Static<typeof TestInvokeMethodRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {},
  { ref: 'UntagResourceRequest', description: 'Removes a tag from a given resource.' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAccountRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateAccountRequest',
    description: 'Requests API Gateway to change information about the current Account resource.',
  },
)

export type UpdateAccountRequest = Static<typeof UpdateAccountRequestSchema>

export const UpdateApiKeyRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateApiKeyRequest',
    description: 'A request to change information about an ApiKey resource.',
  },
)

export type UpdateApiKeyRequest = Static<typeof UpdateApiKeyRequestSchema>

export const UpdateAuthorizerRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateAuthorizerRequest',
    description: 'Request to update an existing Authorizer resource.',
  },
)

export type UpdateAuthorizerRequest = Static<typeof UpdateAuthorizerRequestSchema>

export const UpdateBasePathMappingRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBasePathMappingRequest',
    description: 'A request to change information about the BasePathMapping resource.',
  },
)

export type UpdateBasePathMappingRequest = Static<typeof UpdateBasePathMappingRequestSchema>

export const UpdateClientCertificateRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateClientCertificateRequest',
    description: 'A request to change information about an ClientCertificate resource.',
  },
)

export type UpdateClientCertificateRequest = Static<typeof UpdateClientCertificateRequestSchema>

export const UpdateDeploymentRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDeploymentRequest',
    description: 'Requests API Gateway to change information about a Deployment resource.',
  },
)

export type UpdateDeploymentRequest = Static<typeof UpdateDeploymentRequestSchema>

export const UpdateDocumentationPartRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDocumentationPartRequest',
    description: 'Updates an existing documentation part of a given API.',
  },
)

export type UpdateDocumentationPartRequest = Static<typeof UpdateDocumentationPartRequestSchema>

export const UpdateDocumentationVersionRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDocumentationVersionRequest',
    description: 'Updates an existing documentation version of an API.',
  },
)

export type UpdateDocumentationVersionRequest = Static<
  typeof UpdateDocumentationVersionRequestSchema
>

export const UpdateDomainNameRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainNameRequest',
    description: 'A request to change information about the DomainName resource.',
  },
)

export type UpdateDomainNameRequest = Static<typeof UpdateDomainNameRequestSchema>

export const UpdateGatewayResponseRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateGatewayResponseRequest',
    description: 'Updates a GatewayResponse of a specified response type on the given RestApi.',
  },
)

export type UpdateGatewayResponseRequest = Static<typeof UpdateGatewayResponseRequestSchema>

export const UpdateIntegrationRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIntegrationRequest', description: 'Represents an update integration request.' },
)

export type UpdateIntegrationRequest = Static<typeof UpdateIntegrationRequestSchema>

export const UpdateIntegrationResponseRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateIntegrationResponseRequest',
    description: 'Represents an update integration response request.',
  },
)

export type UpdateIntegrationResponseRequest = Static<typeof UpdateIntegrationResponseRequestSchema>

export const UpdateMethodRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMethodRequest', description: 'Request to update an existing Method resource.' },
)

export type UpdateMethodRequest = Static<typeof UpdateMethodRequestSchema>

export const UpdateMethodResponseRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateMethodResponseRequest',
    description: 'A request to update an existing MethodResponse resource.',
  },
)

export type UpdateMethodResponseRequest = Static<typeof UpdateMethodResponseRequestSchema>

export const UpdateModelRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateModelRequest',
    description: 'Request to update an existing model in an existing RestApi resource.',
  },
)

export type UpdateModelRequest = Static<typeof UpdateModelRequestSchema>

export const UpdateRequestValidatorRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateRequestValidatorRequest',
    description: 'Updates a RequestValidator of a given RestApi.',
  },
)

export type UpdateRequestValidatorRequest = Static<typeof UpdateRequestValidatorRequestSchema>

export const UpdateResourceRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateResourceRequest',
    description: 'Request to change information about a Resource resource.',
  },
)

export type UpdateResourceRequest = Static<typeof UpdateResourceRequestSchema>

export const UpdateRestApiRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateRestApiRequest',
    description: 'Request to update an existing RestApi resource in your collection.',
  },
)

export type UpdateRestApiRequest = Static<typeof UpdateRestApiRequestSchema>

export const UpdateStageRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateStageRequest',
    description: 'Requests API Gateway to change information about a Stage resource.',
  },
)

export type UpdateStageRequest = Static<typeof UpdateStageRequestSchema>

export const UpdateUsagePlanRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateUsagePlanRequest',
    description: 'The PATCH request to update a usage plan of a given plan Id.',
  },
)

export type UpdateUsagePlanRequest = Static<typeof UpdateUsagePlanRequestSchema>

export const UpdateUsageRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateUsageRequest',
    description:
      'The PATCH request to grant a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
  },
)

export type UpdateUsageRequest = Static<typeof UpdateUsageRequestSchema>

export const UpdateVpcLinkRequestSchema = Type.Object(
  {
    patchOperations: Type.Optional(
      Type.Intersect([
        ListOfPatchOperationSchema,
        Type.Any({
          description:
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateVpcLinkRequest',
    description: 'Updates an existing VpcLink of a specified identifier.',
  },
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
