import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const MapOfStringToStringSchema = v.record(v.string(), StringSchema)

export type MapOfStringToString = v.InferOutput<typeof MapOfStringToStringSchema>

export const ApiKeySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the API Key.')),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the API Key.')),
      ]),
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the API Key.'))]),
      customerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the API Key.')),
      ]),
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the API Key can be used by callers.')),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the API Key was created.')),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the API Key was last updated.')),
      ]),
      stageKeys: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('A list of Stage resources that are associated with the ApiKey resource.'),
        ),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A resource that can be distributed to callers for executing Method resources that require an API key. API keys can be mapped to any Stage on any RestApi, which indicates that the callers with the API key can make requests to that stage.',
  ),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const StageKeySchema = v.pipe(
  v.partial(
    v.object({
      restApiId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The string identifier of the associated RestApi.')),
      ]),
      stageName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The stage name associated with the stage key.')),
      ]),
    }),
  ),
  v.description(
    'A reference to a unique stage identified in the format <code>{restApiId}/{stage}</code>.',
  ),
)

export type StageKey = v.InferOutput<typeof StageKeySchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const AuthorizerTypeSchema = v.pipe(
  v.picklist(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS']),
  v.description(
    'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
  ),
)

export type AuthorizerType = v.InferOutput<typeof AuthorizerTypeSchema>

export const ProviderARNSchema = v.string()

export type ProviderARN = v.InferOutput<typeof ProviderARNSchema>

export const ListOfARNsSchema = v.array(ProviderARNSchema)

export type ListOfARNs = v.InferOutput<typeof ListOfARNsSchema>

export const NullableIntegerSchema = v.pipe(v.number(), v.integer())

export type NullableInteger = v.InferOutput<typeof NullableIntegerSchema>

export const AuthorizerSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the authorizer resource.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the authorizer.')),
      ]),
      type: v.intersect([
        AuthorizerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
          ),
        ),
      ]),
      providerARNs: v.intersect([
        ListOfARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
          ),
        ),
      ]),
      authType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
          ),
        ),
      ]),
      authorizerUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
          ),
        ),
      ]),
      authorizerCredentials: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
          ),
        ),
      ]),
      identitySource: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth</code>, <code>method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional. ',
          ),
        ),
      ]),
      identityValidationExpression: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
          ),
        ),
      ]),
      authorizerResultTtlInSeconds: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents an authorization layer for methods. If enabled on a method, API Gateway will activate the authorizer when a client calls the method.',
  ),
)

export type Authorizer = v.InferOutput<typeof AuthorizerSchema>

export const BasePathMappingSchema = v.pipe(
  v.partial(
    v.object({
      basePath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base path name that callers of the API must provide as part of the URL after the domain name.',
          ),
        ),
      ]),
      restApiId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The string identifier of the associated RestApi.')),
      ]),
      stage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the associated stage.')),
      ]),
    }),
  ),
  v.description(
    'Represents the base path that callers of the API must provide as part of the URL after the domain name.',
  ),
)

export type BasePathMapping = v.InferOutput<typeof BasePathMappingSchema>

export const MethodSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      authorizationType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
          ),
        ),
      ]),
      apiKeyRequired: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the method requires a valid ApiKey.')),
      ]),
    }),
  ),
  v.description('Represents a summary of a Method resource, given a particular date and time.'),
)

export type MethodSnapshot = v.InferOutput<typeof MethodSnapshotSchema>

export const MapOfMethodSnapshotSchema = v.record(v.string(), MethodSnapshotSchema)

export type MapOfMethodSnapshot = v.InferOutput<typeof MapOfMethodSnapshotSchema>

export const PathToMapOfMethodSnapshotSchema = v.record(v.string(), MapOfMethodSnapshotSchema)

export type PathToMapOfMethodSnapshot = v.InferOutput<typeof PathToMapOfMethodSnapshotSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the deployment resource.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description for the deployment resource.')),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the deployment resource was created.'),
        ),
      ]),
      apiSummary: v.intersect([
        PathToMapOfMethodSnapshotSchema,
        v.pipe(
          v.any(),
          v.description(
            'A summary of the RestApi at the date and time that the deployment resource was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An immutable representation of a RestApi resource that can be called by users using Stages. A deployment must be associated with a Stage for it to be callable over the Internet.',
  ),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const DocumentationPartTypeSchema = v.picklist([
  'API',
  'AUTHORIZER',
  'MODEL',
  'RESOURCE',
  'METHOD',
  'PATH_PARAMETER',
  'QUERY_PARAMETER',
  'REQUEST_HEADER',
  'REQUEST_BODY',
  'RESPONSE',
  'RESPONSE_HEADER',
  'RESPONSE_BODY',
])

export type DocumentationPartType = v.InferOutput<typeof DocumentationPartTypeSchema>

export const DocumentationPartLocationStatusCodeSchema = v.pipe(
  v.string(),
  v.regex(/^([1-5]\d\d|\*|\s*)$/),
)

export type DocumentationPartLocationStatusCode = v.InferOutput<
  typeof DocumentationPartLocationStatusCodeSchema
>

export const DocumentationPartLocationSchema = v.pipe(
  v.object({
    type: v.intersect([
      DocumentationPartTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
        ),
      ),
    ]),
    path: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
          ),
        ),
      ]),
    ),
    method: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
          ),
        ),
      ]),
    ),
    statusCode: v.optional(
      v.intersect([
        DocumentationPartLocationStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
          ),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the target API entity to which the documentation applies.'),
)

export type DocumentationPartLocation = v.InferOutput<typeof DocumentationPartLocationSchema>

export const DocumentationPartSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DocumentationPart identifier, generated by API Gateway when the <code>DocumentationPart</code> is created.',
          ),
        ),
      ]),
      location: v.intersect([
        DocumentationPartLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the API entity to which the documentation applies. Valid fields depend on the targeted API entity type. All the valid location fields are not required. If not explicitly specified, a valid location field is treated as a wildcard and associated documentation content may be inherited by matching entities, unless overridden.',
          ),
        ),
      ]),
      properties: v.pipe(
        v.any(),
        v.description(
          'A content map of API-specific key-value pairs describing the targeted API entity. The map must be encoded as a JSON string, e.g., <code>"{ \\"description\\": \\"The API does ...\\" }"</code>. Only OpenAPI-compliant documentation-related fields from the properties map are exported and, hence, published as part of the API entity definitions, while the original documentation parts are exported in a OpenAPI extension of <code>x-amazon-apigateway-documentation</code>.',
        ),
      ),
    }),
  ),
  v.description('A documentation part for a targeted API entity.'),
)

export type DocumentationPart = v.InferOutput<typeof DocumentationPartSchema>

export const DocumentationVersionSchema = v.pipe(
  v.partial(
    v.object({
      version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version identifier of the API documentation snapshot.')),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the API documentation snapshot is created.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the API documentation snapshot.')),
      ]),
    }),
  ),
  v.description('A snapshot of the documentation of an API.'),
)

export type DocumentationVersion = v.InferOutput<typeof DocumentationVersionSchema>

export const EndpointTypeSchema = v.pipe(
  v.picklist(['REGIONAL', 'EDGE', 'PRIVATE']),
  v.description(
    'The endpoint type. The valid values are <code>EDGE</code> for edge-optimized API setup, most suitable for mobile applications; <code>REGIONAL</code> for regional API endpoint setup, most suitable for calling from AWS Region; and <code>PRIVATE</code> for private APIs.',
  ),
)

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const ListOfEndpointTypeSchema = v.array(EndpointTypeSchema)

export type ListOfEndpointType = v.InferOutput<typeof ListOfEndpointTypeSchema>

export const EndpointConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      types: v.intersect([
        ListOfEndpointTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
          ),
        ),
      ]),
      vpcEndpointIds: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
  ),
)

export type EndpointConfiguration = v.InferOutput<typeof EndpointConfigurationSchema>

export const DomainNameStatusSchema = v.picklist([
  'AVAILABLE',
  'UPDATING',
  'PENDING',
  'PENDING_CERTIFICATE_REIMPORT',
  'PENDING_OWNERSHIP_VERIFICATION',
])

export type DomainNameStatus = v.InferOutput<typeof DomainNameStatusSchema>

export const SecurityPolicySchema = v.picklist(['TLS_1_0', 'TLS_1_2'])

export type SecurityPolicy = v.InferOutput<typeof SecurityPolicySchema>

export const MutualTlsAuthenticationSchema = v.pipe(
  v.partial(
    v.object({
      truststoreUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
          ),
        ),
      ]),
      truststoreVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
          ),
        ),
      ]),
      truststoreWarnings: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of warnings that API Gateway returns while processing your truststore. Invalid certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able to access your API. To resolve warnings, upload a new truststore to S3, and then update you domain name to use the new version.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  ),
)

export type MutualTlsAuthentication = v.InferOutput<typeof MutualTlsAuthenticationSchema>

export const DomainNameSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom domain name as an API host name, for example, <code>my-api.example.com</code>.',
          ),
        ),
      ]),
      certificateName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the certificate that will be used by edge-optimized endpoint for this domain name.',
          ),
        ),
      ]),
      certificateArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          ),
        ),
      ]),
      certificateUploadDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
          ),
        ),
      ]),
      regionalDomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name associated with the regional endpoint for this custom domain name. You set up this association by adding a DNS record that points the custom domain name to this regional domain name. The regional domain name is returned by API Gateway when you create a regional endpoint.',
          ),
        ),
      ]),
      regionalHostedZoneId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The region-specific Amazon Route 53 Hosted Zone ID of the regional endpoint. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
          ),
        ),
      ]),
      regionalCertificateName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the certificate that will be used for validating the regional domain name.',
          ),
        ),
      ]),
      regionalCertificateArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reference to an AWS-managed certificate that will be used for validating the regional domain name. AWS Certificate Manager is the only supported source.',
          ),
        ),
      ]),
      distributionDomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name of the Amazon CloudFront distribution associated with this custom domain name for an edge-optimized endpoint. You set up this association when adding a DNS record pointing the custom domain name to this distribution name. For more information about CloudFront distributions, see the Amazon CloudFront documentation.',
          ),
        ),
      ]),
      distributionHostedZoneId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The region-agnostic Amazon Route 53 Hosted Zone ID of the edge-optimized endpoint. The valid value is <code>Z2FDTNDATAQYW2</code> for all the regions. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
          ),
        ),
      ]),
      endpointConfiguration: v.intersect([
        EndpointConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
          ),
        ),
      ]),
      domainNameStatus: v.intersect([
        DomainNameStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the DomainName migration. The valid values are <code>AVAILABLE</code> and <code>UPDATING</code>. If the status is <code>UPDATING</code>, the domain cannot be modified further until the existing operation is complete. If it is <code>AVAILABLE</code>, the domain can be updated.',
          ),
        ),
      ]),
      domainNameStatusMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional text message containing detailed information about status of the DomainName migration.',
          ),
        ),
      ]),
      securityPolicy: v.intersect([
        SecurityPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
      mutualTlsAuthentication: v.intersect([
        MutualTlsAuthenticationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
          ),
        ),
      ]),
      ownershipVerificationCertificateArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a custom domain name as a user-friendly host name of an API (RestApi).',
  ),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const ModelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the model resource.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the model. Must be an alphanumeric string.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the model.')),
      ]),
      schema: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model. Do not include "\\*/" characters in the description of any properties because such "\\*/" characters may be interpreted as the closing marker for comments in some languages, such as Java or JavaScript, causing the installation of your API\'s SDK generated by API Gateway to fail.',
          ),
        ),
      ]),
      contentType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The content-type for the model.')),
      ]),
    }),
  ),
  v.description("Represents the data structure of a method's request or response payload."),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const RequestValidatorSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of this RequestValidator.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this RequestValidator')),
      ]),
      validateRequestBody: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean flag to indicate whether to validate a request body according to the configured Model schema.',
          ),
        ),
      ]),
      validateRequestParameters: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean flag to indicate whether to validate request parameters (<code>true</code>) or not (<code>false</code>).',
          ),
        ),
      ]),
    }),
  ),
  v.description('A set of validation rules for incoming Method requests.'),
)

export type RequestValidator = v.InferOutput<typeof RequestValidatorSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const MapOfStringToBooleanSchema = v.record(v.string(), NullableBooleanSchema)

export type MapOfStringToBoolean = v.InferOutput<typeof MapOfStringToBooleanSchema>

export const StatusCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
  v.description('The status code.'),
)

export type StatusCode = v.InferOutput<typeof StatusCodeSchema>

export const MethodResponseSchema = v.pipe(
  v.partial(
    v.object({
      statusCode: v.intersect([
        StatusCodeSchema,
        v.pipe(v.any(), v.description("The method response's status code.")),
      ]),
      responseParameters: v.intersect([
        MapOfStringToBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header and the value specifies whether the associated method response header is required or not. The expression of the key must match the pattern <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. API Gateway passes certain integration response data to the method response headers specified here according to the mapping you prescribe in the API's IntegrationResponse. The integration response data that can be mapped include an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
          ),
        ),
      ]),
      responseModels: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Model resources used for the response's content-type. Response models are represented as a key/value map, with a content-type as the key and a Model name as the value.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a method response of a given HTTP status code returned to the client. The method response is passed from the back end through the associated integration response that can be transformed using a mapping template. ',
  ),
)

export type MethodResponse = v.InferOutput<typeof MethodResponseSchema>

export const MapOfMethodResponseSchema = v.record(v.string(), MethodResponseSchema)

export type MapOfMethodResponse = v.InferOutput<typeof MapOfMethodResponseSchema>

export const IntegrationTypeSchema = v.pipe(
  v.picklist(['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
  v.description(
    'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
  ),
)

export type IntegrationType = v.InferOutput<typeof IntegrationTypeSchema>

export const ConnectionTypeSchema = v.picklist(['INTERNET', 'VPC_LINK'])

export type ConnectionType = v.InferOutput<typeof ConnectionTypeSchema>

export const ContentHandlingStrategySchema = v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])

