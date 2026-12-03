import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const MapOfStringToStringSchema = type({ '[string]': StringSchema })

export type MapOfStringToString = typeof MapOfStringToStringSchema.infer

export const ApiKeySchema = type({
  'id?': type(StringSchema).and(type('unknown').describe('The identifier of the API Key.')),
  'value?': type(StringSchema).and(type('unknown').describe('The value of the API Key.')),
  'name?': type(StringSchema).and(type('unknown').describe('The name of the API Key.')),
  'customerId?': type(StringSchema).and(
    type('unknown').describe(
      'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the API Key.'),
  ),
  'enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the API Key can be used by callers.'),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the API Key was created.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the API Key was last updated.'),
  ),
  'stageKeys?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of Stage resources that are associated with the ApiKey resource.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe(
  'A resource that can be distributed to callers for executing Method resources that require an API key. API keys can be mapped to any Stage on any RestApi, which indicates that the callers with the API key can make requests to that stage.',
)

export type ApiKey = typeof ApiKeySchema.infer

export const StageKeySchema = type({
  'restApiId?': type(StringSchema).and(
    type('unknown').describe('The string identifier of the associated RestApi.'),
  ),
  'stageName?': type(StringSchema).and(
    type('unknown').describe('The stage name associated with the stage key.'),
  ),
}).describe(
  'A reference to a unique stage identified in the format <code>{restApiId}/{stage}</code>.',
)

export type StageKey = typeof StageKeySchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const AuthorizerTypeSchema = type("'TOKEN' | 'REQUEST' | 'COGNITO_USER_POOLS'").describe(
  'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
)

export type AuthorizerType = typeof AuthorizerTypeSchema.infer

export const ProviderARNSchema = type('string')

export type ProviderARN = typeof ProviderARNSchema.infer

export const ListOfARNsSchema = type(ProviderARNSchema).array()

export type ListOfARNs = typeof ListOfARNsSchema.infer

export const NullableIntegerSchema = type('number.integer')

export type NullableInteger = typeof NullableIntegerSchema.infer

export const AuthorizerSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('The identifier for the authorizer resource.'),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of the authorizer.')),
  'type?': type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
    ),
  ),
  'providerARNs?': type(ListOfARNsSchema).and(
    type('unknown').describe(
      'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
    ),
  ),
  'authType?': type(StringSchema).and(
    type('unknown').describe(
      'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
    ),
  ),
  'authorizerUri?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
    ),
  ),
  'authorizerCredentials?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
    ),
  ),
  'identitySource?': type(StringSchema).and(
    type('unknown').describe(
      'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth</code>, <code>method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional. ',
    ),
  ),
  'identityValidationExpression?': type(StringSchema).and(
    type('unknown').describe(
      "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
    ),
  ),
  'authorizerResultTtlInSeconds?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
    ),
  ),
}).describe(
  'Represents an authorization layer for methods. If enabled on a method, API Gateway will activate the authorizer when a client calls the method.',
)

export type Authorizer = typeof AuthorizerSchema.infer

export const BasePathMappingSchema = type({
  'basePath?': type(StringSchema).and(
    type('unknown').describe(
      'The base path name that callers of the API must provide as part of the URL after the domain name.',
    ),
  ),
  'restApiId?': type(StringSchema).and(
    type('unknown').describe('The string identifier of the associated RestApi.'),
  ),
  'stage?': type(StringSchema).and(type('unknown').describe('The name of the associated stage.')),
}).describe(
  'Represents the base path that callers of the API must provide as part of the URL after the domain name.',
)

export type BasePathMapping = typeof BasePathMappingSchema.infer

export const MethodSnapshotSchema = type({
  'authorizationType?': type(StringSchema).and(
    type('unknown').describe(
      "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
    ),
  ),
  'apiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the method requires a valid ApiKey.'),
  ),
}).describe('Represents a summary of a Method resource, given a particular date and time.')

export type MethodSnapshot = typeof MethodSnapshotSchema.infer

export const MapOfMethodSnapshotSchema = type({ '[string]': MethodSnapshotSchema })

export type MapOfMethodSnapshot = typeof MapOfMethodSnapshotSchema.infer

export const PathToMapOfMethodSnapshotSchema = type({ '[string]': MapOfMethodSnapshotSchema })

export type PathToMapOfMethodSnapshot = typeof PathToMapOfMethodSnapshotSchema.infer

export const DeploymentSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('The identifier for the deployment resource.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description for the deployment resource.'),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the deployment resource was created.'),
  ),
  'apiSummary?': type(PathToMapOfMethodSnapshotSchema).and(
    type('unknown').describe(
      'A summary of the RestApi at the date and time that the deployment resource was created.',
    ),
  ),
}).describe(
  'An immutable representation of a RestApi resource that can be called by users using Stages. A deployment must be associated with a Stage for it to be callable over the Internet.',
)

export type Deployment = typeof DeploymentSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const DocumentationPartTypeSchema = type(
  "'API' | 'AUTHORIZER' | 'MODEL' | 'RESOURCE' | 'METHOD' | 'PATH_PARAMETER' | 'QUERY_PARAMETER' | 'REQUEST_HEADER' | 'REQUEST_BODY' | 'RESPONSE' | 'RESPONSE_HEADER' | 'RESPONSE_BODY'",
)

export type DocumentationPartType = typeof DocumentationPartTypeSchema.infer

export const DocumentationPartLocationStatusCodeSchema = type('string').and(/^([1-5]\d\d|\*|\s*)$/)

export type DocumentationPartLocationStatusCode =
  typeof DocumentationPartLocationStatusCodeSchema.infer

export const DocumentationPartLocationSchema = type({
  type: type(DocumentationPartTypeSchema).and(
    type('unknown').describe(
      'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe(
      "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
    ),
  ),
  'method?': type(StringSchema).and(
    type('unknown').describe(
      "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
    ),
  ),
  'statusCode?': type(DocumentationPartLocationStatusCodeSchema).and(
    type('unknown').describe(
      "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
    ),
  ),
}).describe('Specifies the target API entity to which the documentation applies.')

export type DocumentationPartLocation = typeof DocumentationPartLocationSchema.infer

export const DocumentationPartSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The DocumentationPart identifier, generated by API Gateway when the <code>DocumentationPart</code> is created.',
    ),
  ),
  'location?': type(DocumentationPartLocationSchema).and(
    type('unknown').describe(
      'The location of the API entity to which the documentation applies. Valid fields depend on the targeted API entity type. All the valid location fields are not required. If not explicitly specified, a valid location field is treated as a wildcard and associated documentation content may be inherited by matching entities, unless overridden.',
    ),
  ),
  'properties?': type('unknown').describe(
    'A content map of API-specific key-value pairs describing the targeted API entity. The map must be encoded as a JSON string, e.g., <code>"{ \\"description\\": \\"The API does ...\\" }"</code>. Only OpenAPI-compliant documentation-related fields from the properties map are exported and, hence, published as part of the API entity definitions, while the original documentation parts are exported in a OpenAPI extension of <code>x-amazon-apigateway-documentation</code>.',
  ),
}).describe('A documentation part for a targeted API entity.')

export type DocumentationPart = typeof DocumentationPartSchema.infer

export const DocumentationVersionSchema = type({
  'version?': type(StringSchema).and(
    type('unknown').describe('The version identifier of the API documentation snapshot.'),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The date when the API documentation snapshot is created.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the API documentation snapshot.'),
  ),
}).describe('A snapshot of the documentation of an API.')

export type DocumentationVersion = typeof DocumentationVersionSchema.infer

export const EndpointTypeSchema = type("'REGIONAL' | 'EDGE' | 'PRIVATE'").describe(
  'The endpoint type. The valid values are <code>EDGE</code> for edge-optimized API setup, most suitable for mobile applications; <code>REGIONAL</code> for regional API endpoint setup, most suitable for calling from AWS Region; and <code>PRIVATE</code> for private APIs.',
)

export type EndpointType = typeof EndpointTypeSchema.infer

export const ListOfEndpointTypeSchema = type(EndpointTypeSchema).array()

export type ListOfEndpointType = typeof ListOfEndpointTypeSchema.infer

export const EndpointConfigurationSchema = type({
  'types?': type(ListOfEndpointTypeSchema).and(
    type('unknown').describe(
      'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
    ),
  ),
  'vpcEndpointIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
    ),
  ),
}).describe(
  'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
)

export type EndpointConfiguration = typeof EndpointConfigurationSchema.infer

export const DomainNameStatusSchema = type(
  "'AVAILABLE' | 'UPDATING' | 'PENDING' | 'PENDING_CERTIFICATE_REIMPORT' | 'PENDING_OWNERSHIP_VERIFICATION'",
)

export type DomainNameStatus = typeof DomainNameStatusSchema.infer

export const SecurityPolicySchema = type("'TLS_1_0' | 'TLS_1_2'")

export type SecurityPolicy = typeof SecurityPolicySchema.infer

export const MutualTlsAuthenticationSchema = type({
  'truststoreUri?': type(StringSchema).and(
    type('unknown').describe(
      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
    ),
  ),
  'truststoreVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
    ),
  ),
  'truststoreWarnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of warnings that API Gateway returns while processing your truststore. Invalid certificates produce warnings. Mutual TLS is still enabled, but some clients might not be able to access your API. To resolve warnings, upload a new truststore to S3, and then update you domain name to use the new version.',
    ),
  ),
}).describe(
  'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
)

export type MutualTlsAuthentication = typeof MutualTlsAuthenticationSchema.infer

export const DomainNameSchema = type({
  'domainName?': type(StringSchema).and(
    type('unknown').describe(
      'The custom domain name as an API host name, for example, <code>my-api.example.com</code>.',
    ),
  ),
  'certificateName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the certificate that will be used by edge-optimized endpoint for this domain name.',
    ),
  ),
  'certificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
    ),
  ),
  'certificateUploadDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
    ),
  ),
  'regionalDomainName?': type(StringSchema).and(
    type('unknown').describe(
      'The domain name associated with the regional endpoint for this custom domain name. You set up this association by adding a DNS record that points the custom domain name to this regional domain name. The regional domain name is returned by API Gateway when you create a regional endpoint.',
    ),
  ),
  'regionalHostedZoneId?': type(StringSchema).and(
    type('unknown').describe(
      'The region-specific Amazon Route 53 Hosted Zone ID of the regional endpoint. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
    ),
  ),
  'regionalCertificateName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the certificate that will be used for validating the regional domain name.',
    ),
  ),
  'regionalCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The reference to an AWS-managed certificate that will be used for validating the regional domain name. AWS Certificate Manager is the only supported source.',
    ),
  ),
  'distributionDomainName?': type(StringSchema).and(
    type('unknown').describe(
      'The domain name of the Amazon CloudFront distribution associated with this custom domain name for an edge-optimized endpoint. You set up this association when adding a DNS record pointing the custom domain name to this distribution name. For more information about CloudFront distributions, see the Amazon CloudFront documentation.',
    ),
  ),
  'distributionHostedZoneId?': type(StringSchema).and(
    type('unknown').describe(
      'The region-agnostic Amazon Route 53 Hosted Zone ID of the edge-optimized endpoint. The valid value is <code>Z2FDTNDATAQYW2</code> for all the regions. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
    ),
  ),
  'endpointConfiguration?': type(EndpointConfigurationSchema).and(
    type('unknown').describe(
      'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
    ),
  ),
  'domainNameStatus?': type(DomainNameStatusSchema).and(
    type('unknown').describe(
      'The status of the DomainName migration. The valid values are <code>AVAILABLE</code> and <code>UPDATING</code>. If the status is <code>UPDATING</code>, the domain cannot be modified further until the existing operation is complete. If it is <code>AVAILABLE</code>, the domain can be updated.',
    ),
  ),
  'domainNameStatusMessage?': type(StringSchema).and(
    type('unknown').describe(
      'An optional text message containing detailed information about status of the DomainName migration.',
    ),
  ),
  'securityPolicy?': type(SecurityPolicySchema).and(
    type('unknown').describe(
      'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
  'mutualTlsAuthentication?': type(MutualTlsAuthenticationSchema).and(
    type('unknown').describe(
      'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
    ),
  ),
  'ownershipVerificationCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
    ),
  ),
}).describe('Represents a custom domain name as a user-friendly host name of an API (RestApi).')

export type DomainName = typeof DomainNameSchema.infer

export const ModelSchema = type({
  'id?': type(StringSchema).and(type('unknown').describe('The identifier for the model resource.')),
  'name?': type(StringSchema).and(
    type('unknown').describe('The name of the model. Must be an alphanumeric string.'),
  ),
  'description?': type(StringSchema).and(type('unknown').describe('The description of the model.')),
  'schema?': type(StringSchema).and(
    type('unknown').describe(
      'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model. Do not include "\\*/" characters in the description of any properties because such "\\*/" characters may be interpreted as the closing marker for comments in some languages, such as Java or JavaScript, causing the installation of your API\'s SDK generated by API Gateway to fail.',
    ),
  ),
  'contentType?': type(StringSchema).and(
    type('unknown').describe('The content-type for the model.'),
  ),
}).describe("Represents the data structure of a method's request or response payload.")

export type Model = typeof ModelSchema.infer

export const RequestValidatorSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('The identifier of this RequestValidator.'),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of this RequestValidator')),
  'validateRequestBody?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean flag to indicate whether to validate a request body according to the configured Model schema.',
    ),
  ),
  'validateRequestParameters?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean flag to indicate whether to validate request parameters (<code>true</code>) or not (<code>false</code>).',
    ),
  ),
}).describe('A set of validation rules for incoming Method requests.')

export type RequestValidator = typeof RequestValidatorSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const MapOfStringToBooleanSchema = type({ '[string]': NullableBooleanSchema })

export type MapOfStringToBoolean = typeof MapOfStringToBooleanSchema.infer

export const StatusCodeSchema = type('string')
  .and(/[1-5]\d\d/)
  .describe('The status code.')

export type StatusCode = typeof StatusCodeSchema.infer