export type ContentHandlingStrategy = v.InferOutput<typeof ContentHandlingStrategySchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const IntegrationResponseSchema = v.pipe(
  v.partial(
    v.object({
      statusCode: v.intersect([
        StatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the status code that is used to map the integration response to an existing MethodResponse.',
          ),
        ),
      ]),
      selectionPattern: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the regular expression (regex) pattern used to choose an integration response based on the response from the back end. For example, if the success response returns nothing and the error response returns some string, you could use the <code>.+</code> regex to match error response. However, make sure that the error response does not contain any newline (<code>\\n</code>) character in such cases. If the back end is an AWS Lambda function, the AWS Lambda function error header is matched. For all other HTTP and AWS back ends, the HTTP status code is matched.',
          ),
        ),
      ]),
      responseParameters: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> is a valid and unique response header name and <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.',
          ),
        ),
      ]),
      responseTemplates: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the templates used to transform the integration response body. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          ),
        ),
      ]),
      contentHandling: v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents an integration response. The status code must map to an existing MethodResponse, and parameters and templates can be used to transform the back-end response.',
  ),
)

export type IntegrationResponse = v.InferOutput<typeof IntegrationResponseSchema>

export const MapOfIntegrationResponseSchema = v.record(v.string(), IntegrationResponseSchema)

export type MapOfIntegrationResponse = v.InferOutput<typeof MapOfIntegrationResponseSchema>

export const TlsConfigSchema = v.pipe(
  v.partial(
    v.object({
      insecureSkipVerification: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the TLS configuration for an integration.'),
)

export type TlsConfig = v.InferOutput<typeof TlsConfigSchema>

export const IntegrationSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        IntegrationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies an API method integration type. The valid value is one of the following:</p> <p>For the HTTP and HTTP proxy integrations, each integration can specify a protocol (<code>http/https</code>), port and path. Standard 80 and 443 ports are supported as well as custom ports above 1024. An HTTP or HTTP proxy integration with a <code>connectionType</code> of <code>VPC_LINK</code> is referred to as a private integration and uses a VpcLink to connect API Gateway to a network load balancer of a VPC.</p>',
          ),
        ),
      ]),
      httpMethod: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Specifies the integration's HTTP method type.")),
      ]),
      uri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies Uniform Resource Identifier (URI) of the integration endpoint.</p> <p>For <code>HTTP</code> or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api}</code>. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an AWS service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of GetObject, the uri can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code> </p>',
          ),
        ),
      ]),
      connectionType: v.intersect([
        ConnectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
          ),
        ),
      ]),
      connectionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the VpcLink used for the integration when <code>connectionType=VPC_LINK</code> and undefined, otherwise.',
          ),
        ),
      ]),
      credentials: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string <code>arn:aws:iam::\\*:user/\\*</code>. To use resource-based permissions on supported AWS services, specify null.",
          ),
        ),
      ]),
      requestParameters: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
          ),
        ),
      ]),
      requestTemplates: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
          ),
        ),
      ]),
      passthroughBehavior: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how the method request body of an unmapped content type will be passed through the integration request to the back end without transformation. A content type is unmapped if no mapping template is defined in the integration or the content type does not match any of the mapped content types, as specified in <code>requestTemplates</code>. The valid value is one of the following: <code>WHEN_NO_MATCH</code>: passes the method request body through the integration request to the back end without transformation when the method request content type does not match any content type associated with the mapping templates defined in the integration request. <code>WHEN_NO_TEMPLATES</code>: passes the method request body through the integration request to the back end without transformation when no mapping template is defined in the integration request. If a template is defined when this option is selected, the method request of an unmapped content-type will be rejected with an HTTP 415 Unsupported Media Type response. <code>NEVER</code>: rejects the method request with an HTTP 415 Unsupported Media Type response when either the method request content type does not match any content type associated with the mapping templates defined in the integration request or no mapping template is defined in the integration request.',
          ),
        ),
      ]),
      contentHandling: v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
          ),
        ),
      ]),
      timeoutInMillis: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
          ),
        ),
      ]),
      cacheNamespace: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
          ),
        ),
      ]),
      cacheKeyParameters: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          ),
        ),
      ]),
      integrationResponses: v.intersect([
        MapOfIntegrationResponseSchema,
        v.pipe(v.any(), v.description("Specifies the integration's responses.")),
      ]),
      tlsConfig: v.intersect([
        TlsConfigSchema,
        v.pipe(v.any(), v.description('Specifies the TLS configuration for an integration.')),
      ]),
    }),
  ),
  v.description('Represents an HTTP, HTTP_PROXY, AWS, AWS_PROXY, or Mock integration.'),
)

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const MethodSchema = v.pipe(
  v.partial(
    v.object({
      httpMethod: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The method's HTTP verb.")),
      ]),
      authorizationType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
          ),
        ),
      ]),
      authorizerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of an Authorizer to use on this method. The <code>authorizationType</code> must be <code>CUSTOM</code>.',
          ),
        ),
      ]),
      apiKeyRequired: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean flag specifying whether a valid ApiKey is required to invoke this method.',
          ),
        ),
      ]),
      requestValidatorId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of a RequestValidator for request validation.'),
        ),
      ]),
      operationName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
          ),
        ),
      ]),
      requestParameters: v.intersect([
        MapOfStringToBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key is a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or templates.',
          ),
        ),
      ]),
      requestModels: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying data schemas, represented by Model resources, (as the mapped value) of the request payloads of given content types (as the mapping key).',
          ),
        ),
      ]),
      methodResponses: v.intersect([
        MapOfMethodResponseSchema,
        v.pipe(
          v.any(),
          v.description('Gets a method response associated with a given HTTP status code. '),
        ),
      ]),
      methodIntegration: v.intersect([
        IntegrationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Gets the method's integration responsible for passing the client-submitted request to the back end and performing necessary transformations to make the request compliant with the back end.",
          ),
        ),
      ]),
      authorizationScopes: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Represents a client-facing interface by which the client calls the API to access back-end resources. A Method resource is integrated with an Integration resource. Both consist of a request and one or more responses. The method request takes the client input that is passed to the back end through the integration request. A method response returns the output from the back end to the client through an integration response. A method request is embodied in a Method resource, whereas an integration request is embodied in an Integration resource. On the other hand, a method response is represented by a MethodResponse resource, whereas an integration response is represented by an IntegrationResponse resource. ',
  ),
)

export type Method = v.InferOutput<typeof MethodSchema>

export const MapOfMethodSchema = v.record(v.string(), MethodSchema)

export type MapOfMethod = v.InferOutput<typeof MapOfMethodSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([StringSchema, v.pipe(v.any(), v.description("The resource's identifier."))]),
      parentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The parent resource's identifier.")),
      ]),
      pathPart: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The last path segment for this resource.')),
      ]),
      path: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The full path for this resource.')),
      ]),
      resourceMethods: v.intersect([
        MapOfMethodSchema,
        v.pipe(v.any(), v.description("Gets an API resource's method of a given HTTP verb.")),
      ]),
    }),
  ),
  v.description('Represents an API resource.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ApiKeySourceTypeSchema = v.picklist(['HEADER', 'AUTHORIZER'])

export type ApiKeySourceType = v.InferOutput<typeof ApiKeySourceTypeSchema>

export const RestApiSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The API's identifier. This identifier is unique across all of your APIs in API Gateway.",
          ),
        ),
      ]),
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description("The API's name."))]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The API's description.")),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the API was created.')),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A version identifier for the API.')),
      ]),
      warnings: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The warning messages reported when <code>failonwarnings</code> is turned on during API import.',
          ),
        ),
      ]),
      binaryMediaTypes: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
          ),
        ),
      ]),
      minimumCompressionSize: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
          ),
        ),
      ]),
      apiKeySource: v.intersect([
        ApiKeySourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
          ),
        ),
      ]),
      endpointConfiguration: v.intersect([
        EndpointConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
          ),
        ),
      ]),
      policy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
      disableExecuteApiEndpoint: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a REST API.'),
)

export type RestApi = v.InferOutput<typeof RestApiSchema>

export const CacheClusterSizeSchema = v.pipe(
  v.picklist(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237']),
  v.description('Returns the size of the CacheCluster.'),
)

export type CacheClusterSize = v.InferOutput<typeof CacheClusterSizeSchema>

export const CacheClusterStatusSchema = v.pipe(
  v.picklist([
    'CREATE_IN_PROGRESS',
    'AVAILABLE',
    'DELETE_IN_PROGRESS',
    'NOT_AVAILABLE',
    'FLUSH_IN_PROGRESS',
  ]),
  v.description('Returns the status of the CacheCluster.'),
)

export type CacheClusterStatus = v.InferOutput<typeof CacheClusterStatusSchema>

export const UnauthorizedCacheControlHeaderStrategySchema = v.picklist([
  'FAIL_WITH_403',
  'SUCCEED_WITH_RESPONSE_HEADER',
  'SUCCEED_WITHOUT_RESPONSE_HEADER',
])

export type UnauthorizedCacheControlHeaderStrategy = v.InferOutput<
  typeof UnauthorizedCacheControlHeaderStrategySchema
>

export const MethodSettingSchema = v.pipe(
  v.partial(
    v.object({
      metricsEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether Amazon CloudWatch metrics are enabled for this method. The PATCH path for this setting is <code>/{method_setting_key}/metrics/enabled</code>, and the value is a Boolean.',
          ),
        ),
      ]),
      loggingLevel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the logging level for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/loglevel</code>, and the available levels are <code>OFF</code>, <code>ERROR</code>, and <code>INFO</code>. Choose <code>ERROR</code> to write only error-level entries to CloudWatch Logs, or choose <code>INFO</code> to include all <code>ERROR</code> events as well as extra informational events.',
          ),
        ),
      ]),
      dataTraceEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether data trace logging is enabled for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/dataTrace</code>, and the value is a Boolean.',
          ),
        ),
      ]),
      throttlingBurstLimit: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the throttling burst limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/burstLimit</code>, and the value is an integer.',
          ),
        ),
      ]),
      throttlingRateLimit: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the throttling rate limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/rateLimit</code>, and the value is a double.',
          ),
        ),
      ]),
      cachingEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether responses should be cached and returned for requests. A cache cluster must be enabled on the stage for responses to be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/enabled</code>, and the value is a Boolean.',
          ),
        ),
      ]),
      cacheTtlInSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the longer the response will be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/ttlInSeconds</code>, and the value is an integer.',
          ),
        ),
      ]),
      cacheDataEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the cached responses are encrypted. The PATCH path for this setting is <code>/{method_setting_key}/caching/dataEncrypted</code>, and the value is a Boolean.',
          ),
        ),
      ]),
      requireAuthorizationForCacheControl: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether authorization is required for a cache invalidation request. The PATCH path for this setting is <code>/{method_setting_key}/caching/requireAuthorizationForCacheControl</code>, and the value is a Boolean.',
          ),
        ),
      ]),
      unauthorizedCacheControlHeaderStrategy: v.intersect([
        UnauthorizedCacheControlHeaderStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how to handle unauthorized requests for cache invalidation. The PATCH path for this setting is <code>/{method_setting_key}/caching/unauthorizedCacheControlHeaderStrategy</code>, and the available values are <code>FAIL_WITH_403</code>, <code>SUCCEED_WITH_RESPONSE_HEADER</code>, <code>SUCCEED_WITHOUT_RESPONSE_HEADER</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the method setting properties.'),
)

export type MethodSetting = v.InferOutput<typeof MethodSettingSchema>

export const MapOfMethodSettingsSchema = v.record(v.string(), MethodSettingSchema)

export type MapOfMethodSettings = v.InferOutput<typeof MapOfMethodSettingsSchema>

export const AccessLogSettingsSchema = v.pipe(
  v.partial(
    v.object({
      format: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least <code>$context.requestId</code>.',
          ),
        ),
      ]),
      destinationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with <code>amazon-apigateway-</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Access log settings, including the access log format and access log destination ARN.',
  ),
)

export type AccessLogSettings = v.InferOutput<typeof AccessLogSettingsSchema>

export const CanarySettingsSchema = v.pipe(
  v.partial(
    v.object({
      percentTraffic: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The percent (0-100) of traffic diverted to a canary deployment.'),
        ),
      ]),
      deploymentId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the canary deployment.')),
      ]),
      stageVariableOverrides: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
          ),
        ),
      ]),
      useStageCache: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration settings of a canary deployment.'),
)

export type CanarySettings = v.InferOutput<typeof CanarySettingsSchema>

export const StageSchema = v.pipe(
  v.partial(
    v.object({
      deploymentId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the Deployment that the stage points to.'),
        ),
      ]),
      clientCertificateId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of a client certificate for an API stage.')),
      ]),
      stageName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stage is the first path segment in the Uniform Resource Identifier (URI) of a call to API Gateway. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The stage's description.")),
      ]),
      cacheClusterEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether a cache cluster is enabled for the stage.'),
        ),
      ]),
      cacheClusterSize: v.intersect([
        CacheClusterSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
          ),
        ),
      ]),
      cacheClusterStatus: v.intersect([
        CacheClusterStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the cache cluster for the stage, if enabled.'),
        ),
      ]),
      methodSettings: v.intersect([
        MapOfMethodSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that defines the method settings for a Stage resource. Keys (designated as <code>/{method_setting_key</code> below) are method paths defined as <code>{resource_path}/{http_method}</code> for an individual method override, or <code>/\\*/\\*</code> for overriding all methods in the stage. ',
          ),
        ),
      ]),
      variables: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that defines the stage variables for a Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          ),
        ),
      ]),
      documentationVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the associated API documentation.')),
      ]),
      accessLogSettings: v.intersect([
        AccessLogSettingsSchema,
        v.pipe(v.any(), v.description('Settings for logging access in this stage.')),
      ]),
      canarySettings: v.intersect([
        CanarySettingsSchema,
        v.pipe(v.any(), v.description('Settings for the canary deployment in this stage.')),
      ]),
      tracingEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether active tracing with X-ray is enabled for the Stage.'),
        ),
      ]),
      webAclArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the WebAcl associated with the Stage.')),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the stage was created.')),
      ]),
      lastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the stage last updated.')),
      ]),
    }),
  ),
  v.description(
    'Represents a unique identifier for a version of a deployed RestApi that is callable by users.',
  ),
)

export type Stage = v.InferOutput<typeof StageSchema>

export const ThrottleSettingsSchema = v.pipe(
  v.partial(
    v.object({
      burstLimit: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
          ),
        ),
      ]),
      rateLimit: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The API target request rate limit.')),
      ]),
    }),
  ),
  v.description(' The API request rate limits.'),
)

export type ThrottleSettings = v.InferOutput<typeof ThrottleSettingsSchema>

export const MapOfApiStageThrottleSettingsSchema = v.record(v.string(), ThrottleSettingsSchema)

export type MapOfApiStageThrottleSettings = v.InferOutput<
  typeof MapOfApiStageThrottleSettingsSchema
>

export const ApiStageSchema = v.pipe(
  v.partial(
    v.object({
      apiId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('API Id of the associated API stage in a usage plan.')),
      ]),
      stage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('API stage name of the associated API stage in a usage plan.'),
        ),
      ]),
      throttle: v.intersect([
        MapOfApiStageThrottleSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Map containing method level throttling information for API stage in a usage plan.',
          ),
        ),
      ]),
    }),
  ),
  v.description('API stage name of the associated API stage in a usage plan.'),
)

export type ApiStage = v.InferOutput<typeof ApiStageSchema>

export const ListOfApiStageSchema = v.array(ApiStageSchema)

export type ListOfApiStage = v.InferOutput<typeof ListOfApiStageSchema>

export const QuotaPeriodTypeSchema = v.picklist(['DAY', 'WEEK', 'MONTH'])

export type QuotaPeriodType = v.InferOutput<typeof QuotaPeriodTypeSchema>

export const QuotaSettingsSchema = v.pipe(
  v.partial(
    v.object({
      limit: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target maximum number of requests that can be made in a given time period.',
          ),
        ),
      ]),
      offset: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of requests subtracted from the given limit in the initial time period.',
          ),
        ),
      ]),
      period: v.intersect([
        QuotaPeriodTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
          ),
        ),
      ]),
    }),
  ),
  v.description('Quotas configured for a usage plan.'),
)

export type QuotaSettings = v.InferOutput<typeof QuotaSettingsSchema>

export const UsagePlanSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of a UsagePlan resource.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of a usage plan.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of a usage plan.')),
      ]),
      apiStages: v.intersect([
        ListOfApiStageSchema,
        v.pipe(v.any(), v.description('The associated API stages of a usage plan.')),
      ]),
      throttle: v.intersect([
        ThrottleSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map containing method level throttling information for API stage in a usage plan.',
          ),
        ),
      ]),
      quota: v.intersect([
        QuotaSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target maximum number of permitted requests per a given unit time interval.',
          ),
        ),
      ]),
      productCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Markeplace product identifier to associate with the usage plan as a SaaS product on AWS Marketplace.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a usage plan used to specify who can assess associated API stages. Optionally, target request rate and quota limits can be set. In some cases clients can exceed the targets that you set. Don’t rely on usage plans to control costs. Consider using <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html">Amazon Web Services Budgets</a> to monitor costs and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF</a> to manage API requests.',
  ),
)

export type UsagePlan = v.InferOutput<typeof UsagePlanSchema>

export const UsagePlanKeySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Id of a usage plan key.')),
      ]),
      type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of a usage plan key. Currently, the valid key type is <code>API_KEY</code>.',
          ),
        ),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of a usage plan key.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of a usage plan key.')),
      ]),
    }),
  ),
  v.description('Represents a usage plan key to identify a plan customer.'),
)

export type UsagePlanKey = v.InferOutput<typeof UsagePlanKeySchema>

export const VpcLinkStatusSchema = v.picklist(['AVAILABLE', 'PENDING', 'DELETING', 'FAILED'])

export type VpcLinkStatus = v.InferOutput<typeof VpcLinkStatusSchema>

export const VpcLinkSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the VpcLink. It is used in an Integration to reference this VpcLink.',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name used to label and identify the VPC link.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the VPC link.')),
      ]),
      targetArns: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
          ),
        ),
      ]),
      status: v.intersect([
        VpcLinkStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the VPC link. The valid values are <code>AVAILABLE</code>, <code>PENDING</code>, <code>DELETING</code>, or <code>FAILED</code>. Deploying an API will wait if the status is <code>PENDING</code> and will fail if the status is <code>DELETING</code>. ',
          ),
        ),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description about the VPC link status.')),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An API Gateway VPC link for a RestApi to access resources in an Amazon Virtual Private Cloud (VPC).',
  ),
)

export type VpcLink = v.InferOutput<typeof VpcLinkSchema>

export const ClientCertificateSchema = v.pipe(
  v.partial(
    v.object({
      clientCertificateId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the client certificate.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the client certificate.')),
      ]),
      pemEncodedCertificate: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The PEM-encoded public key of the client certificate, which can be used to configure certificate authentication in the integration endpoint .',
          ),
        ),
      ]),
      createdDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the client certificate was created.')),
      ]),
      expirationDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the client certificate will expire.')),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a client certificate used to configure client-side SSL authentication while sending requests to the integration endpoint.',
  ),
)

export type ClientCertificate = v.InferOutput<typeof ClientCertificateSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      cloudwatchRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of an Amazon CloudWatch role for the current Account. '),
        ),
      ]),
      throttleSettings: v.intersect([
        ThrottleSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the API request limits configured for the current Account.'),
        ),
      ]),
      features: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of features supported for the account. When usage plans are enabled, the features list will include an entry of <code>"UsagePlans"</code>.',
          ),
        ),
      ]),
      apiKeyVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the API keys used for the account.')),
      ]),
    }),
  ),
  v.description('Represents an AWS account that is associated with API Gateway.'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const ListOfApiKeySchema = v.array(ApiKeySchema)

export type ListOfApiKey = v.InferOutput<typeof ListOfApiKeySchema>

export const ApiKeysSchema = v.pipe(
  v.partial(
    v.object({
      warnings: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of warning messages logged during the import of API keys when the <code>failOnWarnings</code> option is set to true.',
          ),
        ),
      ]),
      position: StringSchema,
      items: v.intersect([
        ListOfApiKeySchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of API keys as represented by an ApiKeys resource.'),
)

export type ApiKeys = v.InferOutput<typeof ApiKeysSchema>

export const ListOfAuthorizerSchema = v.array(AuthorizerSchema)

export type ListOfAuthorizer = v.InferOutput<typeof ListOfAuthorizerSchema>

export const AuthorizersSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfAuthorizerSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of Authorizer resources.'),
)

export type Authorizers = v.InferOutput<typeof AuthorizersSchema>

export const ListOfBasePathMappingSchema = v.array(BasePathMappingSchema)

export type ListOfBasePathMapping = v.InferOutput<typeof ListOfBasePathMappingSchema>

export const BasePathMappingsSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfBasePathMappingSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of BasePathMapping resources.'),
)

export type BasePathMappings = v.InferOutput<typeof BasePathMappingsSchema>

export const ListOfClientCertificateSchema = v.array(ClientCertificateSchema)

export type ListOfClientCertificate = v.InferOutput<typeof ListOfClientCertificateSchema>

export const ClientCertificatesSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfClientCertificateSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of ClientCertificate resources.'),
)

export type ClientCertificates = v.InferOutput<typeof ClientCertificatesSchema>

export const ListOfDeploymentSchema = v.array(DeploymentSchema)

export type ListOfDeployment = v.InferOutput<typeof ListOfDeploymentSchema>

export const DeploymentsSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfDeploymentSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description(
    'Represents a collection resource that contains zero or more references to your existing deployments, and links that guide you on how to interact with your collection. The collection offers a paginated view of the contained deployments.',
  ),
)

export type Deployments = v.InferOutput<typeof DeploymentsSchema>

export const ListOfDocumentationPartSchema = v.array(DocumentationPartSchema)

export type ListOfDocumentationPart = v.InferOutput<typeof ListOfDocumentationPartSchema>

export const DocumentationPartsSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfDocumentationPartSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('The collection of documentation parts of an API.'),
)

export type DocumentationParts = v.InferOutput<typeof DocumentationPartsSchema>

export const ListOfDocumentationVersionSchema = v.array(DocumentationVersionSchema)

export type ListOfDocumentationVersion = v.InferOutput<typeof ListOfDocumentationVersionSchema>

export const DocumentationVersionsSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfDocumentationVersionSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('The collection of documentation snapshots of an API. '),
)

export type DocumentationVersions = v.InferOutput<typeof DocumentationVersionsSchema>

export const ListOfDomainNameSchema = v.array(DomainNameSchema)

export type ListOfDomainName = v.InferOutput<typeof ListOfDomainNameSchema>

export const DomainNamesSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfDomainNameSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of DomainName resources.'),
)

export type DomainNames = v.InferOutput<typeof DomainNamesSchema>

export const BlobSchema = v.string()

export type Blob = v.InferOutput<typeof BlobSchema>

export const ExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      body: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description('The binary blob response to GetExport, which contains the export.'),
        ),
      ]),
    }),
  ),
  v.description('The binary blob response to GetExport, which contains the generated SDK.'),
)

export type ExportResponse = v.InferOutput<typeof ExportResponseSchema>

export const GatewayResponseTypeSchema = v.picklist([
  'DEFAULT_4XX',
  'DEFAULT_5XX',
  'RESOURCE_NOT_FOUND',
  'UNAUTHORIZED',
  'INVALID_API_KEY',
  'ACCESS_DENIED',
  'AUTHORIZER_FAILURE',
  'AUTHORIZER_CONFIGURATION_ERROR',
  'INVALID_SIGNATURE',
  'EXPIRED_TOKEN',
  'MISSING_AUTHENTICATION_TOKEN',
  'INTEGRATION_FAILURE',
  'INTEGRATION_TIMEOUT',
  'API_CONFIGURATION_ERROR',
  'UNSUPPORTED_MEDIA_TYPE',
  'BAD_REQUEST_PARAMETERS',
  'BAD_REQUEST_BODY',
  'REQUEST_TOO_LARGE',
  'THROTTLED',
  'QUOTA_EXCEEDED',
  'WAF_FILTERED',
])

export type GatewayResponseType = v.InferOutput<typeof GatewayResponseTypeSchema>

export const GatewayResponseSchema = v.pipe(
  v.partial(
    v.object({
      responseType: v.intersect([
        GatewayResponseTypeSchema,
        v.pipe(v.any(), v.description('The response type of the associated GatewayResponse.')),
      ]),
      statusCode: v.intersect([
        StatusCodeSchema,
        v.pipe(v.any(), v.description('The HTTP status code for this GatewayResponse.')),
      ]),
      responseParameters: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
          ),
        ),
      ]),
      responseTemplates: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
          ),
        ),
      ]),
      defaultResponse: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean flag to indicate whether this GatewayResponse is the default gateway response (<code>true</code>) or not (<code>false</code>). A default gateway response is one generated by API Gateway without any customization by an API developer. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A gateway response of a given response type and status code, with optional response parameters and mapping templates.',
  ),
)

export type GatewayResponse = v.InferOutput<typeof GatewayResponseSchema>

export const ListOfGatewayResponseSchema = v.array(GatewayResponseSchema)

export type ListOfGatewayResponse = v.InferOutput<typeof ListOfGatewayResponseSchema>

export const GatewayResponsesSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfGatewayResponseSchema,
        v.pipe(
          v.any(),
          v.description('Returns the entire collection, because of no pagination support.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The collection of the GatewayResponse instances of a RestApi as a <code>responseType</code>-to-GatewayResponse object map of key-value pairs. As such, pagination is not supported for querying this collection.',
  ),
)

export type GatewayResponses = v.InferOutput<typeof GatewayResponsesSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Apache Velocity Template Language (VTL) template content used for the template resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a mapping template used to transform a payload.'),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const ListOfModelSchema = v.array(ModelSchema)

export type ListOfModel = v.InferOutput<typeof ListOfModelSchema>

export const ModelsSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfModelSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of Model resources.'),
)

export type Models = v.InferOutput<typeof ModelsSchema>

export const ListOfRequestValidatorSchema = v.array(RequestValidatorSchema)

export type ListOfRequestValidator = v.InferOutput<typeof ListOfRequestValidatorSchema>

export const RequestValidatorsSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfRequestValidatorSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('A collection of RequestValidator resources of a given RestApi.'),
)

export type RequestValidators = v.InferOutput<typeof RequestValidatorsSchema>

export const ListOfResourceSchema = v.array(ResourceSchema)

export type ListOfResource = v.InferOutput<typeof ListOfResourceSchema>

export const ResourcesSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfResourceSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of Resource resources.'),
)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const ListOfRestApiSchema = v.array(RestApiSchema)

export type ListOfRestApi = v.InferOutput<typeof ListOfRestApiSchema>

export const RestApisSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfRestApiSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description(
    'Contains references to your APIs and links that guide you in how to interact with your collection. A collection offers a paginated view of your APIs.',
  ),
)

export type RestApis = v.InferOutput<typeof RestApisSchema>

export const SdkResponseSchema = v.pipe(
  v.partial(
    v.object({
      body: v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description('The binary blob response to GetSdk, which contains the generated SDK.'),
        ),
      ]),
    }),
  ),
  v.description('The binary blob response to GetSdk, which contains the generated SDK.'),
)

export type SdkResponse = v.InferOutput<typeof SdkResponseSchema>

export const SdkConfigurationPropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of a an SdkType configuration property.')),
      ]),
      friendlyName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user-friendly name of an SdkType configuration property.'),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of an SdkType configuration property.')),
      ]),
      required: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean flag of an SdkType configuration property to indicate if the associated SDK configuration property is required (<code>true</code>) or not (<code>false</code>).',
          ),
        ),
      ]),
      defaultValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default value of an SdkType configuration property.')),
      ]),
    }),
  ),
  v.description('A configuration property of an SDK type.'),
)

export type SdkConfigurationProperty = v.InferOutput<typeof SdkConfigurationPropertySchema>

export const ListOfSdkConfigurationPropertySchema = v.array(SdkConfigurationPropertySchema)

export type ListOfSdkConfigurationProperty = v.InferOutput<
  typeof ListOfSdkConfigurationPropertySchema
>

export const SdkTypeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of an SdkType instance.')),
      ]),
      friendlyName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user-friendly name of an SdkType instance.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of an SdkType.')),
      ]),
      configurationProperties: v.intersect([
        ListOfSdkConfigurationPropertySchema,
        v.pipe(v.any(), v.description('A list of configuration properties of an SdkType.')),
      ]),
    }),
  ),
  v.description('A type of SDK that API Gateway can generate.'),
)

export type SdkType = v.InferOutput<typeof SdkTypeSchema>

export const ListOfSdkTypeSchema = v.array(SdkTypeSchema)

export type ListOfSdkType = v.InferOutput<typeof ListOfSdkTypeSchema>

export const SdkTypesSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfSdkTypeSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('The collection of SdkType instances.'),
)

export type SdkTypes = v.InferOutput<typeof SdkTypesSchema>

export const ListOfStageSchema = v.array(StageSchema)

export type ListOfStage = v.InferOutput<typeof ListOfStageSchema>