export const MethodResponseSchema = type({
  'statusCode?': type(StatusCodeSchema).and(
    type('unknown').describe("The method response's status code."),
  ),
  'responseParameters?': type(MapOfStringToBooleanSchema).and(
    type('unknown').describe(
      "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header and the value specifies whether the associated method response header is required or not. The expression of the key must match the pattern <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. API Gateway passes certain integration response data to the method response headers specified here according to the mapping you prescribe in the API's IntegrationResponse. The integration response data that can be mapped include an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
    ),
  ),
  'responseModels?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      "Specifies the Model resources used for the response's content-type. Response models are represented as a key/value map, with a content-type as the key and a Model name as the value.",
    ),
  ),
}).describe(
  'Represents a method response of a given HTTP status code returned to the client. The method response is passed from the back end through the associated integration response that can be transformed using a mapping template. ',
)

export type MethodResponse = typeof MethodResponseSchema.infer

export const MapOfMethodResponseSchema = type({ '[string]': MethodResponseSchema })

export type MapOfMethodResponse = typeof MapOfMethodResponseSchema.infer

export const IntegrationTypeSchema = type(
  "'HTTP' | 'AWS' | 'MOCK' | 'HTTP_PROXY' | 'AWS_PROXY'",
).describe(
  'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
)

export type IntegrationType = typeof IntegrationTypeSchema.infer

export const ConnectionTypeSchema = type("'INTERNET' | 'VPC_LINK'")

export type ConnectionType = typeof ConnectionTypeSchema.infer

export const ContentHandlingStrategySchema = type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'")

export type ContentHandlingStrategy = typeof ContentHandlingStrategySchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const IntegrationResponseSchema = type({
  'statusCode?': type(StatusCodeSchema).and(
    type('unknown').describe(
      'Specifies the status code that is used to map the integration response to an existing MethodResponse.',
    ),
  ),
  'selectionPattern?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the regular expression (regex) pattern used to choose an integration response based on the response from the back end. For example, if the success response returns nothing and the error response returns some string, you could use the <code>.+</code> regex to match error response. However, make sure that the error response does not contain any newline (<code>\\n</code>) character in such cases. If the back end is an AWS Lambda function, the AWS Lambda function error header is matched. For all other HTTP and AWS back ends, the HTTP status code is matched.',
    ),
  ),
  'responseParameters?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> is a valid and unique response header name and <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.',
    ),
  ),
  'responseTemplates?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Specifies the templates used to transform the integration response body. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
    ),
  ),
  'contentHandling?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
    ),
  ),
}).describe(
  'Represents an integration response. The status code must map to an existing MethodResponse, and parameters and templates can be used to transform the back-end response.',
)

export type IntegrationResponse = typeof IntegrationResponseSchema.infer

export const MapOfIntegrationResponseSchema = type({ '[string]': IntegrationResponseSchema })

export type MapOfIntegrationResponse = typeof MapOfIntegrationResponseSchema.infer

export const TlsConfigSchema = type({
  'insecureSkipVerification?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
    ),
  ),
}).describe('Specifies the TLS configuration for an integration.')

export type TlsConfig = typeof TlsConfigSchema.infer

export const IntegrationSchema = type({
  'type?': type(IntegrationTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies an API method integration type. The valid value is one of the following:</p> <p>For the HTTP and HTTP proxy integrations, each integration can specify a protocol (<code>http/https</code>), port and path. Standard 80 and 443 ports are supported as well as custom ports above 1024. An HTTP or HTTP proxy integration with a <code>connectionType</code> of <code>VPC_LINK</code> is referred to as a private integration and uses a VpcLink to connect API Gateway to a network load balancer of a VPC.</p>',
    ),
  ),
  'httpMethod?': type(StringSchema).and(
    type('unknown').describe("Specifies the integration's HTTP method type."),
  ),
  'uri?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies Uniform Resource Identifier (URI) of the integration endpoint.</p> <p>For <code>HTTP</code> or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api}</code>. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an AWS service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of GetObject, the uri can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code> </p>',
    ),
  ),
  'connectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
    ),
  ),
  'connectionId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the VpcLink used for the integration when <code>connectionType=VPC_LINK</code> and undefined, otherwise.',
    ),
  ),
  'credentials?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string <code>arn:aws:iam::\\*:user/\\*</code>. To use resource-based permissions on supported AWS services, specify null.",
    ),
  ),
  'requestParameters?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
    ),
  ),
  'requestTemplates?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
    ),
  ),
  'passthroughBehavior?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies how the method request body of an unmapped content type will be passed through the integration request to the back end without transformation. A content type is unmapped if no mapping template is defined in the integration or the content type does not match any of the mapped content types, as specified in <code>requestTemplates</code>. The valid value is one of the following: <code>WHEN_NO_MATCH</code>: passes the method request body through the integration request to the back end without transformation when the method request content type does not match any content type associated with the mapping templates defined in the integration request. <code>WHEN_NO_TEMPLATES</code>: passes the method request body through the integration request to the back end without transformation when no mapping template is defined in the integration request. If a template is defined when this option is selected, the method request of an unmapped content-type will be rejected with an HTTP 415 Unsupported Media Type response. <code>NEVER</code>: rejects the method request with an HTTP 415 Unsupported Media Type response when either the method request content type does not match any content type associated with the mapping templates defined in the integration request or no mapping template is defined in the integration request.',
    ),
  ),
  'contentHandling?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
    ),
  ),
  'timeoutInMillis?': type(IntegerSchema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
    ),
  ),
  'cacheNamespace?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
    ),
  ),
  'cacheKeyParameters?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
    ),
  ),
  'integrationResponses?': type(MapOfIntegrationResponseSchema).and(
    type('unknown').describe("Specifies the integration's responses."),
  ),
  'tlsConfig?': type(TlsConfigSchema).and(
    type('unknown').describe('Specifies the TLS configuration for an integration.'),
  ),
}).describe('Represents an HTTP, HTTP_PROXY, AWS, AWS_PROXY, or Mock integration.')

export type Integration = typeof IntegrationSchema.infer

export const MethodSchema = type({
  'httpMethod?': type(StringSchema).and(type('unknown').describe("The method's HTTP verb.")),
  'authorizationType?': type(StringSchema).and(
    type('unknown').describe(
      "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
    ),
  ),
  'authorizerId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of an Authorizer to use on this method. The <code>authorizationType</code> must be <code>CUSTOM</code>.',
    ),
  ),
  'apiKeyRequired?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'A boolean flag specifying whether a valid ApiKey is required to invoke this method.',
    ),
  ),
  'requestValidatorId?': type(StringSchema).and(
    type('unknown').describe('The identifier of a RequestValidator for request validation.'),
  ),
  'operationName?': type(StringSchema).and(
    type('unknown').describe(
      'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
    ),
  ),
  'requestParameters?': type(MapOfStringToBooleanSchema).and(
    type('unknown').describe(
      'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key is a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or templates.',
    ),
  ),
  'requestModels?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map specifying data schemas, represented by Model resources, (as the mapped value) of the request payloads of given content types (as the mapping key).',
    ),
  ),
  'methodResponses?': type(MapOfMethodResponseSchema).and(
    type('unknown').describe('Gets a method response associated with a given HTTP status code. '),
  ),
  'methodIntegration?': type(IntegrationSchema).and(
    type('unknown').describe(
      "Gets the method's integration responsible for passing the client-submitted request to the back end and performing necessary transformations to make the request compliant with the back end.",
    ),
  ),
  'authorizationScopes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
    ),
  ),
}).describe(
  ' Represents a client-facing interface by which the client calls the API to access back-end resources. A Method resource is integrated with an Integration resource. Both consist of a request and one or more responses. The method request takes the client input that is passed to the back end through the integration request. A method response returns the output from the back end to the client through an integration response. A method request is embodied in a Method resource, whereas an integration request is embodied in an Integration resource. On the other hand, a method response is represented by a MethodResponse resource, whereas an integration response is represented by an IntegrationResponse resource. ',
)

export type Method = typeof MethodSchema.infer

export const MapOfMethodSchema = type({ '[string]': MethodSchema })

export type MapOfMethod = typeof MapOfMethodSchema.infer

export const ResourceSchema = type({
  'id?': type(StringSchema).and(type('unknown').describe("The resource's identifier.")),
  'parentId?': type(StringSchema).and(
    type('unknown').describe("The parent resource's identifier."),
  ),
  'pathPart?': type(StringSchema).and(
    type('unknown').describe('The last path segment for this resource.'),
  ),
  'path?': type(StringSchema).and(type('unknown').describe('The full path for this resource.')),
  'resourceMethods?': type(MapOfMethodSchema).and(
    type('unknown').describe("Gets an API resource's method of a given HTTP verb."),
  ),
}).describe('Represents an API resource.')

export type Resource = typeof ResourceSchema.infer

export const ApiKeySourceTypeSchema = type("'HEADER' | 'AUTHORIZER'")

export type ApiKeySourceType = typeof ApiKeySourceTypeSchema.infer

export const RestApiSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe(
      "The API's identifier. This identifier is unique across all of your APIs in API Gateway.",
    ),
  ),
  'name?': type(StringSchema).and(type('unknown').describe("The API's name.")),
  'description?': type(StringSchema).and(type('unknown').describe("The API's description.")),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the API was created.'),
  ),
  'version?': type(StringSchema).and(type('unknown').describe('A version identifier for the API.')),
  'warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The warning messages reported when <code>failonwarnings</code> is turned on during API import.',
    ),
  ),
  'binaryMediaTypes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
    ),
  ),
  'minimumCompressionSize?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
    ),
  ),
  'apiKeySource?': type(ApiKeySourceTypeSchema).and(
    type('unknown').describe(
      'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
    ),
  ),
  'endpointConfiguration?': type(EndpointConfigurationSchema).and(
    type('unknown').describe(
      'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
    ),
  ),
  'policy?': type(StringSchema).and(
    type('unknown').describe(
      'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
  'disableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
    ),
  ),
}).describe('Represents a REST API.')

export type RestApi = typeof RestApiSchema.infer

export const CacheClusterSizeSchema = type(
  "'0.5' | '1.6' | '6.1' | '13.5' | '28.4' | '58.2' | '118' | '237'",
).describe('Returns the size of the CacheCluster.')

export type CacheClusterSize = typeof CacheClusterSizeSchema.infer

export const CacheClusterStatusSchema = type(
  "'CREATE_IN_PROGRESS' | 'AVAILABLE' | 'DELETE_IN_PROGRESS' | 'NOT_AVAILABLE' | 'FLUSH_IN_PROGRESS'",
).describe('Returns the status of the CacheCluster.')

export type CacheClusterStatus = typeof CacheClusterStatusSchema.infer

export const UnauthorizedCacheControlHeaderStrategySchema = type(
  "'FAIL_WITH_403' | 'SUCCEED_WITH_RESPONSE_HEADER' | 'SUCCEED_WITHOUT_RESPONSE_HEADER'",
)

export type UnauthorizedCacheControlHeaderStrategy =
  typeof UnauthorizedCacheControlHeaderStrategySchema.infer

export const MethodSettingSchema = type({
  'metricsEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether Amazon CloudWatch metrics are enabled for this method. The PATCH path for this setting is <code>/{method_setting_key}/metrics/enabled</code>, and the value is a Boolean.',
    ),
  ),
  'loggingLevel?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the logging level for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/loglevel</code>, and the available levels are <code>OFF</code>, <code>ERROR</code>, and <code>INFO</code>. Choose <code>ERROR</code> to write only error-level entries to CloudWatch Logs, or choose <code>INFO</code> to include all <code>ERROR</code> events as well as extra informational events.',
    ),
  ),
  'dataTraceEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether data trace logging is enabled for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/dataTrace</code>, and the value is a Boolean.',
    ),
  ),
  'throttlingBurstLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the throttling burst limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/burstLimit</code>, and the value is an integer.',
    ),
  ),
  'throttlingRateLimit?': type(DoubleSchema).and(
    type('unknown').describe(
      'Specifies the throttling rate limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/rateLimit</code>, and the value is a double.',
    ),
  ),
  'cachingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether responses should be cached and returned for requests. A cache cluster must be enabled on the stage for responses to be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/enabled</code>, and the value is a Boolean.',
    ),
  ),
  'cacheTtlInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the longer the response will be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/ttlInSeconds</code>, and the value is an integer.',
    ),
  ),
  'cacheDataEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the cached responses are encrypted. The PATCH path for this setting is <code>/{method_setting_key}/caching/dataEncrypted</code>, and the value is a Boolean.',
    ),
  ),
  'requireAuthorizationForCacheControl?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether authorization is required for a cache invalidation request. The PATCH path for this setting is <code>/{method_setting_key}/caching/requireAuthorizationForCacheControl</code>, and the value is a Boolean.',
    ),
  ),
  'unauthorizedCacheControlHeaderStrategy?': type(UnauthorizedCacheControlHeaderStrategySchema).and(
    type('unknown').describe(
      'Specifies how to handle unauthorized requests for cache invalidation. The PATCH path for this setting is <code>/{method_setting_key}/caching/unauthorizedCacheControlHeaderStrategy</code>, and the available values are <code>FAIL_WITH_403</code>, <code>SUCCEED_WITH_RESPONSE_HEADER</code>, <code>SUCCEED_WITHOUT_RESPONSE_HEADER</code>.',
    ),
  ),
}).describe('Specifies the method setting properties.')

export type MethodSetting = typeof MethodSettingSchema.infer

export const MapOfMethodSettingsSchema = type({ '[string]': MethodSettingSchema })

export type MapOfMethodSettings = typeof MapOfMethodSettingsSchema.infer

export const AccessLogSettingsSchema = type({
  'format?': type(StringSchema).and(
    type('unknown').describe(
      'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least <code>$context.requestId</code>.',
    ),
  ),
  'destinationArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with <code>amazon-apigateway-</code>.',
    ),
  ),
}).describe('Access log settings, including the access log format and access log destination ARN.')

export type AccessLogSettings = typeof AccessLogSettingsSchema.infer

export const CanarySettingsSchema = type({
  'percentTraffic?': type(DoubleSchema).and(
    type('unknown').describe('The percent (0-100) of traffic diverted to a canary deployment.'),
  ),
  'deploymentId?': type(StringSchema).and(
    type('unknown').describe('The ID of the canary deployment.'),
  ),
  'stageVariableOverrides?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
    ),
  ),
  'useStageCache?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
    ),
  ),
}).describe('Configuration settings of a canary deployment.')