export const StagesSchema = v.pipe(
  v.partial(
    v.object({
      item: v.intersect([
        ListOfStageSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('A list of Stage resources that are associated with the ApiKey resource.'),
)

export type Stages = v.InferOutput<typeof StagesSchema>

export const TagsSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of tags. Each tag element is associated with a given resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The collection of tags. Each tag element is associated with a given resource.'),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ListOfLongSchema = v.array(LongSchema)

export type ListOfLong = v.InferOutput<typeof ListOfLongSchema>

export const ListOfUsageSchema = v.array(ListOfLongSchema)

export type ListOfUsage = v.InferOutput<typeof ListOfUsageSchema>

export const MapOfKeyUsagesSchema = v.record(v.string(), ListOfUsageSchema)

export type MapOfKeyUsages = v.InferOutput<typeof MapOfKeyUsagesSchema>

export const UsageSchema = v.pipe(
  v.partial(
    v.object({
      usagePlanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The plan Id associated with this usage data.')),
      ]),
      startDate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The starting date of the usage data.')),
      ]),
      endDate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ending date of the usage data.')),
      ]),
      position: StringSchema,
      items: v.intersect([
        MapOfKeyUsagesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The usage data, as daily logs of used and remaining quotas, over the specified time interval indexed over the API keys in a usage plan. For example, <code>{..., "values" : { "{api_key}" : [ [0, 100], [10, 90], [100, 10]]}</code>, where <code>{api_key}</code> stands for an API key value and the daily log entry is of the format <code>[used quota, remaining quota]</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the usage data of a usage plan.'),
)

export type Usage = v.InferOutput<typeof UsageSchema>

export const ListOfUsagePlanKeySchema = v.array(UsagePlanKeySchema)

export type ListOfUsagePlanKey = v.InferOutput<typeof ListOfUsagePlanKeySchema>

export const UsagePlanKeysSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfUsagePlanKeySchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description(
    'Represents the collection of usage plan keys added to usage plans for the associated API keys and, possibly, other types of keys.',
  ),
)

export type UsagePlanKeys = v.InferOutput<typeof UsagePlanKeysSchema>

export const ListOfUsagePlanSchema = v.array(UsagePlanSchema)

export type ListOfUsagePlan = v.InferOutput<typeof ListOfUsagePlanSchema>

export const UsagePlansSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfUsagePlanSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description('Represents a collection of usage plans for an AWS account.'),
)

export type UsagePlans = v.InferOutput<typeof UsagePlansSchema>

export const ListOfVpcLinkSchema = v.array(VpcLinkSchema)

export type ListOfVpcLink = v.InferOutput<typeof ListOfVpcLinkSchema>

export const VpcLinksSchema = v.pipe(
  v.partial(
    v.object({
      position: StringSchema,
      items: v.intersect([
        ListOfVpcLinkSchema,
        v.pipe(v.any(), v.description('The current page of elements from this collection.')),
      ]),
    }),
  ),
  v.description("The collection of VPC links under the caller's account in a region."),
)

export type VpcLinks = v.InferOutput<typeof VpcLinksSchema>

export const ApiKeyIdsSchema = v.pipe(
  v.partial(
    v.object({
      ids: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of all the ApiKey identifiers.')),
      ]),
      warnings: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of warning messages.')),
      ]),
    }),
  ),
  v.description('The identifier of an ApiKey used in a UsagePlan.'),
)

export type ApiKeyIds = v.InferOutput<typeof ApiKeyIdsSchema>

export const DocumentationPartIdsSchema = v.pipe(
  v.partial(
    v.object({
      ids: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of the returned documentation part identifiers.')),
      ]),
      warnings: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of warning messages reported during import of documentation parts.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A collection of the imported DocumentationPart identifiers.'),
)

export type DocumentationPartIds = v.InferOutput<typeof DocumentationPartIdsSchema>

export const MapOfStringToListSchema = v.record(v.string(), ListOfStringSchema)

export type MapOfStringToList = v.InferOutput<typeof MapOfStringToListSchema>

export const TestInvokeAuthorizerResponseSchema = v.pipe(
  v.partial(
    v.object({
      clientStatus: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP status code that the client would have received. Value is 0 if the authorizer succeeded.',
          ),
        ),
      ]),
      log: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The API Gateway execution log for the test authorizer request.'),
        ),
      ]),
      latency: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The execution latency of the test authorizer request.')),
      ]),
      principalId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The principal identity returned by the Authorizer')),
      ]),
      policy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The JSON policy document returned by the Authorizer')),
      ]),
      authorization: v.intersect([
        MapOfStringToListSchema,
        v.pipe(v.any(), v.description('The authorization response.')),
      ]),
      claims: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The open identity claims, with any supported custom attributes, returned from the Cognito Your User Pool configured for the API.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the response of the test invoke request for a custom Authorizer'),
)

export type TestInvokeAuthorizerResponse = v.InferOutput<typeof TestInvokeAuthorizerResponseSchema>

export const TestInvokeMethodResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The HTTP status code.'))]),
      body: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The body of the HTTP response.')),
      ]),
      headers: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(v.any(), v.description('The headers of the HTTP response.')),
      ]),
      multiValueHeaders: v.intersect([
        MapOfStringToListSchema,
        v.pipe(
          v.any(),
          v.description('The headers of the HTTP response as a map from string to list of values.'),
        ),
      ]),
      log: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The API Gateway execution log for the test invoke request.'),
        ),
      ]),
      latency: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The execution latency of the test invoke request.')),
      ]),
    }),
  ),
  v.description('Represents the response of the test invoke request in the HTTP method.'),
)

export type TestInvokeMethodResponse = v.InferOutput<typeof TestInvokeMethodResponseSchema>

export const OpSchema = v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test'])

export type Op = v.InferOutput<typeof OpSchema>

export const PatchOperationSchema = v.pipe(
  v.partial(
    v.object({
      op: v.intersect([
        OpSchema,
        v.pipe(
          v.any(),
          v.description(
            'An update operation to be performed with this PATCH request. The valid value can be add, remove, replace or copy. Not all valid operations are supported for a given resource. Support of the operations depends on specific operational contexts. Attempts to apply an unsupported operation on a resource will return an error message..',
          ),
        ),
      ]),
      path: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The op operation\'s target, as identified by a JSON Pointer value that references a location within the targeted resource. For example, if the target resource has an updateable property of {"name":"value"}, the path for this property is /name. If the name property value is a JSON object (e.g., {"name": {"child/name": "child-value"}}), the path for the child/name property will be /name/child~1name. Any slash ("/") character appearing in path names must be escaped with "~1", as shown in the example above. Each op operation can have only one path associated with it.',
          ),
        ),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new target value of the update operation. It is applicable for the add or replace operation. When using AWS CLI to update a property of a JSON value, enclose the JSON object with a pair of single quotes in a Linux shell, e.g., \'{"a": ...}\'.',
          ),
        ),
      ]),
      from: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The copy update operation\'s source as identified by a JSON-Pointer value referencing the location within the targeted resource to copy the value from. For example, to promote a canary deployment, you copy the canary deployment ID to the affiliated deployment ID by calling a PATCH request on a Stage resource with "op":"copy", "from":"/canarySettings/deploymentId" and "path":"/deploymentId".',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
  ),
)

export type PatchOperation = v.InferOutput<typeof PatchOperationSchema>

export const ApiKeysFormatSchema = v.literal('csv')

export type ApiKeysFormat = v.InferOutput<typeof ApiKeysFormatSchema>

export const ListOfStageKeysSchema = v.array(StageKeySchema)

export type ListOfStageKeys = v.InferOutput<typeof ListOfStageKeysSchema>

export const CreateApiKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the ApiKey.'))]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the ApiKey.')),
      ]),
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the ApiKey can be used by callers.')),
      ]),
      generateDistinctId: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
          ),
        ),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies a value of the API key.')),
      ]),
      stageKeys: v.intersect([
        ListOfStageKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
          ),
        ),
      ]),
      customerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
          ),
        ),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to create an ApiKey resource.'),
)

export type CreateApiKeyRequest = v.InferOutput<typeof CreateApiKeyRequestSchema>

export const CreateAuthorizerRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the authorizer.')),
    ]),
    type: v.intersect([
      AuthorizerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
        ),
      ),
    ]),
    providerARNs: v.optional(
      v.intersect([
        ListOfARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
          ),
        ),
      ]),
    ),
    authType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
          ),
        ),
      ]),
    ),
    authorizerUri: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
          ),
        ),
      ]),
    ),
    authorizerCredentials: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
          ),
        ),
      ]),
    ),
    identitySource: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          ),
        ),
      ]),
    ),
    identityValidationExpression: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
          ),
        ),
      ]),
    ),
    authorizerResultTtlInSeconds: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Request to add a new Authorizer to an existing RestApi resource.'),
)

export type CreateAuthorizerRequest = v.InferOutput<typeof CreateAuthorizerRequestSchema>

export const CreateBasePathMappingRequestSchema = v.pipe(
  v.object({
    basePath: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
          ),
        ),
      ]),
    ),
    restApiId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The string identifier of the associated RestApi.')),
    ]),
    stage: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Requests API Gateway to create a new BasePathMapping resource.'),
)

export type CreateBasePathMappingRequest = v.InferOutput<typeof CreateBasePathMappingRequestSchema>

export const DeploymentCanarySettingsSchema = v.pipe(
  v.partial(
    v.object({
      percentTraffic: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The percentage (0.0-100.0) of traffic routed to the canary deployment.'),
        ),
      ]),
      stageVariableOverrides: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
          ),
        ),
      ]),
      useStageCache: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The input configuration for a canary deployment.'),
)

export type DeploymentCanarySettings = v.InferOutput<typeof DeploymentCanarySettingsSchema>

export const CreateDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      stageName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Stage resource for the Deployment resource to create.'),
        ),
      ]),
      stageDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the Stage resource for the Deployment resource to create.',
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description for the Deployment resource to create.')),
      ]),
      cacheClusterEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Enables a cache cluster for the Stage resource specified in the input.'),
        ),
      ]),
      cacheClusterSize: v.intersect([
        CacheClusterSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
          ),
        ),
      ]),
      variables: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          ),
        ),
      ]),
      canarySettings: v.intersect([
        DeploymentCanarySettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input configuration for the canary deployment when the deployment is a canary release deployment. ',
          ),
        ),
      ]),
      tracingEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether active tracing with X-ray is enabled for the Stage.'),
        ),
      ]),
    }),
  ),
  v.description('Requests API Gateway to create a Deployment resource.'),
)

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const CreateDocumentationPartRequestSchema = v.pipe(
  v.object({
    location: v.intersect([
      DocumentationPartLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the targeted API entity of the to-be-created documentation part.',
        ),
      ),
    ]),
    properties: v.pipe(
      v.any(),
      v.description(
        'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
      ),
    ),
  }),
  v.description('Creates a new documentation part of a given API.'),
)

export type CreateDocumentationPartRequest = v.InferOutput<
  typeof CreateDocumentationPartRequestSchema
>

export const CreateDocumentationVersionRequestSchema = v.pipe(
  v.object({
    documentationVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version identifier of the new snapshot.')),
    ]),
    stageName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The stage name to be associated with the new documentation snapshot.'),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description about the new documentation snapshot.')),
      ]),
    ),
  }),
  v.description('Creates a new documentation version of a given API.'),
)

export type CreateDocumentationVersionRequest = v.InferOutput<
  typeof CreateDocumentationVersionRequestSchema
>

export const MutualTlsAuthenticationInputSchema = v.pipe(
  v.partial(
    v.object({
      truststoreUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
          ),
        ),
      ]),
      truststoreVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  ),
)

export type MutualTlsAuthenticationInput = v.InferOutput<typeof MutualTlsAuthenticationInputSchema>

export const CreateDomainNameRequestSchema = v.pipe(
  v.object({
    domainName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the DomainName resource.')),
    ]),
    certificateName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
          ),
        ),
      ]),
    ),
    certificateBody: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
          ),
        ),
      ]),
    ),
    certificatePrivateKey: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
          ),
        ),
      ]),
    ),
    certificateChain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
          ),
        ),
      ]),
    ),
    certificateArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          ),
        ),
      ]),
    ),
    regionalCertificateName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
          ),
        ),
      ]),
    ),
    regionalCertificateArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          ),
        ),
      ]),
    ),
    endpointConfiguration: v.optional(
      v.intersect([
        EndpointConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      ]),
    ),
    securityPolicy: v.optional(
      v.intersect([
        SecurityPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
          ),
        ),
      ]),
    ),
    mutualTlsAuthentication: v.optional(MutualTlsAuthenticationInputSchema),
    ownershipVerificationCertificateArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A request to create a new domain name.'),
)

export type CreateDomainNameRequest = v.InferOutput<typeof CreateDomainNameRequestSchema>

export const CreateModelRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the model. Must be alphanumeric.')),
    ]),
    description: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The description of the model.'))]),
    ),
    schema: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
          ),
        ),
      ]),
    ),
    contentType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The content-type for the model.')),
    ]),
  }),
  v.description('Request to add a new Model to an existing RestApi resource.'),
)

export type CreateModelRequest = v.InferOutput<typeof CreateModelRequestSchema>

export const CreateRequestValidatorRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the to-be-created RequestValidator.')),
      ]),
      validateRequestBody: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
          ),
        ),
      ]),
      validateRequestParameters: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Creates a RequestValidator of a given RestApi.'),
)

export type CreateRequestValidatorRequest = v.InferOutput<
  typeof CreateRequestValidatorRequestSchema
>

export const CreateResourceRequestSchema = v.pipe(
  v.object({
    pathPart: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The last path segment for this resource.')),
    ]),
  }),
  v.description('Requests API Gateway to create a Resource resource.'),
)

export type CreateResourceRequest = v.InferOutput<typeof CreateResourceRequestSchema>

export const CreateRestApiRequestSchema = v.pipe(
  v.object({
    name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the RestApi.'))]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the RestApi.')),
      ]),
    ),
    version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A version identifier for the API.')),
      ]),
    ),
    cloneFrom: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the RestApi that you want to clone from.')),
      ]),
    ),
    binaryMediaTypes: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
          ),
        ),
      ]),
    ),
    minimumCompressionSize: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
          ),
        ),
      ]),
    ),
    apiKeySource: v.optional(
      v.intersect([
        ApiKeySourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
          ),
        ),
      ]),
    ),
    endpointConfiguration: v.optional(
      v.intersect([
        EndpointConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
          ),
        ),
      ]),
    ),
    policy: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      ]),
    ),
    disableExecuteApiEndpoint: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
          ),
        ),
      ]),
    ),
  }),
  v.description('The POST Request to add a new RestApi resource to your collection.'),
)

export type CreateRestApiRequest = v.InferOutput<typeof CreateRestApiRequestSchema>

export const CreateStageRequestSchema = v.pipe(
  v.object({
    stageName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
        ),
      ),
    ]),
    deploymentId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the Deployment resource for the Stage resource.'),
      ),
    ]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the Stage resource.')),
      ]),
    ),
    cacheClusterEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether cache clustering is enabled for the stage.')),
      ]),
    ),
    cacheClusterSize: v.optional(
      v.intersect([
        CacheClusterSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
          ),
        ),
      ]),
    ),
    variables: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          ),
        ),
      ]),
    ),
    documentationVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the associated API documentation.')),
      ]),
    ),
    canarySettings: v.optional(
      v.intersect([
        CanarySettingsSchema,
        v.pipe(v.any(), v.description('The canary deployment settings of this stage.')),
      ]),
    ),
    tracingEnabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether active tracing with X-ray is enabled for the Stage.'),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Requests API Gateway to create a Stage resource.'),
)

export type CreateStageRequest = v.InferOutput<typeof CreateStageRequestSchema>

export const CreateUsagePlanKeyRequestSchema = v.pipe(
  v.object({
    keyId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of a UsagePlanKey resource for a plan customer.'),
      ),
    ]),
    keyType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The type of a UsagePlanKey resource for a plan customer.')),
    ]),
  }),
  v.description(
    'The POST request to create a usage plan key for adding an existing API key to a usage plan.',
  ),
)

export type CreateUsagePlanKeyRequest = v.InferOutput<typeof CreateUsagePlanKeyRequestSchema>

export const CreateUsagePlanRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the usage plan.')),
    ]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the usage plan.')),
      ]),
    ),
    apiStages: v.optional(
      v.intersect([
        ListOfApiStageSchema,
        v.pipe(v.any(), v.description('The associated API stages of the usage plan.')),
      ]),
    ),
    throttle: v.optional(
      v.intersect([
        ThrottleSettingsSchema,
        v.pipe(v.any(), v.description('The throttling limits of the usage plan.')),
      ]),
    ),
    quota: v.optional(
      v.intersect([
        QuotaSettingsSchema,
        v.pipe(v.any(), v.description('The quota of the usage plan.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The POST request to create a usage plan with the name, description, throttle limits and quota limits, as well as the associated API stages, specified in the payload.',
  ),
)

export type CreateUsagePlanRequest = v.InferOutput<typeof CreateUsagePlanRequestSchema>

export const CreateVpcLinkRequestSchema = v.pipe(
  v.object({
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name used to label and identify the VPC link.')),
    ]),
    description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the VPC link.')),
      ]),
    ),
    targetArns: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
  ),
)

export type CreateVpcLinkRequest = v.InferOutput<typeof CreateVpcLinkRequestSchema>

export const DeleteApiKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete the ApiKey resource.'),
)

export type DeleteApiKeyRequest = v.InferOutput<typeof DeleteApiKeyRequestSchema>

export const DeleteAuthorizerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to delete an existing Authorizer resource.'),
)

export type DeleteAuthorizerRequest = v.InferOutput<typeof DeleteAuthorizerRequestSchema>

export const DeleteBasePathMappingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete the BasePathMapping resource.'),
)

export type DeleteBasePathMappingRequest = v.InferOutput<typeof DeleteBasePathMappingRequestSchema>

export const DeleteClientCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete the ClientCertificate resource.'),
)

export type DeleteClientCertificateRequest = v.InferOutput<
  typeof DeleteClientCertificateRequestSchema
>

export const DeleteDeploymentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests API Gateway to delete a Deployment resource.'),
)

export type DeleteDeploymentRequest = v.InferOutput<typeof DeleteDeploymentRequestSchema>

export const DeleteDocumentationPartRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes an existing documentation part of an API.'),
)

export type DeleteDocumentationPartRequest = v.InferOutput<
  typeof DeleteDocumentationPartRequestSchema
>

export const DeleteDocumentationVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes an existing documentation version of an API.'),
)

export type DeleteDocumentationVersionRequest = v.InferOutput<
  typeof DeleteDocumentationVersionRequestSchema
>

export const DeleteDomainNameRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete the DomainName resource.'),
)

export type DeleteDomainNameRequest = v.InferOutput<typeof DeleteDomainNameRequestSchema>

export const DeleteGatewayResponseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
  ),
)

export type DeleteGatewayResponseRequest = v.InferOutput<typeof DeleteGatewayResponseRequestSchema>

export const DeleteIntegrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents a delete integration request.'),
)

export type DeleteIntegrationRequest = v.InferOutput<typeof DeleteIntegrationRequestSchema>

export const DeleteIntegrationResponseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents a delete integration response request.'),
)

export type DeleteIntegrationResponseRequest = v.InferOutput<
  typeof DeleteIntegrationResponseRequestSchema
>

export const DeleteMethodRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to delete an existing Method resource.'),
)

export type DeleteMethodRequest = v.InferOutput<typeof DeleteMethodRequestSchema>

export const DeleteMethodResponseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete an existing MethodResponse resource.'),
)

export type DeleteMethodResponseRequest = v.InferOutput<typeof DeleteMethodResponseRequestSchema>

export const DeleteModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to delete an existing model in an existing RestApi resource.'),
)

export type DeleteModelRequest = v.InferOutput<typeof DeleteModelRequestSchema>

export const DeleteRequestValidatorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes a specified RequestValidator of a given RestApi.'),
)

export type DeleteRequestValidatorRequest = v.InferOutput<
  typeof DeleteRequestValidatorRequestSchema
>

export const DeleteResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to delete a Resource.'),
)

export type DeleteResourceRequest = v.InferOutput<typeof DeleteResourceRequestSchema>

export const DeleteRestApiRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to delete the specified API from your collection.'),
)

export type DeleteRestApiRequest = v.InferOutput<typeof DeleteRestApiRequestSchema>

export const DeleteStageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests API Gateway to delete a Stage resource.'),
)

export type DeleteStageRequest = v.InferOutput<typeof DeleteStageRequestSchema>

export const DeleteUsagePlanKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The DELETE request to delete a usage plan key and remove the underlying API key from the associated usage plan.',
  ),
)

export type DeleteUsagePlanKeyRequest = v.InferOutput<typeof DeleteUsagePlanKeyRequestSchema>

export const DeleteUsagePlanRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The DELETE request to delete a usage plan of a given plan Id.'),
)

export type DeleteUsagePlanRequest = v.InferOutput<typeof DeleteUsagePlanRequestSchema>

export const DeleteVpcLinkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes an existing VpcLink of a specified identifier.'),
)

export type DeleteVpcLinkRequest = v.InferOutput<typeof DeleteVpcLinkRequestSchema>

export const FlushStageAuthorizersCacheRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to flush authorizer cache entries on a specified stage.'),
)

export type FlushStageAuthorizersCacheRequest = v.InferOutput<
  typeof FlushStageAuthorizersCacheRequestSchema
>

export const FlushStageCacheRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Requests API Gateway to flush a stage's cache."),
)

export type FlushStageCacheRequest = v.InferOutput<typeof FlushStageCacheRequestSchema>

export const GenerateClientCertificateRequestSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the ClientCertificate.')),
      ]),
      tags: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to generate a ClientCertificate resource.'),
)

export type GenerateClientCertificateRequest = v.InferOutput<
  typeof GenerateClientCertificateRequestSchema
>

export const GetAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests API Gateway to get information about the current Account resource.'),
)

export type GetAccountRequest = v.InferOutput<typeof GetAccountRequestSchema>

export const GetApiKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about the current ApiKey resource.'),
)

export type GetApiKeyRequest = v.InferOutput<typeof GetApiKeyRequestSchema>

export const GetApiKeysRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about the current ApiKeys resource.'),
)

export type GetApiKeysRequest = v.InferOutput<typeof GetApiKeysRequestSchema>

export const GetAuthorizerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to describe an existing Authorizer resource.'),
)

export type GetAuthorizerRequest = v.InferOutput<typeof GetAuthorizerRequestSchema>

export const GetAuthorizersRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to describe an existing Authorizers resource.'),
)

export type GetAuthorizersRequest = v.InferOutput<typeof GetAuthorizersRequestSchema>

export const GetBasePathMappingRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to describe a BasePathMapping resource.'),
)

export type GetBasePathMappingRequest = v.InferOutput<typeof GetBasePathMappingRequestSchema>

export const GetBasePathMappingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about a collection of BasePathMapping resources.'),
)

export type GetBasePathMappingsRequest = v.InferOutput<typeof GetBasePathMappingsRequestSchema>

export const GetClientCertificateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about the current ClientCertificate resource.'),
)

export type GetClientCertificateRequest = v.InferOutput<typeof GetClientCertificateRequestSchema>

export const GetClientCertificatesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about a collection of ClientCertificate resources.'),
)

export type GetClientCertificatesRequest = v.InferOutput<typeof GetClientCertificatesRequestSchema>

export const GetDeploymentRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests API Gateway to get information about a Deployment resource.'),
)

export type GetDeploymentRequest = v.InferOutput<typeof GetDeploymentRequestSchema>

export const GetDeploymentsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests API Gateway to get information about a Deployments collection.'),
)

export type GetDeploymentsRequest = v.InferOutput<typeof GetDeploymentsRequestSchema>

export const GetDocumentationPartRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets a specified documentation part of a given API.'),
)

export type GetDocumentationPartRequest = v.InferOutput<typeof GetDocumentationPartRequestSchema>

export const LocationStatusTypeSchema = v.picklist(['DOCUMENTED', 'UNDOCUMENTED'])

export type LocationStatusType = v.InferOutput<typeof LocationStatusTypeSchema>

export const GetDocumentationPartsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Gets the documentation parts of an API. The result may be filtered by the type, name, or path of API entities (targets).',
  ),
)

export type GetDocumentationPartsRequest = v.InferOutput<typeof GetDocumentationPartsRequestSchema>

export const GetDocumentationVersionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets a documentation snapshot of an API.'),
)

export type GetDocumentationVersionRequest = v.InferOutput<
  typeof GetDocumentationVersionRequestSchema
>

export const GetDocumentationVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets the documentation versions of an API.'),
)

export type GetDocumentationVersionsRequest = v.InferOutput<
  typeof GetDocumentationVersionsRequestSchema
>

export const GetDomainNameRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to get the name of a DomainName resource.'),
)

export type GetDomainNameRequest = v.InferOutput<typeof GetDomainNameRequestSchema>

export const GetDomainNamesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to describe a collection of DomainName resources.'),
)

export type GetDomainNamesRequest = v.InferOutput<typeof GetDomainNamesRequestSchema>

export const GetExportRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request a new export of a RestApi for a particular Stage.'),
)

export type GetExportRequest = v.InferOutput<typeof GetExportRequestSchema>

export const GetGatewayResponseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets a GatewayResponse of a specified response type on the given RestApi.'),
)

export type GetGatewayResponseRequest = v.InferOutput<typeof GetGatewayResponseRequestSchema>

export const GetGatewayResponsesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
  ),
)

export type GetGatewayResponsesRequest = v.InferOutput<typeof GetGatewayResponsesRequestSchema>

export const GetIntegrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents a request to get the integration configuration.'),
)

export type GetIntegrationRequest = v.InferOutput<typeof GetIntegrationRequestSchema>

export const GetIntegrationResponseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents a get integration response request.'),
)

export type GetIntegrationResponseRequest = v.InferOutput<
  typeof GetIntegrationResponseRequestSchema
>

export const GetMethodRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to describe an existing Method resource.'),
)

export type GetMethodRequest = v.InferOutput<typeof GetMethodRequestSchema>

export const GetMethodResponseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to describe a MethodResponse resource.'),
)

export type GetMethodResponseRequest = v.InferOutput<typeof GetMethodResponseRequestSchema>

export const GetModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to list information about a model in an existing RestApi resource.'),
)

export type GetModelRequest = v.InferOutput<typeof GetModelRequestSchema>

export const GetModelTemplateRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to generate a sample mapping template used to transform the payload.'),
)

export type GetModelTemplateRequest = v.InferOutput<typeof GetModelTemplateRequestSchema>

export const GetModelsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to list existing Models defined for a RestApi resource.'),
)

export type GetModelsRequest = v.InferOutput<typeof GetModelsRequestSchema>

export const GetRequestValidatorRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets a RequestValidator of a given RestApi.'),
)

export type GetRequestValidatorRequest = v.InferOutput<typeof GetRequestValidatorRequestSchema>

export const GetRequestValidatorsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets the RequestValidators collection of a given RestApi.'),
)

export type GetRequestValidatorsRequest = v.InferOutput<typeof GetRequestValidatorsRequestSchema>

export const GetResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to list information about a resource.'),
)

export type GetResourceRequest = v.InferOutput<typeof GetResourceRequestSchema>

export const GetResourcesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to list information about a collection of resources.'),
)

export type GetResourcesRequest = v.InferOutput<typeof GetResourcesRequestSchema>

export const GetRestApiRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The GET request to list an existing RestApi defined for your collection. '),
)

export type GetRestApiRequest = v.InferOutput<typeof GetRestApiRequestSchema>

export const GetRestApisRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The GET request to list existing RestApis defined for your collection.'),
)

export type GetRestApisRequest = v.InferOutput<typeof GetRestApisRequestSchema>

export const GetSdkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request a new generated client SDK for a RestApi and Stage.'),
)

export type GetSdkRequest = v.InferOutput<typeof GetSdkRequestSchema>

export const GetSdkTypeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Get an SdkType instance.'),
)

export type GetSdkTypeRequest = v.InferOutput<typeof GetSdkTypeRequestSchema>

export const GetSdkTypesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Get the SdkTypes collection.'),
)

export type GetSdkTypesRequest = v.InferOutput<typeof GetSdkTypesRequestSchema>

export const GetStageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests API Gateway to get information about a Stage resource.'),
)

export type GetStageRequest = v.InferOutput<typeof GetStageRequestSchema>

export const GetStagesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests API Gateway to get information about one or more Stage resources.'),
)

export type GetStagesRequest = v.InferOutput<typeof GetStagesRequestSchema>

export const GetTagsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets the Tags collection for a given resource.'),
)