export type CanarySettings = typeof CanarySettingsSchema.infer

export const StageSchema = type({
  'deploymentId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the Deployment that the stage points to.'),
  ),
  'clientCertificateId?': type(StringSchema).and(
    type('unknown').describe('The identifier of a client certificate for an API stage.'),
  ),
  'stageName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the stage is the first path segment in the Uniform Resource Identifier (URI) of a call to API Gateway. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
    ),
  ),
  'description?': type(StringSchema).and(type('unknown').describe("The stage's description.")),
  'cacheClusterEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether a cache cluster is enabled for the stage.'),
  ),
  'cacheClusterSize?': type(CacheClusterSizeSchema).and(
    type('unknown').describe(
      'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
    ),
  ),
  'cacheClusterStatus?': type(CacheClusterStatusSchema).and(
    type('unknown').describe('The status of the cache cluster for the stage, if enabled.'),
  ),
  'methodSettings?': type(MapOfMethodSettingsSchema).and(
    type('unknown').describe(
      'A map that defines the method settings for a Stage resource. Keys (designated as <code>/{method_setting_key</code> below) are method paths defined as <code>{resource_path}/{http_method}</code> for an individual method override, or <code>/\\*/\\*</code> for overriding all methods in the stage. ',
    ),
  ),
  'variables?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for a Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
    ),
  ),
  'documentationVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the associated API documentation.'),
  ),
  'accessLogSettings?': type(AccessLogSettingsSchema).and(
    type('unknown').describe('Settings for logging access in this stage.'),
  ),
  'canarySettings?': type(CanarySettingsSchema).and(
    type('unknown').describe('Settings for the canary deployment in this stage.'),
  ),
  'tracingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether active tracing with X-ray is enabled for the Stage.',
    ),
  ),
  'webAclArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the WebAcl associated with the Stage.'),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the stage was created.'),
  ),
  'lastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the stage last updated.'),
  ),
}).describe(
  'Represents a unique identifier for a version of a deployed RestApi that is callable by users.',
)

export type Stage = typeof StageSchema.infer

export const ThrottleSettingsSchema = type({
  'burstLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
    ),
  ),
  'rateLimit?': type(DoubleSchema).and(
    type('unknown').describe('The API target request rate limit.'),
  ),
}).describe(' The API request rate limits.')

export type ThrottleSettings = typeof ThrottleSettingsSchema.infer

export const MapOfApiStageThrottleSettingsSchema = type({ '[string]': ThrottleSettingsSchema })

export type MapOfApiStageThrottleSettings = typeof MapOfApiStageThrottleSettingsSchema.infer

export const ApiStageSchema = type({
  'apiId?': type(StringSchema).and(
    type('unknown').describe('API Id of the associated API stage in a usage plan.'),
  ),
  'stage?': type(StringSchema).and(
    type('unknown').describe('API stage name of the associated API stage in a usage plan.'),
  ),
  'throttle?': type(MapOfApiStageThrottleSettingsSchema).and(
    type('unknown').describe(
      'Map containing method level throttling information for API stage in a usage plan.',
    ),
  ),
}).describe('API stage name of the associated API stage in a usage plan.')

export type ApiStage = typeof ApiStageSchema.infer

export const ListOfApiStageSchema = type(ApiStageSchema).array()

export type ListOfApiStage = typeof ListOfApiStageSchema.infer

export const QuotaPeriodTypeSchema = type("'DAY' | 'WEEK' | 'MONTH'")

export type QuotaPeriodType = typeof QuotaPeriodTypeSchema.infer

export const QuotaSettingsSchema = type({
  'limit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The target maximum number of requests that can be made in a given time period.',
    ),
  ),
  'offset?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of requests subtracted from the given limit in the initial time period.',
    ),
  ),
  'period?': type(QuotaPeriodTypeSchema).and(
    type('unknown').describe(
      'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
    ),
  ),
}).describe('Quotas configured for a usage plan.')

export type QuotaSettings = typeof QuotaSettingsSchema.infer

export const UsagePlanSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('The identifier of a UsagePlan resource.'),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name of a usage plan.')),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of a usage plan.'),
  ),
  'apiStages?': type(ListOfApiStageSchema).and(
    type('unknown').describe('The associated API stages of a usage plan.'),
  ),
  'throttle?': type(ThrottleSettingsSchema).and(
    type('unknown').describe(
      'A map containing method level throttling information for API stage in a usage plan.',
    ),
  ),
  'quota?': type(QuotaSettingsSchema).and(
    type('unknown').describe(
      'The target maximum number of permitted requests per a given unit time interval.',
    ),
  ),
  'productCode?': type(StringSchema).and(
    type('unknown').describe(
      'The AWS Markeplace product identifier to associate with the usage plan as a SaaS product on AWS Marketplace.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe(
  'Represents a usage plan used to specify who can assess associated API stages. Optionally, target request rate and quota limits can be set. In some cases clients can exceed the targets that you set. Don’t rely on usage plans to control costs. Consider using <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html">Amazon Web Services Budgets</a> to monitor costs and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF</a> to manage API requests.',
)

export type UsagePlan = typeof UsagePlanSchema.infer

export const UsagePlanKeySchema = type({
  'id?': type(StringSchema).and(type('unknown').describe('The Id of a usage plan key.')),
  'type?': type(StringSchema).and(
    type('unknown').describe(
      'The type of a usage plan key. Currently, the valid key type is <code>API_KEY</code>.',
    ),
  ),
  'value?': type(StringSchema).and(type('unknown').describe('The value of a usage plan key.')),
  'name?': type(StringSchema).and(type('unknown').describe('The name of a usage plan key.')),
}).describe('Represents a usage plan key to identify a plan customer.')

export type UsagePlanKey = typeof UsagePlanKeySchema.infer

export const VpcLinkStatusSchema = type("'AVAILABLE' | 'PENDING' | 'DELETING' | 'FAILED'")

export type VpcLinkStatus = typeof VpcLinkStatusSchema.infer

export const VpcLinkSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the VpcLink. It is used in an Integration to reference this VpcLink.',
    ),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The name used to label and identify the VPC link.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the VPC link.'),
  ),
  'targetArns?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
    ),
  ),
  'status?': type(VpcLinkStatusSchema).and(
    type('unknown').describe(
      'The status of the VPC link. The valid values are <code>AVAILABLE</code>, <code>PENDING</code>, <code>DELETING</code>, or <code>FAILED</code>. Deploying an API will wait if the status is <code>PENDING</code> and will fail if the status is <code>DELETING</code>. ',
    ),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('A description about the VPC link status.'),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe(
  'An API Gateway VPC link for a RestApi to access resources in an Amazon Virtual Private Cloud (VPC).',
)

export type VpcLink = typeof VpcLinkSchema.infer

export const ClientCertificateSchema = type({
  'clientCertificateId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the client certificate.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the client certificate.'),
  ),
  'pemEncodedCertificate?': type(StringSchema).and(
    type('unknown').describe(
      'The PEM-encoded public key of the client certificate, which can be used to configure certificate authentication in the integration endpoint .',
    ),
  ),
  'createdDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the client certificate was created.'),
  ),
  'expirationDate?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp when the client certificate will expire.'),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe(
  'Represents a client certificate used to configure client-side SSL authentication while sending requests to the integration endpoint.',
)

export type ClientCertificate = typeof ClientCertificateSchema.infer

export const AccountSchema = type({
  'cloudwatchRoleArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of an Amazon CloudWatch role for the current Account. '),
  ),
  'throttleSettings?': type(ThrottleSettingsSchema).and(
    type('unknown').describe(
      'Specifies the API request limits configured for the current Account.',
    ),
  ),
  'features?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of features supported for the account. When usage plans are enabled, the features list will include an entry of <code>"UsagePlans"</code>.',
    ),
  ),
  'apiKeyVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the API keys used for the account.'),
  ),
}).describe('Represents an AWS account that is associated with API Gateway.')

export type Account = typeof AccountSchema.infer

export const ListOfApiKeySchema = type(ApiKeySchema).array()

export type ListOfApiKey = typeof ListOfApiKeySchema.infer

export const ApiKeysSchema = type({
  'warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of warning messages logged during the import of API keys when the <code>failOnWarnings</code> option is set to true.',
    ),
  ),
  'position?': StringSchema,
  'items?': type(ListOfApiKeySchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of API keys as represented by an ApiKeys resource.')

export type ApiKeys = typeof ApiKeysSchema.infer

export const ListOfAuthorizerSchema = type(AuthorizerSchema).array()

export type ListOfAuthorizer = typeof ListOfAuthorizerSchema.infer

export const AuthorizersSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfAuthorizerSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of Authorizer resources.')

export type Authorizers = typeof AuthorizersSchema.infer

export const ListOfBasePathMappingSchema = type(BasePathMappingSchema).array()

export type ListOfBasePathMapping = typeof ListOfBasePathMappingSchema.infer

export const BasePathMappingsSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfBasePathMappingSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of BasePathMapping resources.')

export type BasePathMappings = typeof BasePathMappingsSchema.infer

export const ListOfClientCertificateSchema = type(ClientCertificateSchema).array()

export type ListOfClientCertificate = typeof ListOfClientCertificateSchema.infer

export const ClientCertificatesSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfClientCertificateSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of ClientCertificate resources.')

export type ClientCertificates = typeof ClientCertificatesSchema.infer

export const ListOfDeploymentSchema = type(DeploymentSchema).array()

export type ListOfDeployment = typeof ListOfDeploymentSchema.infer

export const DeploymentsSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfDeploymentSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe(
  'Represents a collection resource that contains zero or more references to your existing deployments, and links that guide you on how to interact with your collection. The collection offers a paginated view of the contained deployments.',
)

export type Deployments = typeof DeploymentsSchema.infer

export const ListOfDocumentationPartSchema = type(DocumentationPartSchema).array()

export type ListOfDocumentationPart = typeof ListOfDocumentationPartSchema.infer

export const DocumentationPartsSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfDocumentationPartSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('The collection of documentation parts of an API.')

export type DocumentationParts = typeof DocumentationPartsSchema.infer

export const ListOfDocumentationVersionSchema = type(DocumentationVersionSchema).array()

export type ListOfDocumentationVersion = typeof ListOfDocumentationVersionSchema.infer

export const DocumentationVersionsSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfDocumentationVersionSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('The collection of documentation snapshots of an API. ')

export type DocumentationVersions = typeof DocumentationVersionsSchema.infer

export const ListOfDomainNameSchema = type(DomainNameSchema).array()

export type ListOfDomainName = typeof ListOfDomainNameSchema.infer

export const DomainNamesSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfDomainNameSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of DomainName resources.')

export type DomainNames = typeof DomainNamesSchema.infer

export const BlobSchema = type('string')

export type Blob = typeof BlobSchema.infer

export const ExportResponseSchema = type({
  'body?': type(BlobSchema).and(
    type('unknown').describe('The binary blob response to GetExport, which contains the export.'),
  ),
}).describe('The binary blob response to GetExport, which contains the generated SDK.')

export type ExportResponse = typeof ExportResponseSchema.infer

export const GatewayResponseTypeSchema = type.enumerated(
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
)

export type GatewayResponseType = typeof GatewayResponseTypeSchema.infer

export const GatewayResponseSchema = type({
  'responseType?': type(GatewayResponseTypeSchema).and(
    type('unknown').describe('The response type of the associated GatewayResponse.'),
  ),
  'statusCode?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status code for this GatewayResponse.'),
  ),
  'responseParameters?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
    ),
  ),
  'responseTemplates?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
    ),
  ),
  'defaultResponse?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean flag to indicate whether this GatewayResponse is the default gateway response (<code>true</code>) or not (<code>false</code>). A default gateway response is one generated by API Gateway without any customization by an API developer. ',
    ),
  ),
}).describe(
  'A gateway response of a given response type and status code, with optional response parameters and mapping templates.',
)

export type GatewayResponse = typeof GatewayResponseSchema.infer

export const ListOfGatewayResponseSchema = type(GatewayResponseSchema).array()

export type ListOfGatewayResponse = typeof ListOfGatewayResponseSchema.infer

export const GatewayResponsesSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfGatewayResponseSchema).and(
    type('unknown').describe('Returns the entire collection, because of no pagination support.'),
  ),
}).describe(
  'The collection of the GatewayResponse instances of a RestApi as a <code>responseType</code>-to-GatewayResponse object map of key-value pairs. As such, pagination is not supported for querying this collection.',
)

export type GatewayResponses = typeof GatewayResponsesSchema.infer

export const TemplateSchema = type({
  'value?': type(StringSchema).and(
    type('unknown').describe(
      'The Apache Velocity Template Language (VTL) template content used for the template resource.',
    ),
  ),
}).describe('Represents a mapping template used to transform a payload.')

export type Template = typeof TemplateSchema.infer

export const ListOfModelSchema = type(ModelSchema).array()

export type ListOfModel = typeof ListOfModelSchema.infer

export const ModelsSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfModelSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of Model resources.')

export type Models = typeof ModelsSchema.infer

export const ListOfRequestValidatorSchema = type(RequestValidatorSchema).array()

export type ListOfRequestValidator = typeof ListOfRequestValidatorSchema.infer

export const RequestValidatorsSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfRequestValidatorSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('A collection of RequestValidator resources of a given RestApi.')

export type RequestValidators = typeof RequestValidatorsSchema.infer

export const ListOfResourceSchema = type(ResourceSchema).array()

export type ListOfResource = typeof ListOfResourceSchema.infer

export const ResourcesSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfResourceSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of Resource resources.')

export type Resources = typeof ResourcesSchema.infer

export const ListOfRestApiSchema = type(RestApiSchema).array()

export type ListOfRestApi = typeof ListOfRestApiSchema.infer

export const RestApisSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfRestApiSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe(
  'Contains references to your APIs and links that guide you in how to interact with your collection. A collection offers a paginated view of your APIs.',
)

export type RestApis = typeof RestApisSchema.infer

export const SdkResponseSchema = type({
  'body?': type(BlobSchema).and(
    type('unknown').describe(
      'The binary blob response to GetSdk, which contains the generated SDK.',
    ),
  ),
}).describe('The binary blob response to GetSdk, which contains the generated SDK.')

export type SdkResponse = typeof SdkResponseSchema.infer

export const SdkConfigurationPropertySchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe('The name of a an SdkType configuration property.'),
  ),
  'friendlyName?': type(StringSchema).and(
    type('unknown').describe('The user-friendly name of an SdkType configuration property.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of an SdkType configuration property.'),
  ),
  'required?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean flag of an SdkType configuration property to indicate if the associated SDK configuration property is required (<code>true</code>) or not (<code>false</code>).',
    ),
  ),
  'defaultValue?': type(StringSchema).and(
    type('unknown').describe('The default value of an SdkType configuration property.'),
  ),
}).describe('A configuration property of an SDK type.')

export type SdkConfigurationProperty = typeof SdkConfigurationPropertySchema.infer

export const ListOfSdkConfigurationPropertySchema = type(SdkConfigurationPropertySchema).array()

export type ListOfSdkConfigurationProperty = typeof ListOfSdkConfigurationPropertySchema.infer

export const SdkTypeSchema = type({
  'id?': type(StringSchema).and(type('unknown').describe('The identifier of an SdkType instance.')),
  'friendlyName?': type(StringSchema).and(
    type('unknown').describe('The user-friendly name of an SdkType instance.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of an SdkType.'),
  ),
  'configurationProperties?': type(ListOfSdkConfigurationPropertySchema).and(
    type('unknown').describe('A list of configuration properties of an SdkType.'),
  ),
}).describe('A type of SDK that API Gateway can generate.')

export type SdkType = typeof SdkTypeSchema.infer

export const ListOfSdkTypeSchema = type(SdkTypeSchema).array()

export type ListOfSdkType = typeof ListOfSdkTypeSchema.infer

export const SdkTypesSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfSdkTypeSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('The collection of SdkType instances.')

export type SdkTypes = typeof SdkTypesSchema.infer

export const ListOfStageSchema = type(StageSchema).array()

export type ListOfStage = typeof ListOfStageSchema.infer

export const StagesSchema = type({
  'item?': type(ListOfStageSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('A list of Stage resources that are associated with the ApiKey resource.')

export type Stages = typeof StagesSchema.infer

export const TagsSchema = type({
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The collection of tags. Each tag element is associated with a given resource.',
    ),
  ),
}).describe('The collection of tags. Each tag element is associated with a given resource.')

export type Tags = typeof TagsSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const ListOfLongSchema = type(LongSchema).array()

export type ListOfLong = typeof ListOfLongSchema.infer

export const ListOfUsageSchema = type(ListOfLongSchema).array()

export type ListOfUsage = typeof ListOfUsageSchema.infer

export const MapOfKeyUsagesSchema = type({ '[string]': ListOfUsageSchema })

export type MapOfKeyUsages = typeof MapOfKeyUsagesSchema.infer

export const UsageSchema = type({
  'usagePlanId?': type(StringSchema).and(
    type('unknown').describe('The plan Id associated with this usage data.'),
  ),
  'startDate?': type(StringSchema).and(
    type('unknown').describe('The starting date of the usage data.'),
  ),
  'endDate?': type(StringSchema).and(
    type('unknown').describe('The ending date of the usage data.'),
  ),
  'position?': StringSchema,
  'items?': type(MapOfKeyUsagesSchema).and(
    type('unknown').describe(
      'The usage data, as daily logs of used and remaining quotas, over the specified time interval indexed over the API keys in a usage plan. For example, <code>{..., "values" : { "{api_key}" : [ [0, 100], [10, 90], [100, 10]]}</code>, where <code>{api_key}</code> stands for an API key value and the daily log entry is of the format <code>[used quota, remaining quota]</code>.',
    ),
  ),
}).describe('Represents the usage data of a usage plan.')

export type Usage = typeof UsageSchema.infer

export const ListOfUsagePlanKeySchema = type(UsagePlanKeySchema).array()

export type ListOfUsagePlanKey = typeof ListOfUsagePlanKeySchema.infer

export const UsagePlanKeysSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfUsagePlanKeySchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe(
  'Represents the collection of usage plan keys added to usage plans for the associated API keys and, possibly, other types of keys.',
)

export type UsagePlanKeys = typeof UsagePlanKeysSchema.infer

export const ListOfUsagePlanSchema = type(UsagePlanSchema).array()

export type ListOfUsagePlan = typeof ListOfUsagePlanSchema.infer

export const UsagePlansSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfUsagePlanSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe('Represents a collection of usage plans for an AWS account.')

export type UsagePlans = typeof UsagePlansSchema.infer

export const ListOfVpcLinkSchema = type(VpcLinkSchema).array()

export type ListOfVpcLink = typeof ListOfVpcLinkSchema.infer

export const VpcLinksSchema = type({
  'position?': StringSchema,
  'items?': type(ListOfVpcLinkSchema).and(
    type('unknown').describe('The current page of elements from this collection.'),
  ),
}).describe("The collection of VPC links under the caller's account in a region.")

export type VpcLinks = typeof VpcLinksSchema.infer

export const ApiKeyIdsSchema = type({
  'ids?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of all the ApiKey identifiers.'),
  ),
  'warnings?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of warning messages.'),
  ),
}).describe('The identifier of an ApiKey used in a UsagePlan.')

export type ApiKeyIds = typeof ApiKeyIdsSchema.infer

export const DocumentationPartIdsSchema = type({
  'ids?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of the returned documentation part identifiers.'),
  ),
  'warnings?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of warning messages reported during import of documentation parts.',
    ),
  ),
}).describe('A collection of the imported DocumentationPart identifiers.')

export type DocumentationPartIds = typeof DocumentationPartIdsSchema.infer

export const MapOfStringToListSchema = type({ '[string]': ListOfStringSchema })

export type MapOfStringToList = typeof MapOfStringToListSchema.infer

export const TestInvokeAuthorizerResponseSchema = type({
  'clientStatus?': type(IntegerSchema).and(
    type('unknown').describe(
      'The HTTP status code that the client would have received. Value is 0 if the authorizer succeeded.',
    ),
  ),
  'log?': type(StringSchema).and(
    type('unknown').describe('The API Gateway execution log for the test authorizer request.'),
  ),
  'latency?': type(LongSchema).and(
    type('unknown').describe('The execution latency of the test authorizer request.'),
  ),
  'principalId?': type(StringSchema).and(
    type('unknown').describe('The principal identity returned by the Authorizer'),
  ),
  'policy?': type(StringSchema).and(
    type('unknown').describe('The JSON policy document returned by the Authorizer'),
  ),
  'authorization?': type(MapOfStringToListSchema).and(
    type('unknown').describe('The authorization response.'),
  ),
  'claims?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The open identity claims, with any supported custom attributes, returned from the Cognito Your User Pool configured for the API.',
    ),
  ),
}).describe('Represents the response of the test invoke request for a custom Authorizer')

export type TestInvokeAuthorizerResponse = typeof TestInvokeAuthorizerResponseSchema.infer

export const TestInvokeMethodResponseSchema = type({
  'status?': type(IntegerSchema).and(type('unknown').describe('The HTTP status code.')),
  'body?': type(StringSchema).and(type('unknown').describe('The body of the HTTP response.')),
  'headers?': type(MapOfStringToStringSchema).and(
    type('unknown').describe('The headers of the HTTP response.'),
  ),
  'multiValueHeaders?': type(MapOfStringToListSchema).and(
    type('unknown').describe(
      'The headers of the HTTP response as a map from string to list of values.',
    ),
  ),
  'log?': type(StringSchema).and(
    type('unknown').describe('The API Gateway execution log for the test invoke request.'),
  ),
  'latency?': type(LongSchema).and(
    type('unknown').describe('The execution latency of the test invoke request.'),
  ),
}).describe('Represents the response of the test invoke request in the HTTP method.')

export type TestInvokeMethodResponse = typeof TestInvokeMethodResponseSchema.infer

export const OpSchema = type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'")

export type Op = typeof OpSchema.infer

export const PatchOperationSchema = type({
  'op?': type(OpSchema).and(
    type('unknown').describe(
      'An update operation to be performed with this PATCH request. The valid value can be add, remove, replace or copy. Not all valid operations are supported for a given resource. Support of the operations depends on specific operational contexts. Attempts to apply an unsupported operation on a resource will return an error message..',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe(
      'The op operation\'s target, as identified by a JSON Pointer value that references a location within the targeted resource. For example, if the target resource has an updateable property of {"name":"value"}, the path for this property is /name. If the name property value is a JSON object (e.g., {"name": {"child/name": "child-value"}}), the path for the child/name property will be /name/child~1name. Any slash ("/") character appearing in path names must be escaped with "~1", as shown in the example above. Each op operation can have only one path associated with it.',
    ),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe(
      'The new target value of the update operation. It is applicable for the add or replace operation. When using AWS CLI to update a property of a JSON value, enclose the JSON object with a pair of single quotes in a Linux shell, e.g., \'{"a": ...}\'.',
    ),
  ),
  'from?': type(StringSchema).and(
    type('unknown').describe(
      'The copy update operation\'s source as identified by a JSON-Pointer value referencing the location within the targeted resource to copy the value from. For example, to promote a canary deployment, you copy the canary deployment ID to the affiliated deployment ID by calling a PATCH request on a Stage resource with "op":"copy", "from":"/canarySettings/deploymentId" and "path":"/deploymentId".',
    ),
  ),
}).describe(
  'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
)

export type PatchOperation = typeof PatchOperationSchema.infer

export const ApiKeysFormatSchema = type("'csv'")

export type ApiKeysFormat = typeof ApiKeysFormatSchema.infer

export const ListOfStageKeysSchema = type(StageKeySchema).array()

export type ListOfStageKeys = typeof ListOfStageKeysSchema.infer

export const CreateApiKeyRequestSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the ApiKey.')),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the ApiKey.'),
  ),
  'enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the ApiKey can be used by callers.'),
  ),
  'generateDistinctId?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
    ),
  ),
  'value?': type(StringSchema).and(type('unknown').describe('Specifies a value of the API key.')),
  'stageKeys?': type(ListOfStageKeysSchema).and(
    type('unknown').describe(
      'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
    ),
  ),
  'customerId?': type(StringSchema).and(
    type('unknown').describe(
      'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
}).describe('Request to create an ApiKey resource.')

export type CreateApiKeyRequest = typeof CreateApiKeyRequestSchema.infer

export const CreateAuthorizerRequestSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the authorizer.')),
  type: type(AuthorizerTypeSchema).and(
    type('unknown').describe(
      'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
    ),
  ),
  'providerARNs?': type(ListOfARNsSchema).and(
    type('unknown').describe(
      'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
    ),
  ),
  'authType?': type(StringSchema).and(
    type('unknown').describe(
      'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
    ),
  ),
  'authorizerUri?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
    ),
  ),
  'authorizerCredentials?': type(StringSchema).and(
    type('unknown').describe(
      "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
    ),
  ),
  'identitySource?': type(StringSchema).and(
    type('unknown').describe(
      'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
    ),
  ),
  'identityValidationExpression?': type(StringSchema).and(
    type('unknown').describe(
      "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
    ),
  ),
  'authorizerResultTtlInSeconds?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
    ),
  ),
}).describe('Request to add a new Authorizer to an existing RestApi resource.')

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequestSchema.infer

export const CreateBasePathMappingRequestSchema = type({
  'basePath?': type(StringSchema).and(
    type('unknown').describe(
      "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
    ),
  ),
  restApiId: type(StringSchema).and(
    type('unknown').describe('The string identifier of the associated RestApi.'),
  ),
  'stage?': type(StringSchema).and(
    type('unknown').describe(
      "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
    ),
  ),
}).describe('Requests API Gateway to create a new BasePathMapping resource.')

export type CreateBasePathMappingRequest = typeof CreateBasePathMappingRequestSchema.infer

export const DeploymentCanarySettingsSchema = type({
  'percentTraffic?': type(DoubleSchema).and(
    type('unknown').describe(
      'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
    ),
  ),
  'stageVariableOverrides?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
    ),
  ),
  'useStageCache?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
    ),
  ),
}).describe('The input configuration for a canary deployment.')

export type DeploymentCanarySettings = typeof DeploymentCanarySettingsSchema.infer

export const CreateDeploymentRequestSchema = type({
  'stageName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Stage resource for the Deployment resource to create.',
    ),
  ),
  'stageDescription?': type(StringSchema).and(
    type('unknown').describe(
      'The description of the Stage resource for the Deployment resource to create.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description for the Deployment resource to create.'),
  ),
  'cacheClusterEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Enables a cache cluster for the Stage resource specified in the input.',
    ),
  ),
  'cacheClusterSize?': type(CacheClusterSizeSchema).and(
    type('unknown').describe(
      'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
    ),
  ),
  'variables?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
    ),
  ),
  'canarySettings?': type(DeploymentCanarySettingsSchema).and(
    type('unknown').describe(
      'The input configuration for the canary deployment when the deployment is a canary release deployment. ',
    ),
  ),
  'tracingEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies whether active tracing with X-ray is enabled for the Stage.',
    ),
  ),
}).describe('Requests API Gateway to create a Deployment resource.')

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const CreateDocumentationPartRequestSchema = type({
  location: type(DocumentationPartLocationSchema).and(
    type('unknown').describe(
      'The location of the targeted API entity of the to-be-created documentation part.',
    ),
  ),
  properties: type('unknown').describe(
    'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
  ),
}).describe('Creates a new documentation part of a given API.')

export type CreateDocumentationPartRequest = typeof CreateDocumentationPartRequestSchema.infer