export type GetTagsRequest = v.InferOutput<typeof GetTagsRequestSchema>

export const GetUsagePlanKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The GET request to get a usage plan key of a given key identifier.'),
)

export type GetUsagePlanKeyRequest = v.InferOutput<typeof GetUsagePlanKeyRequestSchema>

export const GetUsagePlanKeysRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The GET request to get all the usage plan keys representing the API keys added to a specified usage plan.',
  ),
)

export type GetUsagePlanKeysRequest = v.InferOutput<typeof GetUsagePlanKeysRequestSchema>

export const GetUsagePlanRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The GET request to get a usage plan of a given plan identifier.'),
)

export type GetUsagePlanRequest = v.InferOutput<typeof GetUsagePlanRequestSchema>

export const GetUsagePlansRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("The GET request to get all the usage plans of the caller's account."),
)

export type GetUsagePlansRequest = v.InferOutput<typeof GetUsagePlansRequestSchema>

export const GetUsageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The GET request to get the usage data of a usage plan in a specified time interval.',
  ),
)

export type GetUsageRequest = v.InferOutput<typeof GetUsageRequestSchema>

export const GetVpcLinkRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Gets a specified VPC link under the caller's account in a region."),
)

export type GetVpcLinkRequest = v.InferOutput<typeof GetVpcLinkRequestSchema>

export const GetVpcLinksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Gets the VpcLinks collection under the caller's account in a selected region."),
)

export type GetVpcLinksRequest = v.InferOutput<typeof GetVpcLinksRequestSchema>

export const ImportApiKeysRequestSchema = v.pipe(
  v.object({
    body: v.intersect([
      BlobSchema,
      v.pipe(
        v.any(),
        v.description(
          'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        ),
      ),
    ]),
  }),
  v.description(
    'The POST request to import API keys from an external source, such as a CSV-formatted file.',
  ),
)

export type ImportApiKeysRequest = v.InferOutput<typeof ImportApiKeysRequestSchema>

export const PutModeSchema = v.picklist(['merge', 'overwrite'])

export type PutMode = v.InferOutput<typeof PutModeSchema>

export const ImportDocumentationPartsRequestSchema = v.pipe(
  v.object({
    body: v.intersect([
      BlobSchema,
      v.pipe(
        v.any(),
        v.description(
          'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
        ),
      ),
    ]),
  }),
  v.description('Import documentation parts from an external (e.g., OpenAPI) definition file. '),
)

export type ImportDocumentationPartsRequest = v.InferOutput<
  typeof ImportDocumentationPartsRequestSchema
>

export const ImportRestApiRequestSchema = v.pipe(
  v.object({
    body: v.intersect([
      BlobSchema,
      v.pipe(
        v.any(),
        v.description(
          'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        ),
      ),
    ]),
  }),
  v.description(
    'A POST request to import an API to API Gateway using an input of an API definition file.',
  ),
)

export type ImportRestApiRequest = v.InferOutput<typeof ImportRestApiRequestSchema>

export const ListOfPatchOperationSchema = v.pipe(
  v.array(PatchOperationSchema),
  v.description(
    'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
  ),
)

export type ListOfPatchOperation = v.InferOutput<typeof ListOfPatchOperationSchema>

export const PutGatewayResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      statusCode: v.intersect([
        StatusCodeSchema,
        v.pipe(v.any(), v.description('The HTTP status code of the GatewayResponse.')),
      ]),
      responseParameters: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
          ),
        ),
      ]),
      responseTemplates: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.',
  ),
)

export type PutGatewayResponseRequest = v.InferOutput<typeof PutGatewayResponseRequestSchema>

export const PutIntegrationRequestSchema = v.pipe(
  v.object({
    type: v.intersect([
      IntegrationTypeSchema,
      v.pipe(v.any(), v.description("Specifies a put integration input's type.")),
    ]),
    integrationHttpMethod: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The HTTP method for the integration.')),
      ]),
    ),
    uri: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
          ),
        ),
      ]),
    ),
    connectionType: v.optional(
      v.intersect([
        ConnectionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
          ),
        ),
      ]),
    ),
    connectionId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
          ),
        ),
      ]),
    ),
    credentials: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether credentials are required for a put integration.'),
        ),
      ]),
    ),
    requestParameters: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
          ),
        ),
      ]),
    ),
    requestTemplates: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
          ),
        ),
      ]),
    ),
    passthroughBehavior: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
          ),
        ),
      ]),
    ),
    cacheNamespace: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
          ),
        ),
      ]),
    ),
    cacheKeyParameters: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          ),
        ),
      ]),
    ),
    contentHandling: v.optional(
      v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
          ),
        ),
      ]),
    ),
    timeoutInMillis: v.optional(
      v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
          ),
        ),
      ]),
    ),
    tlsConfig: v.optional(TlsConfigSchema),
  }),
  v.description("Sets up a method's integration."),
)

export type PutIntegrationRequest = v.InferOutput<typeof PutIntegrationRequestSchema>

export const PutIntegrationResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      selectionPattern: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the selection pattern of a put integration response.'),
        ),
      ]),
      responseParameters: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
          ),
        ),
      ]),
      responseTemplates: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(v.any(), v.description("Specifies a put integration response's templates.")),
      ]),
      contentHandling: v.intersect([
        ContentHandlingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a put integration response request.'),
)

export type PutIntegrationResponseRequest = v.InferOutput<
  typeof PutIntegrationResponseRequestSchema
>

export const PutMethodRequestSchema = v.pipe(
  v.object({
    authorizationType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
        ),
      ),
    ]),
    authorizerId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          ),
        ),
      ]),
    ),
    apiKeyRequired: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the method required a valid ApiKey.')),
      ]),
    ),
    operationName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
          ),
        ),
      ]),
    ),
    requestParameters: v.optional(
      v.intersect([
        MapOfStringToBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
          ),
        ),
      ]),
    ),
    requestModels: v.optional(
      v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
          ),
        ),
      ]),
    ),
    requestValidatorId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of a RequestValidator for validating the method request.'),
        ),
      ]),
    ),
    authorizationScopes: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Request to add a method to an existing Resource resource.'),
)

export type PutMethodRequest = v.InferOutput<typeof PutMethodRequestSchema>

export const PutMethodResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      responseParameters: v.intersect([
        MapOfStringToBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
          ),
        ),
      ]),
      responseModels: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to add a MethodResponse to an existing Method resource.'),
)

export type PutMethodResponseRequest = v.InferOutput<typeof PutMethodResponseRequestSchema>

export const PutRestApiRequestSchema = v.pipe(
  v.object({
    body: v.intersect([
      BlobSchema,
      v.pipe(
        v.any(),
        v.description(
          'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        ),
      ),
    ]),
  }),
  v.description(
    'A PUT request to update an existing API, with external API definitions specified as the request body.',
  ),
)

export type PutRestApiRequest = v.InferOutput<typeof PutRestApiRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      MapOfStringToStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    ]),
  }),
  v.description('Adds or updates a tag on a given resource.'),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TestInvokeAuthorizerRequestSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
          ),
        ),
      ]),
      multiValueHeaders: v.intersect([
        MapOfStringToListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
          ),
        ),
      ]),
      pathWithQueryString: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
          ),
        ),
      ]),
      body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The simulated request body of an incoming invocation request.'),
        ),
      ]),
      stageVariables: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
          ),
        ),
      ]),
      additionalContext: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(v.any(), v.description('A key-value map of additional context variables.')),
      ]),
    }),
  ),
  v.description('Make a request to simulate the invocation of an Authorizer.'),
)

export type TestInvokeAuthorizerRequest = v.InferOutput<typeof TestInvokeAuthorizerRequestSchema>

export const TestInvokeMethodRequestSchema = v.pipe(
  v.partial(
    v.object({
      pathWithQueryString: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
          ),
        ),
      ]),
      body: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The simulated request body of an incoming invocation request.'),
        ),
      ]),
      headers: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description('A key-value map of headers to simulate an incoming invocation request.'),
        ),
      ]),
      multiValueHeaders: v.intersect([
        MapOfStringToListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The headers as a map from string to list of values to simulate an incoming invocation request.',
          ),
        ),
      ]),
      clientCertificateId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
          ),
        ),
      ]),
      stageVariables: v.intersect([
        MapOfStringToStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Make a request to simulate the invocation of a Method.'),
)

export type TestInvokeMethodRequest = v.InferOutput<typeof TestInvokeMethodRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Removes a tag from a given resource.'),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Requests API Gateway to change information about the current Account resource.'),
)

export type UpdateAccountRequest = v.InferOutput<typeof UpdateAccountRequestSchema>

export const UpdateApiKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to change information about an ApiKey resource.'),
)

export type UpdateApiKeyRequest = v.InferOutput<typeof UpdateApiKeyRequestSchema>

export const UpdateAuthorizerRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to update an existing Authorizer resource.'),
)

export type UpdateAuthorizerRequest = v.InferOutput<typeof UpdateAuthorizerRequestSchema>

export const UpdateBasePathMappingRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to change information about the BasePathMapping resource.'),
)

export type UpdateBasePathMappingRequest = v.InferOutput<typeof UpdateBasePathMappingRequestSchema>

export const UpdateClientCertificateRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to change information about an ClientCertificate resource.'),
)

export type UpdateClientCertificateRequest = v.InferOutput<
  typeof UpdateClientCertificateRequestSchema
>

export const UpdateDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Requests API Gateway to change information about a Deployment resource.'),
)

export type UpdateDeploymentRequest = v.InferOutput<typeof UpdateDeploymentRequestSchema>

export const UpdateDocumentationPartRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates an existing documentation part of a given API.'),
)

export type UpdateDocumentationPartRequest = v.InferOutput<
  typeof UpdateDocumentationPartRequestSchema
>

export const UpdateDocumentationVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates an existing documentation version of an API.'),
)

export type UpdateDocumentationVersionRequest = v.InferOutput<
  typeof UpdateDocumentationVersionRequestSchema
>

export const UpdateDomainNameRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to change information about the DomainName resource.'),
)

export type UpdateDomainNameRequest = v.InferOutput<typeof UpdateDomainNameRequestSchema>

export const UpdateGatewayResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates a GatewayResponse of a specified response type on the given RestApi.'),
)

export type UpdateGatewayResponseRequest = v.InferOutput<typeof UpdateGatewayResponseRequestSchema>

export const UpdateIntegrationRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents an update integration request.'),
)

export type UpdateIntegrationRequest = v.InferOutput<typeof UpdateIntegrationRequestSchema>

export const UpdateIntegrationResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents an update integration response request.'),
)

export type UpdateIntegrationResponseRequest = v.InferOutput<
  typeof UpdateIntegrationResponseRequestSchema
>

export const UpdateMethodRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to update an existing Method resource.'),
)

export type UpdateMethodRequest = v.InferOutput<typeof UpdateMethodRequestSchema>

export const UpdateMethodResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to update an existing MethodResponse resource.'),
)

export type UpdateMethodResponseRequest = v.InferOutput<typeof UpdateMethodResponseRequestSchema>

export const UpdateModelRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to update an existing model in an existing RestApi resource.'),
)

export type UpdateModelRequest = v.InferOutput<typeof UpdateModelRequestSchema>

export const UpdateRequestValidatorRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates a RequestValidator of a given RestApi.'),
)

export type UpdateRequestValidatorRequest = v.InferOutput<
  typeof UpdateRequestValidatorRequestSchema
>

export const UpdateResourceRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to change information about a Resource resource.'),
)

export type UpdateResourceRequest = v.InferOutput<typeof UpdateResourceRequestSchema>

export const UpdateRestApiRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Request to update an existing RestApi resource in your collection.'),
)

export type UpdateRestApiRequest = v.InferOutput<typeof UpdateRestApiRequestSchema>

export const UpdateStageRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Requests API Gateway to change information about a Stage resource.'),
)

export type UpdateStageRequest = v.InferOutput<typeof UpdateStageRequestSchema>

export const UpdateUsagePlanRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The PATCH request to update a usage plan of a given plan Id.'),
)

export type UpdateUsagePlanRequest = v.InferOutput<typeof UpdateUsagePlanRequestSchema>

export const UpdateUsageRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The PATCH request to grant a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
  ),
)

export type UpdateUsageRequest = v.InferOutput<typeof UpdateUsageRequestSchema>

export const UpdateVpcLinkRequestSchema = v.pipe(
  v.partial(
    v.object({
      patchOperations: v.intersect([
        ListOfPatchOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Updates an existing VpcLink of a specified identifier.'),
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

export const getApikeysHandler = defineHandler({
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
      customerId: v.string(),
      includeValues: v.pipe(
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
  response: ApiKeysSchema,
})

export const postApikeysHandler = defineHandler({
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
      name: v.pipe(v.string(), v.description('The name of the ApiKey.')),
      description: v.pipe(v.string(), v.description('The description of the ApiKey.')),
      enabled: v.pipe(
        v.boolean(),
        v.description('Specifies whether the ApiKey can be used by callers.'),
      ),
      generateDistinctId: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
        ),
      ),
      value: v.pipe(v.string(), v.description('Specifies a value of the API key.')),
      stageKeys: v.pipe(
        v.array(StageKeySchema),
        v.description('DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.'),
      ),
      customerId: v.pipe(
        v.string(),
        v.description(
          'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
        ),
      ),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    }),
  ),
  response: ApiKeySchema,
})

export const getApikeysApiKeyHandler = defineHandler({
  param: v.object({ api_Key: v.string() }),
  query: v.partial(
    v.object({
      includeValue: v.pipe(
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
  response: ApiKeySchema,
})

export const deleteApikeysApiKeyHandler = defineHandler({
  param: v.object({ api_Key: v.string() }),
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

export const patchApikeysApiKeyHandler = defineHandler({
  param: v.object({ api_Key: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: ApiKeySchema,
})

export const getRestapisRestapiIdAuthorizersHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: AuthorizersSchema,
})

export const postRestapisRestapiIdAuthorizersHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
    name: v.pipe(v.string(), v.description('The name of the authorizer.')),
    type: v.pipe(
      v.picklist(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS']),
      v.description(
        'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
      ),
    ),
    providerARNs: v.optional(
      v.pipe(
        v.array(ProviderARNSchema),
        v.description(
          'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
        ),
      ),
    ),
    authType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
        ),
      ),
    ),
    authorizerUri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
        ),
      ),
    ),
    authorizerCredentials: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
        ),
      ),
    ),
    identitySource: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
        ),
      ),
    ),
    identityValidationExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
        ),
      ),
    ),
    authorizerResultTtlInSeconds: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
        ),
      ),
    ),
  }),
  response: AuthorizerSchema,
})

export const getRestapisRestapiIdDeploymentsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: DeploymentsSchema,
})

export const postRestapisRestapiIdDeploymentsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
      stageName: v.pipe(
        v.string(),
        v.description('The name of the Stage resource for the Deployment resource to create.'),
      ),
      stageDescription: v.pipe(
        v.string(),
        v.description(
          'The description of the Stage resource for the Deployment resource to create.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for the Deployment resource to create.'),
      ),
      cacheClusterEnabled: v.pipe(
        v.boolean(),
        v.description('Enables a cache cluster for the Stage resource specified in the input.'),
      ),
      cacheClusterSize: v.pipe(
        v.picklist(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237']),
        v.description('Returns the size of the CacheCluster.'),
      ),
      variables: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
        ),
      ),
      canarySettings: v.pipe(
        v.partial(
          v.object({
            percentTraffic: v.intersect([
              DoubleSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
                ),
              ),
            ]),
            stageVariableOverrides: v.intersect([
              MapOfStringToStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
                ),
              ),
            ]),
            useStageCache: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The input configuration for a canary deployment.'),
      ),
      tracingEnabled: v.pipe(
        v.boolean(),
        v.description('Specifies whether active tracing with X-ray is enabled for the Stage.'),
      ),
    }),
  ),
  response: DeploymentSchema,
})

export const getRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      type: v.picklist([
        'API',
        'AUTHORIZER',
        'MODEL',
        'RESOURCE',
        'METHOD',
        'PATH_PARAMETER',
        'QUERY_PARAMETER',
        'REQUEST_HEADER',
        'REQUEST_BODY',
        'RESPONSE',
        'RESPONSE_HEADER',
        'RESPONSE_BODY',
      ]),
      name: v.string(),
      path: v.string(),
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      locationStatus: v.picklist(['DOCUMENTED', 'UNDOCUMENTED']),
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
  response: DocumentationPartsSchema,
})

export const putRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      mode: v.picklist(['merge', 'overwrite']),
      failonwarnings: v.pipe(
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
      v.description(
        'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
      ),
    ),
  }),
  response: DocumentationPartIdsSchema,
})

export const postRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
    location: v.pipe(
      v.partial(
        v.object({
          type: v.intersect([
            DocumentationPartTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
              ),
            ),
          ]),
          path: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
              ),
            ),
          ]),
          method: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
              ),
            ),
          ]),
          statusCode: v.intersect([
            DocumentationPartLocationStatusCodeSchema,
            v.pipe(
              v.any(),
              v.description(
                "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
              ),
            ),
          ]),
          name: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
              ),
            ),
          ]),
        }),
      ),
      v.description('Specifies the target API entity to which the documentation applies.'),
    ),
    properties: v.pipe(
      v.string(),
      v.description(
        'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
      ),
    ),
  }),
  response: DocumentationPartSchema,
})

export const getRestapisRestapiIdDocumentationVersionsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: DocumentationVersionsSchema,
})

export const postRestapisRestapiIdDocumentationVersionsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
    documentationVersion: v.pipe(
      v.string(),
      v.description('The version identifier of the new snapshot.'),
    ),
    stageName: v.optional(
      v.pipe(
        v.string(),
        v.description('The stage name to be associated with the new documentation snapshot.'),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('A description about the new documentation snapshot.')),
    ),
  }),
  response: DocumentationVersionSchema,
})

export const getRestapisRestapiIdModelsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: ModelsSchema,
})

export const postRestapisRestapiIdModelsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
    name: v.pipe(v.string(), v.description('The name of the model. Must be alphanumeric.')),
    description: v.optional(v.pipe(v.string(), v.description('The description of the model.'))),
    schema: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
        ),
      ),
    ),
    contentType: v.pipe(v.string(), v.description('The content-type for the model.')),
  }),
  response: ModelSchema,
})

export const getRestapisRestapiIdRequestvalidatorsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: RequestValidatorsSchema,
})

export const postRestapisRestapiIdRequestvalidatorsHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
      name: v.pipe(v.string(), v.description('The name of the to-be-created RequestValidator.')),
      validateRequestBody: v.pipe(
        v.boolean(),
        v.description(
          'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
        ),
      ),
      validateRequestParameters: v.pipe(
        v.boolean(),
        v.description(
          'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
        ),
      ),
    }),
  ),
  response: RequestValidatorSchema,
})

export const postRestapisRestapiIdResourcesParentIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), parent_id: v.string() }),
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
    pathPart: v.pipe(v.string(), v.description('The last path segment for this resource.')),
  }),
  response: ResourceSchema,
})

export const getRestapisHandler = defineHandler({
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: RestApisSchema,
})

export const postRestapisHandler = defineHandler({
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
    name: v.pipe(v.string(), v.description('The name of the RestApi.')),
    description: v.optional(v.pipe(v.string(), v.description('The description of the RestApi.'))),
    version: v.optional(v.pipe(v.string(), v.description('A version identifier for the API.'))),
    cloneFrom: v.optional(
      v.pipe(v.string(), v.description('The ID of the RestApi that you want to clone from.')),
    ),
    binaryMediaTypes: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
        ),
      ),
    ),
    minimumCompressionSize: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
        ),
      ),
    ),
    apiKeySource: v.optional(
      v.pipe(
        v.picklist(['HEADER', 'AUTHORIZER']),
        v.description(
          'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
        ),
      ),
    ),
    endpointConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            types: v.intersect([
              ListOfEndpointTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
                ),
              ),
            ]),
            vpcEndpointIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
        ),
      ),
    ),
    policy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    ),
    disableExecuteApiEndpoint: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
        ),
      ),
    ),
  }),
  response: RestApiSchema,
})

export const getRestapisRestapiIdStagesHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(v.object({ deploymentId: v.string() })),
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
  response: StagesSchema,
})

export const postRestapisRestapiIdStagesHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
    stageName: v.pipe(
      v.string(),
      v.description(
        'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
      ),
    ),
    deploymentId: v.pipe(
      v.string(),
      v.description('The identifier of the Deployment resource for the Stage resource.'),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('The description of the Stage resource.')),
    ),
    cacheClusterEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Whether cache clustering is enabled for the stage.')),
    ),
    cacheClusterSize: v.optional(
      v.pipe(
        v.picklist(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237']),
        v.description('Returns the size of the CacheCluster.'),
      ),
    ),
    variables: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
        ),
      ),
    ),
    documentationVersion: v.optional(
      v.pipe(v.string(), v.description('The version of the associated API documentation.')),
    ),
    canarySettings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            percentTraffic: v.intersect([
              DoubleSchema,
              v.pipe(
                v.any(),
                v.description('The percent (0-100) of traffic diverted to a canary deployment.'),
              ),
            ]),
            deploymentId: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The ID of the canary deployment.')),
            ]),
            stageVariableOverrides: v.intersect([
              MapOfStringToStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
                ),
              ),
            ]),
            useStageCache: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Configuration settings of a canary deployment.'),
      ),
    ),
    tracingEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Specifies whether active tracing with X-ray is enabled for the Stage.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    ),
  }),
  response: StageSchema,
})

export const getRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), authorizer_id: v.string() }),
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
  response: AuthorizerSchema,
})

export const postRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), authorizer_id: v.string() }),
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
      headers: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
        ),
      ),
      multiValueHeaders: v.pipe(
        v.record(v.string(), ListOfStringSchema),
        v.description(
          'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
        ),
      ),
      pathWithQueryString: v.pipe(
        v.string(),
        v.description(
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
        ),
      ),
      body: v.pipe(
        v.string(),
        v.description('The simulated request body of an incoming invocation request.'),
      ),
      stageVariables: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
        ),
      ),
      additionalContext: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('A key-value map of additional context variables.'),
      ),
    }),
  ),
  response: TestInvokeAuthorizerResponseSchema,
})

export const deleteRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), authorizer_id: v.string() }),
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

export const patchRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), authorizer_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: AuthorizerSchema,
})

export const getRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), deployment_id: v.string() }),
  query: v.partial(
    v.object({
      embed: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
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
  response: DeploymentSchema,
})

export const deleteRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), deployment_id: v.string() }),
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

export const patchRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), deployment_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: DeploymentSchema,
})

export const getRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), part_id: v.string() }),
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
  response: DocumentationPartSchema,
})

export const deleteRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), part_id: v.string() }),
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

export const patchRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), part_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: DocumentationPartSchema,
})

export const getRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), doc_version: v.string() }),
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
  response: DocumentationVersionSchema,
})

export const deleteRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), doc_version: v.string() }),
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

export const patchRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), doc_version: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: DocumentationVersionSchema,
})

export const getRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: v.object({
    restapi_id: v.string(),
    response_type: v.picklist([
      'DEFAULT_4XX',
      'DEFAULT_5XX',
      'RESOURCE_NOT_FOUND',
      'UNAUTHORIZED',
      'INVALID_API_KEY',
      'ACCESS_DENIED',
      'AUTHORIZER_FAILURE',
      'AUTHORIZER_CONFIGURATION_ERROR',
      'INVALID_SIGNATURE',
      'EXPIRED_TOKEN',
      'MISSING_AUTHENTICATION_TOKEN',
      'INTEGRATION_FAILURE',
      'INTEGRATION_TIMEOUT',
      'API_CONFIGURATION_ERROR',
      'UNSUPPORTED_MEDIA_TYPE',
      'BAD_REQUEST_PARAMETERS',
      'BAD_REQUEST_BODY',
      'REQUEST_TOO_LARGE',
      'THROTTLED',
      'QUOTA_EXCEEDED',
      'WAF_FILTERED',
    ]),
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
  response: GatewayResponseSchema,
})

export const putRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: v.object({
    restapi_id: v.string(),
    response_type: v.picklist([
      'DEFAULT_4XX',
      'DEFAULT_5XX',
      'RESOURCE_NOT_FOUND',
      'UNAUTHORIZED',
      'INVALID_API_KEY',
      'ACCESS_DENIED',
      'AUTHORIZER_FAILURE',
      'AUTHORIZER_CONFIGURATION_ERROR',
      'INVALID_SIGNATURE',
      'EXPIRED_TOKEN',
      'MISSING_AUTHENTICATION_TOKEN',
      'INTEGRATION_FAILURE',
      'INTEGRATION_TIMEOUT',
      'API_CONFIGURATION_ERROR',
      'UNSUPPORTED_MEDIA_TYPE',
      'BAD_REQUEST_PARAMETERS',
      'BAD_REQUEST_BODY',
      'REQUEST_TOO_LARGE',
      'THROTTLED',
      'QUOTA_EXCEEDED',
      'WAF_FILTERED',
    ]),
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
      statusCode: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
      ),
      responseParameters: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
        ),
      ),
      responseTemplates: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
        ),
      ),
    }),
  ),
  response: GatewayResponseSchema,
})

export const deleteRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: v.object({
    restapi_id: v.string(),
    response_type: v.picklist([
      'DEFAULT_4XX',
      'DEFAULT_5XX',
      'RESOURCE_NOT_FOUND',
      'UNAUTHORIZED',
      'INVALID_API_KEY',
      'ACCESS_DENIED',
      'AUTHORIZER_FAILURE',
      'AUTHORIZER_CONFIGURATION_ERROR',
      'INVALID_SIGNATURE',
      'EXPIRED_TOKEN',
      'MISSING_AUTHENTICATION_TOKEN',
      'INTEGRATION_FAILURE',
      'INTEGRATION_TIMEOUT',
      'API_CONFIGURATION_ERROR',
      'UNSUPPORTED_MEDIA_TYPE',
      'BAD_REQUEST_PARAMETERS',
      'BAD_REQUEST_BODY',
      'REQUEST_TOO_LARGE',
      'THROTTLED',
      'QUOTA_EXCEEDED',
      'WAF_FILTERED',
    ]),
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

export const patchRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: v.object({
    restapi_id: v.string(),
    response_type: v.picklist([
      'DEFAULT_4XX',
      'DEFAULT_5XX',
      'RESOURCE_NOT_FOUND',
      'UNAUTHORIZED',
      'INVALID_API_KEY',
      'ACCESS_DENIED',
      'AUTHORIZER_FAILURE',
      'AUTHORIZER_CONFIGURATION_ERROR',
      'INVALID_SIGNATURE',
      'EXPIRED_TOKEN',
      'MISSING_AUTHENTICATION_TOKEN',
      'INTEGRATION_FAILURE',
      'INTEGRATION_TIMEOUT',
      'API_CONFIGURATION_ERROR',
      'UNSUPPORTED_MEDIA_TYPE',
      'BAD_REQUEST_PARAMETERS',
      'BAD_REQUEST_BODY',
      'REQUEST_TOO_LARGE',
      'THROTTLED',
      'QUOTA_EXCEEDED',
      'WAF_FILTERED',
    ]),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: GatewayResponseSchema,
})

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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
    response: IntegrationSchema,
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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
      type: v.pipe(
        v.picklist(['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
        v.description(
          'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
        ),
      ),
      httpMethod: v.optional(
        v.pipe(v.string(), v.description('The HTTP method for the integration.')),
      ),
      uri: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
          ),
        ),
      ),
      connectionType: v.optional(
        v.pipe(
          v.picklist(['INTERNET', 'VPC_LINK']),
          v.description(
            'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
          ),
        ),
      ),
      connectionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
          ),
        ),
      ),
      credentials: v.optional(
        v.pipe(
          v.string(),
          v.description('Specifies whether credentials are required for a put integration.'),
        ),
      ),
      requestParameters: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
          ),
        ),
      ),
      requestTemplates: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
          ),
        ),
      ),
      passthroughBehavior: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
          ),
        ),
      ),
      cacheNamespace: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
          ),
        ),
      ),
      cacheKeyParameters: v.optional(
        v.pipe(
          v.array(StringSchema),
          v.description(
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          ),
        ),
      ),
      contentHandling: v.optional(
        v.pipe(
          v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
          v.description(
            '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
          ),
        ),
      ),
      timeoutInMillis: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
          ),
        ),
      ),
      tlsConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              insecureSkipVerification: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies the TLS configuration for an integration.'),
        ),
      ),
    }),
    response: IntegrationSchema,
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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
        patchOperations: v.pipe(
          v.array(PatchOperationSchema),
          v.description(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
        ),
      }),
    ),
    response: IntegrationSchema,
  })

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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
    response: IntegrationResponseSchema,
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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
    json: v.partial(
      v.object({
        selectionPattern: v.pipe(
          v.string(),
          v.description('Specifies the selection pattern of a put integration response.'),
        ),
        responseParameters: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
          ),
        ),
        responseTemplates: v.pipe(
          v.record(v.string(), StringSchema),
          v.description("Specifies a put integration response's templates."),
        ),
        contentHandling: v.pipe(
          v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
          v.description(
            '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
          ),
        ),
      }),
    ),
    response: IntegrationResponseSchema,
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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
    json: v.partial(
      v.object({
        patchOperations: v.pipe(
          v.array(PatchOperationSchema),
          v.description(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
        ),
      }),
    ),
    response: IntegrationResponseSchema,
  })

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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
  response: MethodSchema,
})

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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
    authorizationType: v.pipe(
      v.string(),
      v.description(
        "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
      ),
    ),
    authorizerId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        ),
      ),
    ),
    apiKeyRequired: v.optional(
      v.pipe(v.boolean(), v.description('Specifies whether the method required a valid ApiKey.')),
    ),
    operationName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
        ),
      ),
    ),
    requestParameters: v.optional(
      v.pipe(
        v.record(v.string(), NullableBooleanSchema),
        v.description(
          'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
        ),
      ),
    ),
    requestModels: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
        ),
      ),
    ),
    requestValidatorId: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier of a RequestValidator for validating the method request.'),
      ),
    ),
    authorizationScopes: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        ),
      ),
    ),
  }),
  response: MethodSchema,
})