export const CreateDocumentationVersionRequestSchema = type({
  documentationVersion: type(StringSchema).and(
    type('unknown').describe('The version identifier of the new snapshot.'),
  ),
  'stageName?': type(StringSchema).and(
    type('unknown').describe(
      'The stage name to be associated with the new documentation snapshot.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('A description about the new documentation snapshot.'),
  ),
}).describe('Creates a new documentation version of a given API.')

export type CreateDocumentationVersionRequest = typeof CreateDocumentationVersionRequestSchema.infer

export const MutualTlsAuthenticationInputSchema = type({
  'truststoreUri?': type(StringSchema).and(
    type('unknown').describe(
      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
    ),
  ),
  'truststoreVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
    ),
  ),
}).describe(
  'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
)

export type MutualTlsAuthenticationInput = typeof MutualTlsAuthenticationInputSchema.infer

export const CreateDomainNameRequestSchema = type({
  domainName: type(StringSchema).and(
    type('unknown').describe('The name of the DomainName resource.'),
  ),
  'certificateName?': type(StringSchema).and(
    type('unknown').describe(
      'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
    ),
  ),
  'certificateBody?': type(StringSchema).and(
    type('unknown').describe(
      '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
    ),
  ),
  'certificatePrivateKey?': type(StringSchema).and(
    type('unknown').describe(
      "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
    ),
  ),
  'certificateChain?': type(StringSchema).and(
    type('unknown').describe(
      '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
    ),
  ),
  'certificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
    ),
  ),
  'regionalCertificateName?': type(StringSchema).and(
    type('unknown').describe(
      'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
    ),
  ),
  'regionalCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
    ),
  ),
  'endpointConfiguration?': type(EndpointConfigurationSchema).and(
    type('unknown').describe(
      'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
  'securityPolicy?': type(SecurityPolicySchema).and(
    type('unknown').describe(
      'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
    ),
  ),
  'mutualTlsAuthentication?': MutualTlsAuthenticationInputSchema,
  'ownershipVerificationCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
    ),
  ),
}).describe('A request to create a new domain name.')

export type CreateDomainNameRequest = typeof CreateDomainNameRequestSchema.infer

export const CreateModelRequestSchema = type({
  name: type(StringSchema).and(
    type('unknown').describe('The name of the model. Must be alphanumeric.'),
  ),
  'description?': type(StringSchema).and(type('unknown').describe('The description of the model.')),
  'schema?': type(StringSchema).and(
    type('unknown').describe(
      'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
    ),
  ),
  contentType: type(StringSchema).and(type('unknown').describe('The content-type for the model.')),
}).describe('Request to add a new Model to an existing RestApi resource.')

export type CreateModelRequest = typeof CreateModelRequestSchema.infer

export const CreateRequestValidatorRequestSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe('The name of the to-be-created RequestValidator.'),
  ),
  'validateRequestBody?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
    ),
  ),
  'validateRequestParameters?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
    ),
  ),
}).describe('Creates a RequestValidator of a given RestApi.')

export type CreateRequestValidatorRequest = typeof CreateRequestValidatorRequestSchema.infer

export const CreateResourceRequestSchema = type({
  pathPart: type(StringSchema).and(
    type('unknown').describe('The last path segment for this resource.'),
  ),
}).describe('Requests API Gateway to create a Resource resource.')

export type CreateResourceRequest = typeof CreateResourceRequestSchema.infer

export const CreateRestApiRequestSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the RestApi.')),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the RestApi.'),
  ),
  'version?': type(StringSchema).and(type('unknown').describe('A version identifier for the API.')),
  'cloneFrom?': type(StringSchema).and(
    type('unknown').describe('The ID of the RestApi that you want to clone from.'),
  ),
  'binaryMediaTypes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
    ),
  ),
  'minimumCompressionSize?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
    ),
  ),
  'apiKeySource?': type(ApiKeySourceTypeSchema).and(
    type('unknown').describe(
      'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
    ),
  ),
  'endpointConfiguration?': type(EndpointConfigurationSchema).and(
    type('unknown').describe(
      'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
    ),
  ),
  'policy?': type(StringSchema).and(
    type('unknown').describe(
      'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
  'disableExecuteApiEndpoint?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
    ),
  ),
}).describe('The POST Request to add a new RestApi resource to your collection.')

export type CreateRestApiRequest = typeof CreateRestApiRequestSchema.infer

export const CreateStageRequestSchema = type({
  stageName: type(StringSchema).and(
    type('unknown').describe(
      'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
    ),
  ),
  deploymentId: type(StringSchema).and(
    type('unknown').describe('The identifier of the Deployment resource for the Stage resource.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the Stage resource.'),
  ),
  'cacheClusterEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Whether cache clustering is enabled for the stage.'),
  ),
  'cacheClusterSize?': type(CacheClusterSizeSchema).and(
    type('unknown').describe(
      'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
    ),
  ),
  'variables?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
    ),
  ),
  'documentationVersion?': type(StringSchema).and(
    type('unknown').describe('The version of the associated API documentation.'),
  ),
  'canarySettings?': type(CanarySettingsSchema).and(
    type('unknown').describe('The canary deployment settings of this stage.'),
  ),
  'tracingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether active tracing with X-ray is enabled for the Stage.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
}).describe('Requests API Gateway to create a Stage resource.')

export type CreateStageRequest = typeof CreateStageRequestSchema.infer

export const CreateUsagePlanKeyRequestSchema = type({
  keyId: type(StringSchema).and(
    type('unknown').describe('The identifier of a UsagePlanKey resource for a plan customer.'),
  ),
  keyType: type(StringSchema).and(
    type('unknown').describe('The type of a UsagePlanKey resource for a plan customer.'),
  ),
}).describe(
  'The POST request to create a usage plan key for adding an existing API key to a usage plan.',
)

export type CreateUsagePlanKeyRequest = typeof CreateUsagePlanKeyRequestSchema.infer

export const CreateUsagePlanRequestSchema = type({
  name: type(StringSchema).and(type('unknown').describe('The name of the usage plan.')),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the usage plan.'),
  ),
  'apiStages?': type(ListOfApiStageSchema).and(
    type('unknown').describe('The associated API stages of the usage plan.'),
  ),
  'throttle?': type(ThrottleSettingsSchema).and(
    type('unknown').describe('The throttling limits of the usage plan.'),
  ),
  'quota?': type(QuotaSettingsSchema).and(type('unknown').describe('The quota of the usage plan.')),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
}).describe(
  'The POST request to create a usage plan with the name, description, throttle limits and quota limits, as well as the associated API stages, specified in the payload.',
)

export type CreateUsagePlanRequest = typeof CreateUsagePlanRequestSchema.infer

export const CreateVpcLinkRequestSchema = type({
  name: type(StringSchema).and(
    type('unknown').describe('The name used to label and identify the VPC link.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the VPC link.'),
  ),
  targetArns: type(ListOfStringSchema).and(
    type('unknown').describe(
      'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
    ),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
}).describe(
  "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
)

export type CreateVpcLinkRequest = typeof CreateVpcLinkRequestSchema.infer

export const DeleteApiKeyRequestSchema = type({}).describe(
  'A request to delete the ApiKey resource.',
)

export type DeleteApiKeyRequest = typeof DeleteApiKeyRequestSchema.infer

export const DeleteAuthorizerRequestSchema = type({}).describe(
  'Request to delete an existing Authorizer resource.',
)

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequestSchema.infer

export const DeleteBasePathMappingRequestSchema = type({}).describe(
  'A request to delete the BasePathMapping resource.',
)

export type DeleteBasePathMappingRequest = typeof DeleteBasePathMappingRequestSchema.infer

export const DeleteClientCertificateRequestSchema = type({}).describe(
  'A request to delete the ClientCertificate resource.',
)

export type DeleteClientCertificateRequest = typeof DeleteClientCertificateRequestSchema.infer

export const DeleteDeploymentRequestSchema = type({}).describe(
  'Requests API Gateway to delete a Deployment resource.',
)

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequestSchema.infer

export const DeleteDocumentationPartRequestSchema = type({}).describe(
  'Deletes an existing documentation part of an API.',
)

export type DeleteDocumentationPartRequest = typeof DeleteDocumentationPartRequestSchema.infer

export const DeleteDocumentationVersionRequestSchema = type({}).describe(
  'Deletes an existing documentation version of an API.',
)

export type DeleteDocumentationVersionRequest = typeof DeleteDocumentationVersionRequestSchema.infer

export const DeleteDomainNameRequestSchema = type({}).describe(
  'A request to delete the DomainName resource.',
)

export type DeleteDomainNameRequest = typeof DeleteDomainNameRequestSchema.infer

export const DeleteGatewayResponseRequestSchema = type({}).describe(
  'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
)

export type DeleteGatewayResponseRequest = typeof DeleteGatewayResponseRequestSchema.infer

export const DeleteIntegrationRequestSchema = type({}).describe(
  'Represents a delete integration request.',
)

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequestSchema.infer

export const DeleteIntegrationResponseRequestSchema = type({}).describe(
  'Represents a delete integration response request.',
)

export type DeleteIntegrationResponseRequest = typeof DeleteIntegrationResponseRequestSchema.infer

export const DeleteMethodRequestSchema = type({}).describe(
  'Request to delete an existing Method resource.',
)

export type DeleteMethodRequest = typeof DeleteMethodRequestSchema.infer

export const DeleteMethodResponseRequestSchema = type({}).describe(
  'A request to delete an existing MethodResponse resource.',
)

export type DeleteMethodResponseRequest = typeof DeleteMethodResponseRequestSchema.infer

export const DeleteModelRequestSchema = type({}).describe(
  'Request to delete an existing model in an existing RestApi resource.',
)

export type DeleteModelRequest = typeof DeleteModelRequestSchema.infer

export const DeleteRequestValidatorRequestSchema = type({}).describe(
  'Deletes a specified RequestValidator of a given RestApi.',
)

export type DeleteRequestValidatorRequest = typeof DeleteRequestValidatorRequestSchema.infer

export const DeleteResourceRequestSchema = type({}).describe('Request to delete a Resource.')

export type DeleteResourceRequest = typeof DeleteResourceRequestSchema.infer

export const DeleteRestApiRequestSchema = type({}).describe(
  'Request to delete the specified API from your collection.',
)

export type DeleteRestApiRequest = typeof DeleteRestApiRequestSchema.infer

export const DeleteStageRequestSchema = type({}).describe(
  'Requests API Gateway to delete a Stage resource.',
)

export type DeleteStageRequest = typeof DeleteStageRequestSchema.infer

export const DeleteUsagePlanKeyRequestSchema = type({}).describe(
  'The DELETE request to delete a usage plan key and remove the underlying API key from the associated usage plan.',
)

export type DeleteUsagePlanKeyRequest = typeof DeleteUsagePlanKeyRequestSchema.infer

export const DeleteUsagePlanRequestSchema = type({}).describe(
  'The DELETE request to delete a usage plan of a given plan Id.',
)

export type DeleteUsagePlanRequest = typeof DeleteUsagePlanRequestSchema.infer

export const DeleteVpcLinkRequestSchema = type({}).describe(
  'Deletes an existing VpcLink of a specified identifier.',
)

export type DeleteVpcLinkRequest = typeof DeleteVpcLinkRequestSchema.infer

export const FlushStageAuthorizersCacheRequestSchema = type({}).describe(
  'Request to flush authorizer cache entries on a specified stage.',
)

export type FlushStageAuthorizersCacheRequest = typeof FlushStageAuthorizersCacheRequestSchema.infer

export const FlushStageCacheRequestSchema = type({}).describe(
  "Requests API Gateway to flush a stage's cache.",
)

export type FlushStageCacheRequest = typeof FlushStageCacheRequestSchema.infer

export const GenerateClientCertificateRequestSchema = type({
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the ClientCertificate.'),
  ),
  'tags?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
}).describe('A request to generate a ClientCertificate resource.')

export type GenerateClientCertificateRequest = typeof GenerateClientCertificateRequestSchema.infer

export const GetAccountRequestSchema = type({}).describe(
  'Requests API Gateway to get information about the current Account resource.',
)

export type GetAccountRequest = typeof GetAccountRequestSchema.infer

export const GetApiKeyRequestSchema = type({}).describe(
  'A request to get information about the current ApiKey resource.',
)

export type GetApiKeyRequest = typeof GetApiKeyRequestSchema.infer

export const GetApiKeysRequestSchema = type({}).describe(
  'A request to get information about the current ApiKeys resource.',
)

export type GetApiKeysRequest = typeof GetApiKeysRequestSchema.infer

export const GetAuthorizerRequestSchema = type({}).describe(
  'Request to describe an existing Authorizer resource.',
)

export type GetAuthorizerRequest = typeof GetAuthorizerRequestSchema.infer

export const GetAuthorizersRequestSchema = type({}).describe(
  'Request to describe an existing Authorizers resource.',
)

export type GetAuthorizersRequest = typeof GetAuthorizersRequestSchema.infer

export const GetBasePathMappingRequestSchema = type({}).describe(
  'Request to describe a BasePathMapping resource.',
)

export type GetBasePathMappingRequest = typeof GetBasePathMappingRequestSchema.infer

export const GetBasePathMappingsRequestSchema = type({}).describe(
  'A request to get information about a collection of BasePathMapping resources.',
)

export type GetBasePathMappingsRequest = typeof GetBasePathMappingsRequestSchema.infer

export const GetClientCertificateRequestSchema = type({}).describe(
  'A request to get information about the current ClientCertificate resource.',
)

export type GetClientCertificateRequest = typeof GetClientCertificateRequestSchema.infer

export const GetClientCertificatesRequestSchema = type({}).describe(
  'A request to get information about a collection of ClientCertificate resources.',
)

export type GetClientCertificatesRequest = typeof GetClientCertificatesRequestSchema.infer

export const GetDeploymentRequestSchema = type({}).describe(
  'Requests API Gateway to get information about a Deployment resource.',
)

export type GetDeploymentRequest = typeof GetDeploymentRequestSchema.infer

export const GetDeploymentsRequestSchema = type({}).describe(
  'Requests API Gateway to get information about a Deployments collection.',
)

export type GetDeploymentsRequest = typeof GetDeploymentsRequestSchema.infer

export const GetDocumentationPartRequestSchema = type({}).describe(
  'Gets a specified documentation part of a given API.',
)

export type GetDocumentationPartRequest = typeof GetDocumentationPartRequestSchema.infer