export const postRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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
      pathWithQueryString: v.pipe(
        v.string(),
        v.description(
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
        ),
      ),
      body: v.pipe(
        v.string(),
        v.description('The simulated request body of an incoming invocation request.'),
      ),
      headers: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('A key-value map of headers to simulate an incoming invocation request.'),
      ),
      multiValueHeaders: v.pipe(
        v.record(v.string(), ListOfStringSchema),
        v.description(
          'The headers as a map from string to list of values to simulate an incoming invocation request.',
        ),
      ),
      clientCertificateId: v.pipe(
        v.string(),
        v.description(
          'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
        ),
      ),
      stageVariables: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
        ),
      ),
    }),
  ),
  response: TestInvokeMethodResponseSchema,
})

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: MethodSchema,
})

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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
    response: MethodResponseSchema,
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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
    json: v.partial(
      v.object({
        responseParameters: v.pipe(
          v.record(v.string(), NullableBooleanSchema),
          v.description(
            "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
          ),
        ),
        responseModels: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
          ),
        ),
      }),
    ),
    response: MethodResponseSchema,
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: v.object({
      restapi_id: v.string(),
      resource_id: v.string(),
      http_method: v.string(),
      status_code: v.pipe(
        v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
        v.description('The status code.'),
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
    json: v.partial(
      v.object({
        patchOperations: v.pipe(
          v.array(PatchOperationSchema),
          v.description(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
        ),
      }),
    ),
    response: MethodResponseSchema,
  })

export const getRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), model_name: v.string() }),
  query: v.partial(
    v.object({
      flatten: v.pipe(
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
  response: ModelSchema,
})

export const deleteRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), model_name: v.string() }),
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

export const patchRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), model_name: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: ModelSchema,
})

export const getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), requestvalidator_id: v.string() }),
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
  response: RequestValidatorSchema,
})

export const deleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), requestvalidator_id: v.string() }),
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

export const patchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), requestvalidator_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: RequestValidatorSchema,
})

export const getRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string() }),
  query: v.partial(
    v.object({
      embed: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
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
  response: ResourceSchema,
})

export const deleteRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string() }),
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

export const patchRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), resource_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: ResourceSchema,
})

export const getRestapisRestapiIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
  response: RestApiSchema,
})

export const putRestapisRestapiIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      mode: v.picklist(['merge', 'overwrite']),
      failonwarnings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      parameters: v.record(v.string(), StringSchema),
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
      v.description(
        'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      ),
    ),
  }),
  response: RestApiSchema,
})

export const deleteRestapisRestapiIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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

export const patchRestapisRestapiIdHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: RestApiSchema,
})

export const getRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), stage_name: v.string() }),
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
  response: StageSchema,
})

export const deleteRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), stage_name: v.string() }),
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

export const patchRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), stage_name: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: StageSchema,
})

export const deleteRestapisRestapiIdStagesStageNameCacheAuthorizersHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), stage_name: v.string() }),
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

export const deleteRestapisRestapiIdStagesStageNameCacheDataHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), stage_name: v.string() }),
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

export const getRestapisRestapiIdStagesStageNameExportsExportTypeHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), stage_name: v.string(), export_type: v.string() }),
  query: v.partial(v.object({ parameters: v.record(v.string(), StringSchema) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      accept: v.string(),
    }),
  ),
  response: ExportResponseSchema,
})

export const getRestapisRestapiIdGatewayresponsesHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: GatewayResponsesSchema,
})

export const getRestapisRestapiIdModelsModelNameDefaultTemplateHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), model_name: v.string() }),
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
  response: TemplateSchema,
})

export const getRestapisRestapiIdResourcesHandler = defineHandler({
  param: v.object({ restapi_id: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      embed: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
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
  response: ResourcesSchema,
})

export const getRestapisRestapiIdStagesStageNameSdksSdkTypeHandler = defineHandler({
  param: v.object({ restapi_id: v.string(), stage_name: v.string(), sdk_type: v.string() }),
  query: v.partial(v.object({ parameters: v.record(v.string(), StringSchema) })),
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
  response: SdkResponseSchema,
})

export const getDomainnamesDomainNameBasepathmappingsHandler = defineHandler({
  param: v.object({ domain_name: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: BasePathMappingsSchema,
})

export const postDomainnamesDomainNameBasepathmappingsHandler = defineHandler({
  param: v.object({ domain_name: v.string() }),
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
    basePath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
        ),
      ),
    ),
    restApiId: v.pipe(
      v.string(),
      v.description('The string identifier of the associated RestApi.'),
    ),
    stage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
        ),
      ),
    ),
  }),
  response: BasePathMappingSchema,
})

export const getDomainnamesHandler = defineHandler({
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: DomainNamesSchema,
})

export const postDomainnamesHandler = defineHandler({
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
    domainName: v.pipe(v.string(), v.description('The name of the DomainName resource.')),
    certificateName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
        ),
      ),
    ),
    certificateBody: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
        ),
      ),
    ),
    certificatePrivateKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
        ),
      ),
    ),
    certificateChain: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
        ),
      ),
    ),
    certificateArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        ),
      ),
    ),
    regionalCertificateName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
        ),
      ),
    ),
    regionalCertificateArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        ),
      ),
    ),
    endpointConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            types: v.intersect([
              ListOfEndpointTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
                ),
              ),
            ]),
            vpcEndpointIds: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    ),
    securityPolicy: v.optional(
      v.pipe(
        v.picklist(['TLS_1_0', 'TLS_1_2']),
        v.description(
          'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
        ),
      ),
    ),
    mutualTlsAuthentication: v.optional(
      v.pipe(
        v.partial(
          v.object({
            truststoreUri: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                ),
              ),
            ]),
            truststoreVersion: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
        ),
      ),
    ),
    ownershipVerificationCertificateArn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
        ),
      ),
    ),
  }),
  response: DomainNameSchema,
})

export const getDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: v.object({ domain_name: v.string(), base_path: v.string() }),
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
  response: BasePathMappingSchema,
})

export const deleteDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: v.object({ domain_name: v.string(), base_path: v.string() }),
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

export const patchDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: v.object({ domain_name: v.string(), base_path: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: BasePathMappingSchema,
})

export const getDomainnamesDomainNameHandler = defineHandler({
  param: v.object({ domain_name: v.string() }),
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
  response: DomainNameSchema,
})

export const deleteDomainnamesDomainNameHandler = defineHandler({
  param: v.object({ domain_name: v.string() }),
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

export const patchDomainnamesDomainNameHandler = defineHandler({
  param: v.object({ domain_name: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: DomainNameSchema,
})

export const getUsageplansHandler = defineHandler({
  query: v.partial(
    v.object({
      position: v.string(),
      keyId: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: UsagePlansSchema,
})

export const postUsageplansHandler = defineHandler({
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
    name: v.pipe(v.string(), v.description('The name of the usage plan.')),
    description: v.optional(
      v.pipe(v.string(), v.description('The description of the usage plan.')),
    ),
    apiStages: v.optional(
      v.pipe(
        v.array(ApiStageSchema),
        v.description('The associated API stages of the usage plan.'),
      ),
    ),
    throttle: v.optional(
      v.pipe(
        v.partial(
          v.object({
            burstLimit: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
                ),
              ),
            ]),
            rateLimit: v.intersect([
              DoubleSchema,
              v.pipe(v.any(), v.description('The API target request rate limit.')),
            ]),
          }),
        ),
        v.description(' The API request rate limits.'),
      ),
    ),
    quota: v.optional(
      v.pipe(
        v.partial(
          v.object({
            limit: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The target maximum number of requests that can be made in a given time period.',
                ),
              ),
            ]),
            offset: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of requests subtracted from the given limit in the initial time period.',
                ),
              ),
            ]),
            period: v.intersect([
              QuotaPeriodTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
                ),
              ),
            ]),
          }),
        ),
        v.description('Quotas configured for a usage plan.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    ),
  }),
  response: UsagePlanSchema,
})

export const getUsageplansUsageplanIdKeysHandler = defineHandler({
  param: v.object({ usageplanId: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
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
  response: UsagePlanKeysSchema,
})

export const postUsageplansUsageplanIdKeysHandler = defineHandler({
  param: v.object({ usageplanId: v.string() }),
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
    keyId: v.pipe(
      v.string(),
      v.description('The identifier of a UsagePlanKey resource for a plan customer.'),
    ),
    keyType: v.pipe(
      v.string(),
      v.description('The type of a UsagePlanKey resource for a plan customer.'),
    ),
  }),
  response: UsagePlanKeySchema,
})

export const getUsageplansUsageplanIdHandler = defineHandler({
  param: v.object({ usageplanId: v.string() }),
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
  response: UsagePlanSchema,
})

export const deleteUsageplansUsageplanIdHandler = defineHandler({
  param: v.object({ usageplanId: v.string() }),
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

export const patchUsageplansUsageplanIdHandler = defineHandler({
  param: v.object({ usageplanId: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: UsagePlanSchema,
})

export const getUsageplansUsageplanIdKeysKeyIdHandler = defineHandler({
  param: v.object({ usageplanId: v.string(), keyId: v.string() }),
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
  response: UsagePlanKeySchema,
})

export const deleteUsageplansUsageplanIdKeysKeyIdHandler = defineHandler({
  param: v.object({ usageplanId: v.string(), keyId: v.string() }),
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

export const getUsageplansUsageplanIdUsageStartDateEndDateHandler = defineHandler({
  param: v.object({ usageplanId: v.string() }),
  query: v.object({
    keyId: v.optional(v.string()),
    startDate: v.string(),
    endDate: v.string(),
    position: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  response: UsageSchema,
})

export const patchUsageplansUsageplanIdKeysKeyIdUsageHandler = defineHandler({
  param: v.object({ usageplanId: v.string(), keyId: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: UsageSchema,
})

export const getVpclinksHandler = defineHandler({
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: VpcLinksSchema,
})

export const postVpclinksHandler = defineHandler({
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
    name: v.pipe(v.string(), v.description('The name used to label and identify the VPC link.')),
    description: v.optional(v.pipe(v.string(), v.description('The description of the VPC link.'))),
    targetArns: v.pipe(
      v.array(StringSchema),
      v.description(
        'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    ),
  }),
  response: VpcLinkSchema,
})

export const getVpclinksVpclinkIdHandler = defineHandler({
  param: v.object({ vpclink_id: v.string() }),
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
  response: VpcLinkSchema,
})

export const deleteVpclinksVpclinkIdHandler = defineHandler({
  param: v.object({ vpclink_id: v.string() }),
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

export const patchVpclinksVpclinkIdHandler = defineHandler({
  param: v.object({ vpclink_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: VpcLinkSchema,
})

export const getClientcertificatesClientcertificateIdHandler = defineHandler({
  param: v.object({ clientcertificate_id: v.string() }),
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
  response: ClientCertificateSchema,
})

export const deleteClientcertificatesClientcertificateIdHandler = defineHandler({
  param: v.object({ clientcertificate_id: v.string() }),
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

export const patchClientcertificatesClientcertificateIdHandler = defineHandler({
  param: v.object({ clientcertificate_id: v.string() }),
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: ClientCertificateSchema,
})

export const getClientcertificatesHandler = defineHandler({
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: ClientCertificatesSchema,
})

export const postClientcertificatesHandler = defineHandler({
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
      description: v.pipe(v.string(), v.description('The description of the ClientCertificate.')),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    }),
  ),
  response: ClientCertificateSchema,
})

export const getAccountHandler = defineHandler({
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
  response: AccountSchema,
})

export const patchAccountHandler = defineHandler({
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
      patchOperations: v.pipe(
        v.array(PatchOperationSchema),
        v.description(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
      ),
    }),
  ),
  response: AccountSchema,
})

export const getSdktypesSdktypeIdHandler = defineHandler({
  param: v.object({ sdktype_id: v.string() }),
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
  response: SdkTypeSchema,
})

export const getSdktypesHandler = defineHandler({
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: SdkTypesSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resource_arn: v.string() }),
  query: v.partial(
    v.object({
      position: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
  response: TagsSchema,
})

export const putTagsResourceArnHandler = defineHandler({
  param: v.object({ resource_arn: v.string() }),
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
    tags: v.pipe(
      v.record(v.string(), StringSchema),
      v.description(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    ),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resource_arn: v.string() }),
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

export const postApikeysModeImportFormatHandler = defineHandler({
  query: v.object({
    format: v.literal('csv'),
    failonwarnings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    mode: v.literal('import'),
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
  json: v.object({
    body: v.pipe(
      v.string(),
      v.description(
        'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
      ),
    ),
  }),
  response: ApiKeyIdsSchema,
})

export const postRestapisModeImportHandler = defineHandler({
  query: v.object({
    failonwarnings: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    parameters: v.optional(v.record(v.string(), StringSchema)),
    mode: v.literal('import'),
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
  json: v.object({
    body: v.pipe(
      v.string(),
      v.description(
        'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      ),
    ),
  }),
  response: RestApiSchema,
})