export const LocationStatusTypeSchema = type("'DOCUMENTED' | 'UNDOCUMENTED'")

export type LocationStatusType = typeof LocationStatusTypeSchema.infer

export const GetDocumentationPartsRequestSchema = type({}).describe(
  'Gets the documentation parts of an API. The result may be filtered by the type, name, or path of API entities (targets).',
)

export type GetDocumentationPartsRequest = typeof GetDocumentationPartsRequestSchema.infer

export const GetDocumentationVersionRequestSchema = type({}).describe(
  'Gets a documentation snapshot of an API.',
)

export type GetDocumentationVersionRequest = typeof GetDocumentationVersionRequestSchema.infer

export const GetDocumentationVersionsRequestSchema = type({}).describe(
  'Gets the documentation versions of an API.',
)

export type GetDocumentationVersionsRequest = typeof GetDocumentationVersionsRequestSchema.infer

export const GetDomainNameRequestSchema = type({}).describe(
  'Request to get the name of a DomainName resource.',
)

export type GetDomainNameRequest = typeof GetDomainNameRequestSchema.infer

export const GetDomainNamesRequestSchema = type({}).describe(
  'Request to describe a collection of DomainName resources.',
)

export type GetDomainNamesRequest = typeof GetDomainNamesRequestSchema.infer

export const GetExportRequestSchema = type({}).describe(
  'Request a new export of a RestApi for a particular Stage.',
)

export type GetExportRequest = typeof GetExportRequestSchema.infer

export const GetGatewayResponseRequestSchema = type({}).describe(
  'Gets a GatewayResponse of a specified response type on the given RestApi.',
)

export type GetGatewayResponseRequest = typeof GetGatewayResponseRequestSchema.infer

export const GetGatewayResponsesRequestSchema = type({}).describe(
  'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
)

export type GetGatewayResponsesRequest = typeof GetGatewayResponsesRequestSchema.infer

export const GetIntegrationRequestSchema = type({}).describe(
  'Represents a request to get the integration configuration.',
)

export type GetIntegrationRequest = typeof GetIntegrationRequestSchema.infer

export const GetIntegrationResponseRequestSchema = type({}).describe(
  'Represents a get integration response request.',
)

export type GetIntegrationResponseRequest = typeof GetIntegrationResponseRequestSchema.infer

export const GetMethodRequestSchema = type({}).describe(
  'Request to describe an existing Method resource.',
)

export type GetMethodRequest = typeof GetMethodRequestSchema.infer

export const GetMethodResponseRequestSchema = type({}).describe(
  'Request to describe a MethodResponse resource.',
)

export type GetMethodResponseRequest = typeof GetMethodResponseRequestSchema.infer

export const GetModelRequestSchema = type({}).describe(
  'Request to list information about a model in an existing RestApi resource.',
)

export type GetModelRequest = typeof GetModelRequestSchema.infer

export const GetModelTemplateRequestSchema = type({}).describe(
  'Request to generate a sample mapping template used to transform the payload.',
)

export type GetModelTemplateRequest = typeof GetModelTemplateRequestSchema.infer

export const GetModelsRequestSchema = type({}).describe(
  'Request to list existing Models defined for a RestApi resource.',
)

export type GetModelsRequest = typeof GetModelsRequestSchema.infer

export const GetRequestValidatorRequestSchema = type({}).describe(
  'Gets a RequestValidator of a given RestApi.',
)

export type GetRequestValidatorRequest = typeof GetRequestValidatorRequestSchema.infer

export const GetRequestValidatorsRequestSchema = type({}).describe(
  'Gets the RequestValidators collection of a given RestApi.',
)

export type GetRequestValidatorsRequest = typeof GetRequestValidatorsRequestSchema.infer

export const GetResourceRequestSchema = type({}).describe(
  'Request to list information about a resource.',
)

export type GetResourceRequest = typeof GetResourceRequestSchema.infer

export const GetResourcesRequestSchema = type({}).describe(
  'Request to list information about a collection of resources.',
)

export type GetResourcesRequest = typeof GetResourcesRequestSchema.infer

export const GetRestApiRequestSchema = type({}).describe(
  'The GET request to list an existing RestApi defined for your collection. ',
)

export type GetRestApiRequest = typeof GetRestApiRequestSchema.infer

export const GetRestApisRequestSchema = type({}).describe(
  'The GET request to list existing RestApis defined for your collection.',
)

export type GetRestApisRequest = typeof GetRestApisRequestSchema.infer

export const GetSdkRequestSchema = type({}).describe(
  'Request a new generated client SDK for a RestApi and Stage.',
)

export type GetSdkRequest = typeof GetSdkRequestSchema.infer

export const GetSdkTypeRequestSchema = type({}).describe('Get an SdkType instance.')

export type GetSdkTypeRequest = typeof GetSdkTypeRequestSchema.infer

export const GetSdkTypesRequestSchema = type({}).describe('Get the SdkTypes collection.')

export type GetSdkTypesRequest = typeof GetSdkTypesRequestSchema.infer

export const GetStageRequestSchema = type({}).describe(
  'Requests API Gateway to get information about a Stage resource.',
)

export type GetStageRequest = typeof GetStageRequestSchema.infer

export const GetStagesRequestSchema = type({}).describe(
  'Requests API Gateway to get information about one or more Stage resources.',
)

export type GetStagesRequest = typeof GetStagesRequestSchema.infer

export const GetTagsRequestSchema = type({}).describe(
  'Gets the Tags collection for a given resource.',
)

export type GetTagsRequest = typeof GetTagsRequestSchema.infer

export const GetUsagePlanKeyRequestSchema = type({}).describe(
  'The GET request to get a usage plan key of a given key identifier.',
)

export type GetUsagePlanKeyRequest = typeof GetUsagePlanKeyRequestSchema.infer

export const GetUsagePlanKeysRequestSchema = type({}).describe(
  'The GET request to get all the usage plan keys representing the API keys added to a specified usage plan.',
)

export type GetUsagePlanKeysRequest = typeof GetUsagePlanKeysRequestSchema.infer

export const GetUsagePlanRequestSchema = type({}).describe(
  'The GET request to get a usage plan of a given plan identifier.',
)

export type GetUsagePlanRequest = typeof GetUsagePlanRequestSchema.infer

export const GetUsagePlansRequestSchema = type({}).describe(
  "The GET request to get all the usage plans of the caller's account.",
)

export type GetUsagePlansRequest = typeof GetUsagePlansRequestSchema.infer

export const GetUsageRequestSchema = type({}).describe(
  'The GET request to get the usage data of a usage plan in a specified time interval.',
)

export type GetUsageRequest = typeof GetUsageRequestSchema.infer

export const GetVpcLinkRequestSchema = type({}).describe(
  "Gets a specified VPC link under the caller's account in a region.",
)

export type GetVpcLinkRequest = typeof GetVpcLinkRequestSchema.infer

export const GetVpcLinksRequestSchema = type({}).describe(
  "Gets the VpcLinks collection under the caller's account in a selected region.",
)

export type GetVpcLinksRequest = typeof GetVpcLinksRequestSchema.infer

export const ImportApiKeysRequestSchema = type({
  body: type(BlobSchema).and(
    type('unknown').describe(
      'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
    ),
  ),
}).describe(
  'The POST request to import API keys from an external source, such as a CSV-formatted file.',
)

export type ImportApiKeysRequest = typeof ImportApiKeysRequestSchema.infer

export const PutModeSchema = type("'merge' | 'overwrite'")

export type PutMode = typeof PutModeSchema.infer

export const ImportDocumentationPartsRequestSchema = type({
  body: type(BlobSchema).and(
    type('unknown').describe(
      'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
    ),
  ),
}).describe('Import documentation parts from an external (e.g., OpenAPI) definition file. ')

export type ImportDocumentationPartsRequest = typeof ImportDocumentationPartsRequestSchema.infer

export const ImportRestApiRequestSchema = type({
  body: type(BlobSchema).and(
    type('unknown').describe(
      'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
    ),
  ),
}).describe(
  'A POST request to import an API to API Gateway using an input of an API definition file.',
)

export type ImportRestApiRequest = typeof ImportRestApiRequestSchema.infer

export const ListOfPatchOperationSchema = type(PatchOperationSchema)
  .array()
  .describe(
    'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
  )

export type ListOfPatchOperation = typeof ListOfPatchOperationSchema.infer

export const PutGatewayResponseRequestSchema = type({
  'statusCode?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status code of the GatewayResponse.'),
  ),
  'responseParameters?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
    ),
  ),
  'responseTemplates?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
    ),
  ),
}).describe(
  'Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.',
)

export type PutGatewayResponseRequest = typeof PutGatewayResponseRequestSchema.infer

export const PutIntegrationRequestSchema = type({
  type: type(IntegrationTypeSchema).and(
    type('unknown').describe("Specifies a put integration input's type."),
  ),
  'integrationHttpMethod?': type(StringSchema).and(
    type('unknown').describe('The HTTP method for the integration.'),
  ),
  'uri?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
    ),
  ),
  'connectionType?': type(ConnectionTypeSchema).and(
    type('unknown').describe(
      'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
    ),
  ),
  'connectionId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
    ),
  ),
  'credentials?': type(StringSchema).and(
    type('unknown').describe('Specifies whether credentials are required for a put integration.'),
  ),
  'requestParameters?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
    ),
  ),
  'requestTemplates?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
    ),
  ),
  'passthroughBehavior?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
    ),
  ),
  'cacheNamespace?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
    ),
  ),
  'cacheKeyParameters?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
    ),
  ),
  'contentHandling?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
    ),
  ),
  'timeoutInMillis?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
    ),
  ),
  'tlsConfig?': TlsConfigSchema,
}).describe("Sets up a method's integration.")

export type PutIntegrationRequest = typeof PutIntegrationRequestSchema.infer

export const PutIntegrationResponseRequestSchema = type({
  'selectionPattern?': type(StringSchema).and(
    type('unknown').describe('Specifies the selection pattern of a put integration response.'),
  ),
  'responseParameters?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
    ),
  ),
  'responseTemplates?': type(MapOfStringToStringSchema).and(
    type('unknown').describe("Specifies a put integration response's templates."),
  ),
  'contentHandling?': type(ContentHandlingStrategySchema).and(
    type('unknown').describe(
      '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
    ),
  ),
}).describe('Represents a put integration response request.')

export type PutIntegrationResponseRequest = typeof PutIntegrationResponseRequestSchema.infer

export const PutMethodRequestSchema = type({
  authorizationType: type(StringSchema).and(
    type('unknown').describe(
      "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
    ),
  ),
  'authorizerId?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
    ),
  ),
  'apiKeyRequired?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the method required a valid ApiKey.'),
  ),
  'operationName?': type(StringSchema).and(
    type('unknown').describe(
      'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
    ),
  ),
  'requestParameters?': type(MapOfStringToBooleanSchema).and(
    type('unknown').describe(
      'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
    ),
  ),
  'requestModels?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
    ),
  ),
  'requestValidatorId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of a RequestValidator for validating the method request.',
    ),
  ),
  'authorizationScopes?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
    ),
  ),
}).describe('Request to add a method to an existing Resource resource.')

export type PutMethodRequest = typeof PutMethodRequestSchema.infer

export const PutMethodResponseRequestSchema = type({
  'responseParameters?': type(MapOfStringToBooleanSchema).and(
    type('unknown').describe(
      "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
    ),
  ),
  'responseModels?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
    ),
  ),
}).describe('Request to add a MethodResponse to an existing Method resource.')

export type PutMethodResponseRequest = typeof PutMethodResponseRequestSchema.infer

export const PutRestApiRequestSchema = type({
  body: type(BlobSchema).and(
    type('unknown').describe(
      'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
    ),
  ),
}).describe(
  'A PUT request to update an existing API, with external API definitions specified as the request body.',
)

export type PutRestApiRequest = typeof PutRestApiRequestSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
    ),
  ),
}).describe('Adds or updates a tag on a given resource.')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TestInvokeAuthorizerRequestSchema = type({
  'headers?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
    ),
  ),
  'multiValueHeaders?': type(MapOfStringToListSchema).and(
    type('unknown').describe(
      'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
    ),
  ),
  'pathWithQueryString?': type(StringSchema).and(
    type('unknown').describe(
      'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
    ),
  ),
  'body?': type(StringSchema).and(
    type('unknown').describe('The simulated request body of an incoming invocation request.'),
  ),
  'stageVariables?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
    ),
  ),
  'additionalContext?': type(MapOfStringToStringSchema).and(
    type('unknown').describe('A key-value map of additional context variables.'),
  ),
}).describe('Make a request to simulate the invocation of an Authorizer.')

export type TestInvokeAuthorizerRequest = typeof TestInvokeAuthorizerRequestSchema.infer

export const TestInvokeMethodRequestSchema = type({
  'pathWithQueryString?': type(StringSchema).and(
    type('unknown').describe(
      'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
    ),
  ),
  'body?': type(StringSchema).and(
    type('unknown').describe('The simulated request body of an incoming invocation request.'),
  ),
  'headers?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map of headers to simulate an incoming invocation request.',
    ),
  ),
  'multiValueHeaders?': type(MapOfStringToListSchema).and(
    type('unknown').describe(
      'The headers as a map from string to list of values to simulate an incoming invocation request.',
    ),
  ),
  'clientCertificateId?': type(StringSchema).and(
    type('unknown').describe(
      'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
    ),
  ),
  'stageVariables?': type(MapOfStringToStringSchema).and(
    type('unknown').describe(
      'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
    ),
  ),
}).describe('Make a request to simulate the invocation of a Method.')

export type TestInvokeMethodRequest = typeof TestInvokeMethodRequestSchema.infer

export const UntagResourceRequestSchema = type({}).describe('Removes a tag from a given resource.')

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAccountRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Requests API Gateway to change information about the current Account resource.')

export type UpdateAccountRequest = typeof UpdateAccountRequestSchema.infer

export const UpdateApiKeyRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('A request to change information about an ApiKey resource.')

export type UpdateApiKeyRequest = typeof UpdateApiKeyRequestSchema.infer

export const UpdateAuthorizerRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Request to update an existing Authorizer resource.')

export type UpdateAuthorizerRequest = typeof UpdateAuthorizerRequestSchema.infer

export const UpdateBasePathMappingRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('A request to change information about the BasePathMapping resource.')

export type UpdateBasePathMappingRequest = typeof UpdateBasePathMappingRequestSchema.infer

export const UpdateClientCertificateRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('A request to change information about an ClientCertificate resource.')

export type UpdateClientCertificateRequest = typeof UpdateClientCertificateRequestSchema.infer

export const UpdateDeploymentRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Requests API Gateway to change information about a Deployment resource.')

export type UpdateDeploymentRequest = typeof UpdateDeploymentRequestSchema.infer

export const UpdateDocumentationPartRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Updates an existing documentation part of a given API.')

export type UpdateDocumentationPartRequest = typeof UpdateDocumentationPartRequestSchema.infer

export const UpdateDocumentationVersionRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Updates an existing documentation version of an API.')

export type UpdateDocumentationVersionRequest = typeof UpdateDocumentationVersionRequestSchema.infer

export const UpdateDomainNameRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('A request to change information about the DomainName resource.')

export type UpdateDomainNameRequest = typeof UpdateDomainNameRequestSchema.infer

export const UpdateGatewayResponseRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Updates a GatewayResponse of a specified response type on the given RestApi.')

export type UpdateGatewayResponseRequest = typeof UpdateGatewayResponseRequestSchema.infer

export const UpdateIntegrationRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Represents an update integration request.')

export type UpdateIntegrationRequest = typeof UpdateIntegrationRequestSchema.infer

export const UpdateIntegrationResponseRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Represents an update integration response request.')

export type UpdateIntegrationResponseRequest = typeof UpdateIntegrationResponseRequestSchema.infer

export const UpdateMethodRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Request to update an existing Method resource.')

export type UpdateMethodRequest = typeof UpdateMethodRequestSchema.infer

export const UpdateMethodResponseRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('A request to update an existing MethodResponse resource.')

export type UpdateMethodResponseRequest = typeof UpdateMethodResponseRequestSchema.infer

export const UpdateModelRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Request to update an existing model in an existing RestApi resource.')

export type UpdateModelRequest = typeof UpdateModelRequestSchema.infer

export const UpdateRequestValidatorRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Updates a RequestValidator of a given RestApi.')

export type UpdateRequestValidatorRequest = typeof UpdateRequestValidatorRequestSchema.infer

export const UpdateResourceRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Request to change information about a Resource resource.')

export type UpdateResourceRequest = typeof UpdateResourceRequestSchema.infer

export const UpdateRestApiRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Request to update an existing RestApi resource in your collection.')

export type UpdateRestApiRequest = typeof UpdateRestApiRequestSchema.infer

export const UpdateStageRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Requests API Gateway to change information about a Stage resource.')

export type UpdateStageRequest = typeof UpdateStageRequestSchema.infer

export const UpdateUsagePlanRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('The PATCH request to update a usage plan of a given plan Id.')

export type UpdateUsagePlanRequest = typeof UpdateUsagePlanRequestSchema.infer

export const UpdateUsageRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe(
  'The PATCH request to grant a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
)

export type UpdateUsageRequest = typeof UpdateUsageRequestSchema.infer

export const UpdateVpcLinkRequestSchema = type({
  'patchOperations?': type(ListOfPatchOperationSchema).and(
    type('unknown').describe(
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
    ),
  ),
}).describe('Updates an existing VpcLink of a specified identifier.')

export type UpdateVpcLinkRequest = typeof UpdateVpcLinkRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getApikeysHandler = defineHandler({
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
      'customerId?': 'string',
      'includeValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiKeysSchema['~standard'] },
})

export const postApikeysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name of the ApiKey.'),
      'description?': type('string').describe('The description of the ApiKey.'),
      'enabled?': type('boolean').describe('Specifies whether the ApiKey can be used by callers.'),
      'generateDistinctId?': type('boolean').describe(
        'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
      ),
      'value?': type('string').describe('Specifies a value of the API key.'),
      'stageKeys?': type(StageKeySchema)
        .array()
        .describe('DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.'),
      'customerId?': type('string').describe(
        'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getApikeysApiKeyHandler = defineHandler({
  param: { '~standard': type({ api_Key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeValue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const deleteApikeysApiKeyHandler = defineHandler({
  param: { '~standard': type({ api_Key: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchApikeysApiKeyHandler = defineHandler({
  param: { '~standard': type({ api_Key: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getRestapisRestapiIdAuthorizersHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': AuthorizersSchema['~standard'] },
})

export const postRestapisRestapiIdAuthorizersHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the authorizer.'),
      type: type("'TOKEN' | 'REQUEST' | 'COGNITO_USER_POOLS'").describe(
        'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
      ),
      'providerARNs?': type(ProviderARNSchema)
        .array()
        .describe(
          'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
        ),
      'authType?': type('string').describe(
        'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
      ),
      'authorizerUri?': type('string').describe(
        "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
      ),
      'authorizerCredentials?': type('string').describe(
        "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
      ),
      'identitySource?': type('string').describe(
        'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
      ),
      'identityValidationExpression?': type('string').describe(
        "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
      ),
      'authorizerResultTtlInSeconds?': type('number.integer').describe(
        'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
      ),
    })['~standard'],
  },
  response: { '~standard': AuthorizerSchema['~standard'] },
})

export const getRestapisRestapiIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeploymentsSchema['~standard'] },
})

export const postRestapisRestapiIdDeploymentsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'stageName?': type('string').describe(
        'The name of the Stage resource for the Deployment resource to create.',
      ),
      'stageDescription?': type('string').describe(
        'The description of the Stage resource for the Deployment resource to create.',
      ),
      'description?': type('string').describe(
        'The description for the Deployment resource to create.',
      ),
      'cacheClusterEnabled?': type('boolean').describe(
        'Enables a cache cluster for the Stage resource specified in the input.',
      ),
      'cacheClusterSize?': type(
        "'0.5' | '1.6' | '6.1' | '13.5' | '28.4' | '58.2' | '118' | '237'",
      ).describe('Returns the size of the CacheCluster.'),
      'variables?': type({ '[string]': StringSchema }).describe(
        'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
      ),
      'canarySettings?': type({
        'percentTraffic?': type(DoubleSchema).and(
          type('unknown').describe(
            'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
          ),
        ),
        'stageVariableOverrides?': type(MapOfStringToStringSchema).and(
          type('unknown').describe(
            'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
          ),
        ),
        'useStageCache?': type(BooleanSchema).and(
          type('unknown').describe(
            'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
          ),
        ),
      }).describe('The input configuration for a canary deployment.'),
      'tracingEnabled?': type('boolean').describe(
        'Specifies whether active tracing with X-ray is enabled for the Stage.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?':
        "'API' | 'AUTHORIZER' | 'MODEL' | 'RESOURCE' | 'METHOD' | 'PATH_PARAMETER' | 'QUERY_PARAMETER' | 'REQUEST_HEADER' | 'REQUEST_BODY' | 'RESPONSE' | 'RESPONSE_HEADER' | 'RESPONSE_BODY'",
      'name?': 'string',
      'path?': 'string',
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'locationStatus?': "'DOCUMENTED' | 'UNDOCUMENTED'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DocumentationPartsSchema['~standard'] },
})

export const putRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'mode?': "'merge' | 'overwrite'",
      'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe(
        'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentationPartIdsSchema['~standard'] },
})

export const postRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      location: type({
        'type?': type(DocumentationPartTypeSchema).and(
          type('unknown').describe(
            'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
          ),
        ),
        'path?': type(StringSchema).and(
          type('unknown').describe(
            "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
          ),
        ),
        'method?': type(StringSchema).and(
          type('unknown').describe(
            "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
          ),
        ),
        'statusCode?': type(DocumentationPartLocationStatusCodeSchema).and(
          type('unknown').describe(
            "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
          ),
        ),
        'name?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
          ),
        ),
      }).describe('Specifies the target API entity to which the documentation applies.'),
      properties: type('string').describe(
        'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentationPartSchema['~standard'] },
})

export const getRestapisRestapiIdDocumentationVersionsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DocumentationVersionsSchema['~standard'] },
})

export const postRestapisRestapiIdDocumentationVersionsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      documentationVersion: type('string').describe('The version identifier of the new snapshot.'),
      'stageName?': type('string').describe(
        'The stage name to be associated with the new documentation snapshot.',
      ),
      'description?': type('string').describe(
        'A description about the new documentation snapshot.',
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentationVersionSchema['~standard'] },
})

export const getRestapisRestapiIdModelsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelsSchema['~standard'] },
})

export const postRestapisRestapiIdModelsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the model. Must be alphanumeric.'),
      'description?': type('string').describe('The description of the model.'),
      'schema?': type('string').describe(
        'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
      ),
      contentType: type('string').describe('The content-type for the model.'),
    })['~standard'],
  },
  response: { '~standard': ModelSchema['~standard'] },
})

export const getRestapisRestapiIdRequestvalidatorsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': RequestValidatorsSchema['~standard'] },
})

export const postRestapisRestapiIdRequestvalidatorsHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name of the to-be-created RequestValidator.'),
      'validateRequestBody?': type('boolean').describe(
        'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
      ),
      'validateRequestParameters?': type('boolean').describe(
        'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
      ),
    })['~standard'],
  },
  response: { '~standard': RequestValidatorSchema['~standard'] },
})

export const postRestapisRestapiIdResourcesParentIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', parent_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      pathPart: type('string').describe('The last path segment for this resource.'),
    })['~standard'],
  },
  response: { '~standard': ResourceSchema['~standard'] },
})

export const getRestapisHandler = defineHandler({
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': RestApisSchema['~standard'] },
})

export const postRestapisHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the RestApi.'),
      'description?': type('string').describe('The description of the RestApi.'),
      'version?': type('string').describe('A version identifier for the API.'),
      'cloneFrom?': type('string').describe('The ID of the RestApi that you want to clone from.'),
      'binaryMediaTypes?': type(StringSchema)
        .array()
        .describe(
          'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
        ),
      'minimumCompressionSize?': type('number.integer').describe(
        'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
      ),
      'apiKeySource?': type("'HEADER' | 'AUTHORIZER'").describe(
        'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
      ),
      'endpointConfiguration?': type({
        'types?': type(ListOfEndpointTypeSchema).and(
          type('unknown').describe(
            'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
          ),
        ),
        'vpcEndpointIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
          ),
        ),
      }).describe(
        'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
      ),
      'policy?': type('string').describe(
        'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
      'disableExecuteApiEndpoint?': type('boolean').describe(
        'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
      ),
    })['~standard'],
  },
  response: { '~standard': RestApiSchema['~standard'] },
})

export const getRestapisRestapiIdStagesHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'deploymentId?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StagesSchema['~standard'] },
})

export const postRestapisRestapiIdStagesHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      stageName: type('string').describe(
        'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
      ),
      deploymentId: type('string').describe(
        'The identifier of the Deployment resource for the Stage resource.',
      ),
      'description?': type('string').describe('The description of the Stage resource.'),
      'cacheClusterEnabled?': type('boolean').describe(
        'Whether cache clustering is enabled for the stage.',
      ),
      'cacheClusterSize?': type(
        "'0.5' | '1.6' | '6.1' | '13.5' | '28.4' | '58.2' | '118' | '237'",
      ).describe('Returns the size of the CacheCluster.'),
      'variables?': type({ '[string]': StringSchema }).describe(
        'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
      ),
      'documentationVersion?': type('string').describe(
        'The version of the associated API documentation.',
      ),
      'canarySettings?': type({
        'percentTraffic?': type(DoubleSchema).and(
          type('unknown').describe(
            'The percent (0-100) of traffic diverted to a canary deployment.',
          ),
        ),
        'deploymentId?': type(StringSchema).and(
          type('unknown').describe('The ID of the canary deployment.'),
        ),
        'stageVariableOverrides?': type(MapOfStringToStringSchema).and(
          type('unknown').describe(
            'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
          ),
        ),
        'useStageCache?': type(BooleanSchema).and(
          type('unknown').describe(
            'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
          ),
        ),
      }).describe('Configuration settings of a canary deployment.'),
      'tracingEnabled?': type('boolean').describe(
        'Specifies whether active tracing with X-ray is enabled for the Stage.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': StageSchema['~standard'] },
})

export const getRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', authorizer_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': AuthorizerSchema['~standard'] },
})

export const postRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', authorizer_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'headers?': type({ '[string]': StringSchema }).describe(
        'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
      ),
      'multiValueHeaders?': type({ '[string]': ListOfStringSchema }).describe(
        'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
      ),
      'pathWithQueryString?': type('string').describe(
        'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
      ),
      'body?': type('string').describe(
        'The simulated request body of an incoming invocation request.',
      ),
      'stageVariables?': type({ '[string]': StringSchema }).describe(
        'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
      ),
      'additionalContext?': type({ '[string]': StringSchema }).describe(
        'A key-value map of additional context variables.',
      ),
    })['~standard'],
  },
  response: { '~standard': TestInvokeAuthorizerResponseSchema['~standard'] },
})

export const deleteRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', authorizer_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', authorizer_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': AuthorizerSchema['~standard'] },
})

export const getRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', deployment_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const deleteRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', deployment_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', deployment_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeploymentSchema['~standard'] },
})

export const getRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', part_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DocumentationPartSchema['~standard'] },
})

export const deleteRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', part_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', part_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': DocumentationPartSchema['~standard'] },
})

export const getRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', doc_version: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DocumentationVersionSchema['~standard'] },
})

export const deleteRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', doc_version: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', doc_version: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': DocumentationVersionSchema['~standard'] },
})

export const getRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: {
    '~standard': type({
      restapi_id: 'string',
      response_type: type.enumerated(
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
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GatewayResponseSchema['~standard'] },
})

export const putRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: {
    '~standard': type({
      restapi_id: 'string',
      response_type: type.enumerated(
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
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'statusCode?': type('string')
        .and(/[1-5]\d\d/)
        .describe('The status code.'),
      'responseParameters?': type({ '[string]': StringSchema }).describe(
        'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
      ),
      'responseTemplates?': type({ '[string]': StringSchema }).describe(
        'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
      ),
    })['~standard'],
  },
  response: { '~standard': GatewayResponseSchema['~standard'] },
})

export const deleteRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: {
    '~standard': type({
      restapi_id: 'string',
      response_type: type.enumerated(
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
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: {
    '~standard': type({
      restapi_id: 'string',
      response_type: type.enumerated(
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
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': GatewayResponseSchema['~standard'] },
})

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: {
      '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': IntegrationSchema['~standard'] },
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: {
      '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        type: type("'HTTP' | 'AWS' | 'MOCK' | 'HTTP_PROXY' | 'AWS_PROXY'").describe(
          'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
        ),
        'httpMethod?': type('string').describe('The HTTP method for the integration.'),
        'uri?': type('string').describe(
          'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
        ),
        'connectionType?': type("'INTERNET' | 'VPC_LINK'").describe(
          'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
        ),
        'connectionId?': type('string').describe(
          'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
        ),
        'credentials?': type('string').describe(
          'Specifies whether credentials are required for a put integration.',
        ),
        'requestParameters?': type({ '[string]': StringSchema }).describe(
          'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
        ),
        'requestTemplates?': type({ '[string]': StringSchema }).describe(
          'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
        ),
        'passthroughBehavior?': type('string').describe(
          'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
        ),
        'cacheNamespace?': type('string').describe(
          'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
        ),
        'cacheKeyParameters?': type(StringSchema)
          .array()
          .describe(
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          ),
        'contentHandling?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
        ),
        'timeoutInMillis?': type('number.integer').describe(
          'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
        ),
        'tlsConfig?': type({
          'insecureSkipVerification?': type(BooleanSchema).and(
            type('unknown').describe(
              "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
            ),
          ),
        }).describe('Specifies the TLS configuration for an integration.'),
      })['~standard'],
    },
    response: { '~standard': IntegrationSchema['~standard'] },
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: {
      '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: {
      '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      })['~standard'],
    },
    response: { '~standard': IntegrationSchema['~standard'] },
  })

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': IntegrationResponseSchema['~standard'] },
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'selectionPattern?': type('string').describe(
          'Specifies the selection pattern of a put integration response.',
        ),
        'responseParameters?': type({ '[string]': StringSchema }).describe(
          'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
        ),
        'responseTemplates?': type({ '[string]': StringSchema }).describe(
          "Specifies a put integration response's templates.",
        ),
        'contentHandling?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
        ),
      })['~standard'],
    },
    response: { '~standard': IntegrationResponseSchema['~standard'] },
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      })['~standard'],
    },
    response: { '~standard': IntegrationResponseSchema['~standard'] },
  })

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': MethodSchema['~standard'] },
})

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      authorizationType: type('string').describe(
        "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
      ),
      'authorizerId?': type('string').describe(
        'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
      ),
      'apiKeyRequired?': type('boolean').describe(
        'Specifies whether the method required a valid ApiKey.',
      ),
      'operationName?': type('string').describe(
        'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
      ),
      'requestParameters?': type({ '[string]': NullableBooleanSchema }).describe(
        'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
      ),
      'requestModels?': type({ '[string]': StringSchema }).describe(
        "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
      ),
      'requestValidatorId?': type('string').describe(
        'The identifier of a RequestValidator for validating the method request.',
      ),
      'authorizationScopes?': type(StringSchema)
        .array()
        .describe(
          'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        ),
    })['~standard'],
  },
  response: { '~standard': MethodSchema['~standard'] },
})

export const postRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'pathWithQueryString?': type('string').describe(
        'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
      ),
      'body?': type('string').describe(
        'The simulated request body of an incoming invocation request.',
      ),
      'headers?': type({ '[string]': StringSchema }).describe(
        'A key-value map of headers to simulate an incoming invocation request.',
      ),
      'multiValueHeaders?': type({ '[string]': ListOfStringSchema }).describe(
        'The headers as a map from string to list of values to simulate an incoming invocation request.',
      ),
      'clientCertificateId?': type('string').describe(
        'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
      ),
      'stageVariables?': type({ '[string]': StringSchema }).describe(
        'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
      ),
    })['~standard'],
  },
  response: { '~standard': TestInvokeMethodResponseSchema['~standard'] },
})

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', resource_id: 'string', http_method: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': MethodSchema['~standard'] },
})

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': MethodResponseSchema['~standard'] },
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'responseParameters?': type({ '[string]': NullableBooleanSchema }).describe(
          "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
        ),
        'responseModels?': type({ '[string]': StringSchema }).describe(
          "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
        ),
      })['~standard'],
    },
    response: { '~standard': MethodResponseSchema['~standard'] },
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
  })

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        restapi_id: 'string',
        resource_id: 'string',
        http_method: 'string',
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      })['~standard'],
    },
    response: { '~standard': MethodResponseSchema['~standard'] },
  })

export const getRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', model_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'flatten?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelSchema['~standard'] },
})

export const deleteRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', model_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', model_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': ModelSchema['~standard'] },
})

export const getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', requestvalidator_id: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': RequestValidatorSchema['~standard'] },
})

export const deleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', requestvalidator_id: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', requestvalidator_id: 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': RequestValidatorSchema['~standard'] },
})

export const getRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', resource_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResourceSchema['~standard'] },
})

export const deleteRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', resource_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', resource_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': ResourceSchema['~standard'] },
})

export const getRestapisRestapiIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': RestApiSchema['~standard'] },
})

export const putRestapisRestapiIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'mode?': "'merge' | 'overwrite'",
      'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parameters?': type({ '[string]': StringSchema }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe(
        'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': RestApiSchema['~standard'] },
})

export const deleteRestapisRestapiIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': RestApiSchema['~standard'] },
})

export const getRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', stage_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StageSchema['~standard'] },
})

export const deleteRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', stage_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', stage_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': StageSchema['~standard'] },
})

export const deleteRestapisRestapiIdStagesStageNameCacheAuthorizersHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', stage_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const deleteRestapisRestapiIdStagesStageNameCacheDataHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', stage_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getRestapisRestapiIdStagesStageNameExportsExportTypeHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', stage_name: 'string', export_type: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'parameters?': type({ '[string]': StringSchema }) })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'accept?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportResponseSchema['~standard'] },
})

export const getRestapisRestapiIdGatewayresponsesHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GatewayResponsesSchema['~standard'] },
})

export const getRestapisRestapiIdModelsModelNameDefaultTemplateHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string', model_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': TemplateSchema['~standard'] },
})

export const getRestapisRestapiIdResourcesHandler = defineHandler({
  param: { '~standard': type({ restapi_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResourcesSchema['~standard'] },
})

export const getRestapisRestapiIdStagesStageNameSdksSdkTypeHandler = defineHandler({
  param: {
    '~standard': type({ restapi_id: 'string', stage_name: 'string', sdk_type: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'parameters?': type({ '[string]': StringSchema }) })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': SdkResponseSchema['~standard'] },
})

export const getDomainnamesDomainNameBasepathmappingsHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': BasePathMappingsSchema['~standard'] },
})

export const postDomainnamesDomainNameBasepathmappingsHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'basePath?': type('string').describe(
        "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
      ),
      restApiId: type('string').describe('The string identifier of the associated RestApi.'),
      'stage?': type('string').describe(
        "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
      ),
    })['~standard'],
  },
  response: { '~standard': BasePathMappingSchema['~standard'] },
})

export const getDomainnamesHandler = defineHandler({
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DomainNamesSchema['~standard'] },
})

export const postDomainnamesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      domainName: type('string').describe('The name of the DomainName resource.'),
      'certificateName?': type('string').describe(
        'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
      ),
      'certificateBody?': type('string').describe(
        '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
      ),
      'certificatePrivateKey?': type('string').describe(
        "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
      ),
      'certificateChain?': type('string').describe(
        '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
      ),
      'certificateArn?': type('string').describe(
        'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
      ),
      'regionalCertificateName?': type('string').describe(
        'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
      ),
      'regionalCertificateArn?': type('string').describe(
        'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
      ),
      'endpointConfiguration?': type({
        'types?': type(ListOfEndpointTypeSchema).and(
          type('unknown').describe(
            'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
          ),
        ),
        'vpcEndpointIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
          ),
        ),
      }).describe(
        'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
      'securityPolicy?': type("'TLS_1_0' | 'TLS_1_2'").describe(
        'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
      ),
      'mutualTlsAuthentication?': type({
        'truststoreUri?': type(StringSchema).and(
          type('unknown').describe(
            'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
          ),
        ),
        'truststoreVersion?': type(StringSchema).and(
          type('unknown').describe(
            'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
          ),
        ),
      }).describe(
        'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
      ),
      'ownershipVerificationCertificateArn?': type('string').describe(
        'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
      ),
    })['~standard'],
  },
  response: { '~standard': DomainNameSchema['~standard'] },
})

export const getDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string', base_path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': BasePathMappingSchema['~standard'] },
})

export const deleteDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string', base_path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string', base_path: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': BasePathMappingSchema['~standard'] },
})

export const getDomainnamesDomainNameHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DomainNameSchema['~standard'] },
})

export const deleteDomainnamesDomainNameHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchDomainnamesDomainNameHandler = defineHandler({
  param: { '~standard': type({ domain_name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': DomainNameSchema['~standard'] },
})

export const getUsageplansHandler = defineHandler({
  query: {
    '~standard': type({
      'position?': 'string',
      'keyId?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsagePlansSchema['~standard'] },
})

export const postUsageplansHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the usage plan.'),
      'description?': type('string').describe('The description of the usage plan.'),
      'apiStages?': type(ApiStageSchema)
        .array()
        .describe('The associated API stages of the usage plan.'),
      'throttle?': type({
        'burstLimit?': type(IntegerSchema).and(
          type('unknown').describe(
            'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
          ),
        ),
        'rateLimit?': type(DoubleSchema).and(
          type('unknown').describe('The API target request rate limit.'),
        ),
      }).describe(' The API request rate limits.'),
      'quota?': type({
        'limit?': type(IntegerSchema).and(
          type('unknown').describe(
            'The target maximum number of requests that can be made in a given time period.',
          ),
        ),
        'offset?': type(IntegerSchema).and(
          type('unknown').describe(
            'The number of requests subtracted from the given limit in the initial time period.',
          ),
        ),
        'period?': type(QuotaPeriodTypeSchema).and(
          type('unknown').describe(
            'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
          ),
        ),
      }).describe('Quotas configured for a usage plan.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': UsagePlanSchema['~standard'] },
})

export const getUsageplansUsageplanIdKeysHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsagePlanKeysSchema['~standard'] },
})

export const postUsageplansUsageplanIdKeysHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      keyId: type('string').describe(
        'The identifier of a UsagePlanKey resource for a plan customer.',
      ),
      keyType: type('string').describe('The type of a UsagePlanKey resource for a plan customer.'),
    })['~standard'],
  },
  response: { '~standard': UsagePlanKeySchema['~standard'] },
})

export const getUsageplansUsageplanIdHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsagePlanSchema['~standard'] },
})

export const deleteUsageplansUsageplanIdHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchUsageplansUsageplanIdHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': UsagePlanSchema['~standard'] },
})

export const getUsageplansUsageplanIdKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string', keyId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsagePlanKeySchema['~standard'] },
})

export const deleteUsageplansUsageplanIdKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string', keyId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getUsageplansUsageplanIdUsageStartDateEndDateHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'keyId?': 'string',
      startDate: 'string',
      endDate: 'string',
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsageSchema['~standard'] },
})

export const patchUsageplansUsageplanIdKeysKeyIdUsageHandler = defineHandler({
  param: { '~standard': type({ usageplanId: 'string', keyId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': UsageSchema['~standard'] },
})

export const getVpclinksHandler = defineHandler({
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': VpcLinksSchema['~standard'] },
})

export const postVpclinksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('The name used to label and identify the VPC link.'),
      'description?': type('string').describe('The description of the VPC link.'),
      targetArns: type(StringSchema)
        .array()
        .describe(
          'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
        ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': VpcLinkSchema['~standard'] },
})

export const getVpclinksVpclinkIdHandler = defineHandler({
  param: { '~standard': type({ vpclink_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': VpcLinkSchema['~standard'] },
})

export const deleteVpclinksVpclinkIdHandler = defineHandler({
  param: { '~standard': type({ vpclink_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchVpclinksVpclinkIdHandler = defineHandler({
  param: { '~standard': type({ vpclink_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': VpcLinkSchema['~standard'] },
})

export const getClientcertificatesClientcertificateIdHandler = defineHandler({
  param: { '~standard': type({ clientcertificate_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClientCertificateSchema['~standard'] },
})

export const deleteClientcertificatesClientcertificateIdHandler = defineHandler({
  param: { '~standard': type({ clientcertificate_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchClientcertificatesClientcertificateIdHandler = defineHandler({
  param: { '~standard': type({ clientcertificate_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': ClientCertificateSchema['~standard'] },
})

export const getClientcertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClientCertificatesSchema['~standard'] },
})

export const postClientcertificatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string').describe('The description of the ClientCertificate.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    })['~standard'],
  },
  response: { '~standard': ClientCertificateSchema['~standard'] },
})

export const getAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const patchAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'patchOperations?': type(PatchOperationSchema)
        .array()
        .describe(
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        ),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getSdktypesSdktypeIdHandler = defineHandler({
  param: { '~standard': type({ sdktype_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': SdkTypeSchema['~standard'] },
})

export const getSdktypesHandler = defineHandler({
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': SdkTypesSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resource_arn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'position?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': TagsSchema['~standard'] },
})

export const putTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resource_arn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      ),
    })['~standard'],
  },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resource_arn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postApikeysModeImportFormatHandler = defineHandler({
  query: {
    '~standard': type({
      format: "'csv'",
      'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      mode: "'import'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe(
        'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApiKeyIdsSchema['~standard'] },
})

export const postRestapisModeImportHandler = defineHandler({
  query: {
    '~standard': type({
      'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parameters?': type({ '[string]': StringSchema }),
      mode: "'import'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe(
        'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      ),
    })['~standard'],
  },
  response: { '~standard': RestApiSchema['~standard'] },
})
