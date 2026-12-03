import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const MapOfStringToStringSchema = z.record(z.string(), StringSchema)

export type MapOfStringToString = z.infer<typeof MapOfStringToStringSchema>

export const ApiKeySchema = z
  .object({
    id: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of the API Key.' }))
      .exactOptional(),
    value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the API Key.' }))
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the API Key.' }))
      .exactOptional(),
    customerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the API Key.' }))
      .exactOptional(),
    enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the API Key can be used by callers.' }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the API Key was created.' }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the API Key was last updated.' }),
      )
      .exactOptional(),
    stageKeys: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'A list of Stage resources that are associated with the ApiKey resource.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A resource that can be distributed to callers for executing Method resources that require an API key. API keys can be mapped to any Stage on any RestApi, which indicates that the callers with the API key can make requests to that stage.',
  })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const StageKeySchema = z
  .object({
    restApiId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The string identifier of the associated RestApi.' }),
      )
      .exactOptional(),
    stageName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The stage name associated with the stage key.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A reference to a unique stage identified in the format <code>{restApiId}/{stage}</code>.',
  })

export type StageKey = z.infer<typeof StageKeySchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const AuthorizerTypeSchema = z
  .enum(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS'])
  .meta({
    description:
      'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
  })

export type AuthorizerType = z.infer<typeof AuthorizerTypeSchema>

export const ProviderARNSchema = z.string()

export type ProviderARN = z.infer<typeof ProviderARNSchema>

export const ListOfARNsSchema = z.array(ProviderARNSchema)

export type ListOfARNs = z.infer<typeof ListOfARNsSchema>

export const NullableIntegerSchema = z.int()

export type NullableInteger = z.infer<typeof NullableIntegerSchema>

export const AuthorizerSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the authorizer resource.' }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the authorizer.' }))
      .exactOptional(),
    type: z
      .intersection(
        AuthorizerTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
          }),
      )
      .exactOptional(),
    providerARNs: z
      .intersection(
        ListOfARNsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
          }),
      )
      .exactOptional(),
    authType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
          }),
      )
      .exactOptional(),
    authorizerUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
          }),
      )
      .exactOptional(),
    authorizerCredentials: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
          }),
      )
      .exactOptional(),
    identitySource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth</code>, <code>method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional. ',
          }),
      )
      .exactOptional(),
    identityValidationExpression: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
          }),
      )
      .exactOptional(),
    authorizerResultTtlInSeconds: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an authorization layer for methods. If enabled on a method, API Gateway will activate the authorizer when a client calls the method.',
  })

export type Authorizer = z.infer<typeof AuthorizerSchema>

export const BasePathMappingSchema = z
  .object({
    basePath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The base path name that callers of the API must provide as part of the URL after the domain name.',
          }),
      )
      .exactOptional(),
    restApiId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The string identifier of the associated RestApi.' }),
      )
      .exactOptional(),
    stage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the associated stage.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the base path that callers of the API must provide as part of the URL after the domain name.',
  })

export type BasePathMapping = z.infer<typeof BasePathMappingSchema>

export const MethodSnapshotSchema = z
  .object({
    authorizationType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
          }),
      )
      .exactOptional(),
    apiKeyRequired: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the method requires a valid ApiKey.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a summary of a Method resource, given a particular date and time.',
  })

export type MethodSnapshot = z.infer<typeof MethodSnapshotSchema>

export const MapOfMethodSnapshotSchema = z.record(z.string(), MethodSnapshotSchema)

export type MapOfMethodSnapshot = z.infer<typeof MapOfMethodSnapshotSchema>

export const PathToMapOfMethodSnapshotSchema = z.record(z.string(), MapOfMethodSnapshotSchema)

export type PathToMapOfMethodSnapshot = z.infer<typeof PathToMapOfMethodSnapshotSchema>

export const DeploymentSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the deployment resource.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description for the deployment resource.' }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time that the deployment resource was created.' }),
      )
      .exactOptional(),
    apiSummary: z
      .intersection(
        PathToMapOfMethodSnapshotSchema,
        z
          .any()
          .meta({
            description:
              'A summary of the RestApi at the date and time that the deployment resource was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An immutable representation of a RestApi resource that can be called by users using Stages. A deployment must be associated with a Stage for it to be callable over the Internet.',
  })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const DocumentationPartTypeSchema = z.enum([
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

export type DocumentationPartType = z.infer<typeof DocumentationPartTypeSchema>

export const DocumentationPartLocationStatusCodeSchema = z.string().regex(/^([1-5]\d\d|\*|\s*)$/)

export type DocumentationPartLocationStatusCode = z.infer<
  typeof DocumentationPartLocationStatusCodeSchema
>

export const DocumentationPartLocationSchema = z
  .object({
    type: z.intersection(
      DocumentationPartTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
        }),
    ),
    path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
          }),
      )
      .exactOptional(),
    method: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
          }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        DocumentationPartLocationStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the target API entity to which the documentation applies.' })

export type DocumentationPartLocation = z.infer<typeof DocumentationPartLocationSchema>

export const DocumentationPartSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The DocumentationPart identifier, generated by API Gateway when the <code>DocumentationPart</code> is created.',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        DocumentationPartLocationSchema,
        z
          .any()
          .meta({
            description:
              'The location of the API entity to which the documentation applies. Valid fields depend on the targeted API entity type. All the valid location fields are not required. If not explicitly specified, a valid location field is treated as a wildcard and associated documentation content may be inherited by matching entities, unless overridden.',
          }),
      )
      .exactOptional(),
    properties: z
      .any()
      .meta({
        description:
          'A content map of API-specific key-value pairs describing the targeted API entity. The map must be encoded as a JSON string, e.g., <code>"{ \\"description\\": \\"The API does ...\\" }"</code>. Only OpenAPI-compliant documentation-related fields from the properties map are exported and, hence, published as part of the API entity definitions, while the original documentation parts are exported in a OpenAPI extension of <code>x-amazon-apigateway-documentation</code>.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A documentation part for a targeted API entity.' })

export type DocumentationPart = z.infer<typeof DocumentationPartSchema>

export const DocumentationVersionSchema = z
  .object({
    version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version identifier of the API documentation snapshot.' }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the API documentation snapshot is created.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the API documentation snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A snapshot of the documentation of an API.' })

export type DocumentationVersion = z.infer<typeof DocumentationVersionSchema>

export const EndpointTypeSchema = z
  .enum(['REGIONAL', 'EDGE', 'PRIVATE'])
  .meta({
    description:
      'The endpoint type. The valid values are <code>EDGE</code> for edge-optimized API setup, most suitable for mobile applications; <code>REGIONAL</code> for regional API endpoint setup, most suitable for calling from AWS Region; and <code>PRIVATE</code> for private APIs.',
  })

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const ListOfEndpointTypeSchema = z.array(EndpointTypeSchema)

export type ListOfEndpointType = z.infer<typeof ListOfEndpointTypeSchema>

export const EndpointConfigurationSchema = z
  .object({
    types: z
      .intersection(
        ListOfEndpointTypeSchema,
        z
          .any()
          .meta({
            description:
              'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
          }),
      )
      .exactOptional(),
    vpcEndpointIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
  })

export type EndpointConfiguration = z.infer<typeof EndpointConfigurationSchema>

export const DomainNameStatusSchema = z.enum([
  'AVAILABLE',
  'UPDATING',
  'PENDING',
  'PENDING_CERTIFICATE_REIMPORT',
  'PENDING_OWNERSHIP_VERIFICATION',
])

export type DomainNameStatus = z.infer<typeof DomainNameStatusSchema>

export const SecurityPolicySchema = z.enum(['TLS_1_0', 'TLS_1_2'])

export type SecurityPolicy = z.infer<typeof SecurityPolicySchema>

export const MutualTlsAuthenticationSchema = z
  .object({
    truststoreUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
          }),
      )
      .exactOptional(),
    truststoreVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
          }),
      )
      .exactOptional(),
    truststoreWarnings: z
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
  .meta({
    description:
      'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  })

export type MutualTlsAuthentication = z.infer<typeof MutualTlsAuthenticationSchema>

export const DomainNameSchema = z
  .object({
    domainName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The custom domain name as an API host name, for example, <code>my-api.example.com</code>.',
          }),
      )
      .exactOptional(),
    certificateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the certificate that will be used by edge-optimized endpoint for this domain name.',
          }),
      )
      .exactOptional(),
    certificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          }),
      )
      .exactOptional(),
    certificateUploadDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the certificate that was used by edge-optimized endpoint for this domain name was uploaded.',
          }),
      )
      .exactOptional(),
    regionalDomainName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The domain name associated with the regional endpoint for this custom domain name. You set up this association by adding a DNS record that points the custom domain name to this regional domain name. The regional domain name is returned by API Gateway when you create a regional endpoint.',
          }),
      )
      .exactOptional(),
    regionalHostedZoneId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The region-specific Amazon Route 53 Hosted Zone ID of the regional endpoint. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
          }),
      )
      .exactOptional(),
    regionalCertificateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the certificate that will be used for validating the regional domain name.',
          }),
      )
      .exactOptional(),
    regionalCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reference to an AWS-managed certificate that will be used for validating the regional domain name. AWS Certificate Manager is the only supported source.',
          }),
      )
      .exactOptional(),
    distributionDomainName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The domain name of the Amazon CloudFront distribution associated with this custom domain name for an edge-optimized endpoint. You set up this association when adding a DNS record pointing the custom domain name to this distribution name. For more information about CloudFront distributions, see the Amazon CloudFront documentation.',
          }),
      )
      .exactOptional(),
    distributionHostedZoneId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The region-agnostic Amazon Route 53 Hosted Zone ID of the edge-optimized endpoint. The valid value is <code>Z2FDTNDATAQYW2</code> for all the regions. For more information, see Set up a Regional Custom Domain Name and AWS Regions and Endpoints for API Gateway. ',
          }),
      )
      .exactOptional(),
    endpointConfiguration: z
      .intersection(
        EndpointConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
          }),
      )
      .exactOptional(),
    domainNameStatus: z
      .intersection(
        DomainNameStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the DomainName migration. The valid values are <code>AVAILABLE</code> and <code>UPDATING</code>. If the status is <code>UPDATING</code>, the domain cannot be modified further until the existing operation is complete. If it is <code>AVAILABLE</code>, the domain can be updated.',
          }),
      )
      .exactOptional(),
    domainNameStatusMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional text message containing detailed information about status of the DomainName migration.',
          }),
      )
      .exactOptional(),
    securityPolicy: z
      .intersection(
        SecurityPolicySchema,
        z
          .any()
          .meta({
            description:
              'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
    mutualTlsAuthentication: z
      .intersection(
        MutualTlsAuthenticationSchema,
        z
          .any()
          .meta({
            description:
              'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
          }),
      )
      .exactOptional(),
    ownershipVerificationCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a custom domain name as a user-friendly host name of an API (RestApi).',
  })

export type DomainName = z.infer<typeof DomainNameSchema>

export const ModelSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for the model resource.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the model. Must be an alphanumeric string.' }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the model.' }))
      .exactOptional(),
    schema: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model. Do not include "\\*/" characters in the description of any properties because such "\\*/" characters may be interpreted as the closing marker for comments in some languages, such as Java or JavaScript, causing the installation of your API\'s SDK generated by API Gateway to fail.',
          }),
      )
      .exactOptional(),
    contentType: z
      .intersection(StringSchema, z.any().meta({ description: 'The content-type for the model.' }))
      .exactOptional(),
  })
  .meta({ description: "Represents the data structure of a method's request or response payload." })

export type Model = z.infer<typeof ModelSchema>

export const RequestValidatorSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of this RequestValidator.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of this RequestValidator' }),
      )
      .exactOptional(),
    validateRequestBody: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean flag to indicate whether to validate a request body according to the configured Model schema.',
          }),
      )
      .exactOptional(),
    validateRequestParameters: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean flag to indicate whether to validate request parameters (<code>true</code>) or not (<code>false</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of validation rules for incoming Method requests.' })

export type RequestValidator = z.infer<typeof RequestValidatorSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const MapOfStringToBooleanSchema = z.record(z.string(), NullableBooleanSchema)

export type MapOfStringToBoolean = z.infer<typeof MapOfStringToBooleanSchema>

export const StatusCodeSchema = z
  .string()
  .regex(/[1-5]\d\d/)
  .meta({ description: 'The status code.' })

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const MethodResponseSchema = z
  .object({
    statusCode: z
      .intersection(
        StatusCodeSchema,
        z.any().meta({ description: "The method response's status code." }),
      )
      .exactOptional(),
    responseParameters: z
      .intersection(
        MapOfStringToBooleanSchema,
        z
          .any()
          .meta({
            description:
              "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header and the value specifies whether the associated method response header is required or not. The expression of the key must match the pattern <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. API Gateway passes certain integration response data to the method response headers specified here according to the mapping you prescribe in the API's IntegrationResponse. The integration response data that can be mapped include an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
          }),
      )
      .exactOptional(),
    responseModels: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Model resources used for the response's content-type. Response models are represented as a key/value map, with a content-type as the key and a Model name as the value.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a method response of a given HTTP status code returned to the client. The method response is passed from the back end through the associated integration response that can be transformed using a mapping template. ',
  })

export type MethodResponse = z.infer<typeof MethodResponseSchema>

export const MapOfMethodResponseSchema = z.record(z.string(), MethodResponseSchema)

export type MapOfMethodResponse = z.infer<typeof MapOfMethodResponseSchema>

export const IntegrationTypeSchema = z
  .enum(['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
  .meta({
    description:
      'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
  })

export type IntegrationType = z.infer<typeof IntegrationTypeSchema>

export const ConnectionTypeSchema = z.enum(['INTERNET', 'VPC_LINK'])

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const ContentHandlingStrategySchema = z.enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])

export type ContentHandlingStrategy = z.infer<typeof ContentHandlingStrategySchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const IntegrationResponseSchema = z
  .object({
    statusCode: z
      .intersection(
        StatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the status code that is used to map the integration response to an existing MethodResponse.',
          }),
      )
      .exactOptional(),
    selectionPattern: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the regular expression (regex) pattern used to choose an integration response based on the response from the back end. For example, if the success response returns nothing and the error response returns some string, you could use the <code>.+</code> regex to match error response. However, make sure that the error response does not contain any newline (<code>\\n</code>) character in such cases. If the back end is an AWS Lambda function, the AWS Lambda function error header is matched. For all other HTTP and AWS back ends, the HTTP status code is matched.',
          }),
      )
      .exactOptional(),
    responseParameters: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> is a valid and unique response header name and <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.',
          }),
      )
      .exactOptional(),
    responseTemplates: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the templates used to transform the integration response body. Response templates are represented as a key/value map, with a content-type as the key and a template as the value.',
          }),
      )
      .exactOptional(),
    contentHandling: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an integration response. The status code must map to an existing MethodResponse, and parameters and templates can be used to transform the back-end response.',
  })

export type IntegrationResponse = z.infer<typeof IntegrationResponseSchema>

export const MapOfIntegrationResponseSchema = z.record(z.string(), IntegrationResponseSchema)

export type MapOfIntegrationResponse = z.infer<typeof MapOfIntegrationResponseSchema>

export const TlsConfigSchema = z
  .object({
    insecureSkipVerification: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the TLS configuration for an integration.' })

export type TlsConfig = z.infer<typeof TlsConfigSchema>

export const IntegrationSchema = z
  .object({
    type: z
      .intersection(
        IntegrationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies an API method integration type. The valid value is one of the following:</p> <p>For the HTTP and HTTP proxy integrations, each integration can specify a protocol (<code>http/https</code>), port and path. Standard 80 and 443 ports are supported as well as custom ports above 1024. An HTTP or HTTP proxy integration with a <code>connectionType</code> of <code>VPC_LINK</code> is referred to as a private integration and uses a VpcLink to connect API Gateway to a network load balancer of a VPC.</p>',
          }),
      )
      .exactOptional(),
    httpMethod: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Specifies the integration's HTTP method type." }),
      )
      .exactOptional(),
    uri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies Uniform Resource Identifier (URI) of the integration endpoint.</p> <p>For <code>HTTP</code> or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api}</code>. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an AWS service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of GetObject, the uri can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code> </p>',
          }),
      )
      .exactOptional(),
    connectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
          }),
      )
      .exactOptional(),
    connectionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the VpcLink used for the integration when <code>connectionType=VPC_LINK</code> and undefined, otherwise.',
          }),
      )
      .exactOptional(),
    credentials: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the credentials required for the integration, if any. For AWS integrations, three options are available. To specify an IAM Role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To require that the caller's identity be passed through from the request, specify the string <code>arn:aws:iam::\\*:user/\\*</code>. To use resource-based permissions on supported AWS services, specify null.",
          }),
      )
      .exactOptional(),
    requestParameters: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
          }),
      )
      .exactOptional(),
    requestTemplates: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
          }),
      )
      .exactOptional(),
    passthroughBehavior: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies how the method request body of an unmapped content type will be passed through the integration request to the back end without transformation. A content type is unmapped if no mapping template is defined in the integration or the content type does not match any of the mapped content types, as specified in <code>requestTemplates</code>. The valid value is one of the following: <code>WHEN_NO_MATCH</code>: passes the method request body through the integration request to the back end without transformation when the method request content type does not match any content type associated with the mapping templates defined in the integration request. <code>WHEN_NO_TEMPLATES</code>: passes the method request body through the integration request to the back end without transformation when no mapping template is defined in the integration request. If a template is defined when this option is selected, the method request of an unmapped content-type will be rejected with an HTTP 415 Unsupported Media Type response. <code>NEVER</code>: rejects the method request with an HTTP 415 Unsupported Media Type response when either the method request content type does not match any content type associated with the mapping templates defined in the integration request or no mapping template is defined in the integration request.',
          }),
      )
      .exactOptional(),
    contentHandling: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
          }),
      )
      .exactOptional(),
    timeoutInMillis: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
          }),
      )
      .exactOptional(),
    cacheNamespace: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
          }),
      )
      .exactOptional(),
    cacheKeyParameters: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          }),
      )
      .exactOptional(),
    integrationResponses: z
      .intersection(
        MapOfIntegrationResponseSchema,
        z.any().meta({ description: "Specifies the integration's responses." }),
      )
      .exactOptional(),
    tlsConfig: z
      .intersection(
        TlsConfigSchema,
        z.any().meta({ description: 'Specifies the TLS configuration for an integration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an HTTP, HTTP_PROXY, AWS, AWS_PROXY, or Mock integration.' })

export type Integration = z.infer<typeof IntegrationSchema>

export const MethodSchema = z
  .object({
    httpMethod: z
      .intersection(StringSchema, z.any().meta({ description: "The method's HTTP verb." }))
      .exactOptional(),
    authorizationType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
          }),
      )
      .exactOptional(),
    authorizerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of an Authorizer to use on this method. The <code>authorizationType</code> must be <code>CUSTOM</code>.',
          }),
      )
      .exactOptional(),
    apiKeyRequired: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean flag specifying whether a valid ApiKey is required to invoke this method.',
          }),
      )
      .exactOptional(),
    requestValidatorId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The identifier of a RequestValidator for request validation.' }),
      )
      .exactOptional(),
    operationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
          }),
      )
      .exactOptional(),
    requestParameters: z
      .intersection(
        MapOfStringToBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key is a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or templates.',
          }),
      )
      .exactOptional(),
    requestModels: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying data schemas, represented by Model resources, (as the mapped value) of the request payloads of given content types (as the mapping key).',
          }),
      )
      .exactOptional(),
    methodResponses: z
      .intersection(
        MapOfMethodResponseSchema,
        z
          .any()
          .meta({
            description: 'Gets a method response associated with a given HTTP status code. ',
          }),
      )
      .exactOptional(),
    methodIntegration: z
      .intersection(
        IntegrationSchema,
        z
          .any()
          .meta({
            description:
              "Gets the method's integration responsible for passing the client-submitted request to the back end and performing necessary transformations to make the request compliant with the back end.",
          }),
      )
      .exactOptional(),
    authorizationScopes: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Represents a client-facing interface by which the client calls the API to access back-end resources. A Method resource is integrated with an Integration resource. Both consist of a request and one or more responses. The method request takes the client input that is passed to the back end through the integration request. A method response returns the output from the back end to the client through an integration response. A method request is embodied in a Method resource, whereas an integration request is embodied in an Integration resource. On the other hand, a method response is represented by a MethodResponse resource, whereas an integration response is represented by an IntegrationResponse resource. ',
  })

export type Method = z.infer<typeof MethodSchema>

export const MapOfMethodSchema = z.record(z.string(), MethodSchema)

export type MapOfMethod = z.infer<typeof MapOfMethodSchema>

export const ResourceSchema = z
  .object({
    id: z
      .intersection(StringSchema, z.any().meta({ description: "The resource's identifier." }))
      .exactOptional(),
    parentId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The parent resource's identifier." }),
      )
      .exactOptional(),
    pathPart: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The last path segment for this resource.' }),
      )
      .exactOptional(),
    path: z
      .intersection(StringSchema, z.any().meta({ description: 'The full path for this resource.' }))
      .exactOptional(),
    resourceMethods: z
      .intersection(
        MapOfMethodSchema,
        z.any().meta({ description: "Gets an API resource's method of a given HTTP verb." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an API resource.' })

export type Resource = z.infer<typeof ResourceSchema>

export const ApiKeySourceTypeSchema = z.enum(['HEADER', 'AUTHORIZER'])

export type ApiKeySourceType = z.infer<typeof ApiKeySourceTypeSchema>

export const RestApiSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The API's identifier. This identifier is unique across all of your APIs in API Gateway.",
          }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: "The API's name." }))
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: "The API's description." }))
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the API was created.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A version identifier for the API.' }),
      )
      .exactOptional(),
    warnings: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The warning messages reported when <code>failonwarnings</code> is turned on during API import.',
          }),
      )
      .exactOptional(),
    binaryMediaTypes: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
          }),
      )
      .exactOptional(),
    minimumCompressionSize: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
          }),
      )
      .exactOptional(),
    apiKeySource: z
      .intersection(
        ApiKeySourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
          }),
      )
      .exactOptional(),
    endpointConfiguration: z
      .intersection(
        EndpointConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
          }),
      )
      .exactOptional(),
    policy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
    disableExecuteApiEndpoint: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a REST API.' })

export type RestApi = z.infer<typeof RestApiSchema>

export const CacheClusterSizeSchema = z
  .enum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'])
  .meta({ description: 'Returns the size of the CacheCluster.' })

export type CacheClusterSize = z.infer<typeof CacheClusterSizeSchema>

export const CacheClusterStatusSchema = z
  .enum([
    'CREATE_IN_PROGRESS',
    'AVAILABLE',
    'DELETE_IN_PROGRESS',
    'NOT_AVAILABLE',
    'FLUSH_IN_PROGRESS',
  ])
  .meta({ description: 'Returns the status of the CacheCluster.' })

export type CacheClusterStatus = z.infer<typeof CacheClusterStatusSchema>

export const UnauthorizedCacheControlHeaderStrategySchema = z.enum([
  'FAIL_WITH_403',
  'SUCCEED_WITH_RESPONSE_HEADER',
  'SUCCEED_WITHOUT_RESPONSE_HEADER',
])

export type UnauthorizedCacheControlHeaderStrategy = z.infer<
  typeof UnauthorizedCacheControlHeaderStrategySchema
>

export const MethodSettingSchema = z
  .object({
    metricsEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether Amazon CloudWatch metrics are enabled for this method. The PATCH path for this setting is <code>/{method_setting_key}/metrics/enabled</code>, and the value is a Boolean.',
          }),
      )
      .exactOptional(),
    loggingLevel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the logging level for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/loglevel</code>, and the available levels are <code>OFF</code>, <code>ERROR</code>, and <code>INFO</code>. Choose <code>ERROR</code> to write only error-level entries to CloudWatch Logs, or choose <code>INFO</code> to include all <code>ERROR</code> events as well as extra informational events.',
          }),
      )
      .exactOptional(),
    dataTraceEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether data trace logging is enabled for this method, which affects the log entries pushed to Amazon CloudWatch Logs. The PATCH path for this setting is <code>/{method_setting_key}/logging/dataTrace</code>, and the value is a Boolean.',
          }),
      )
      .exactOptional(),
    throttlingBurstLimit: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the throttling burst limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/burstLimit</code>, and the value is an integer.',
          }),
      )
      .exactOptional(),
    throttlingRateLimit: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the throttling rate limit. The PATCH path for this setting is <code>/{method_setting_key}/throttling/rateLimit</code>, and the value is a double.',
          }),
      )
      .exactOptional(),
    cachingEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether responses should be cached and returned for requests. A cache cluster must be enabled on the stage for responses to be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/enabled</code>, and the value is a Boolean.',
          }),
      )
      .exactOptional(),
    cacheTtlInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time to live (TTL), in seconds, for cached responses. The higher the TTL, the longer the response will be cached. The PATCH path for this setting is <code>/{method_setting_key}/caching/ttlInSeconds</code>, and the value is an integer.',
          }),
      )
      .exactOptional(),
    cacheDataEncrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the cached responses are encrypted. The PATCH path for this setting is <code>/{method_setting_key}/caching/dataEncrypted</code>, and the value is a Boolean.',
          }),
      )
      .exactOptional(),
    requireAuthorizationForCacheControl: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether authorization is required for a cache invalidation request. The PATCH path for this setting is <code>/{method_setting_key}/caching/requireAuthorizationForCacheControl</code>, and the value is a Boolean.',
          }),
      )
      .exactOptional(),
    unauthorizedCacheControlHeaderStrategy: z
      .intersection(
        UnauthorizedCacheControlHeaderStrategySchema,
        z
          .any()
          .meta({
            description:
              'Specifies how to handle unauthorized requests for cache invalidation. The PATCH path for this setting is <code>/{method_setting_key}/caching/unauthorizedCacheControlHeaderStrategy</code>, and the available values are <code>FAIL_WITH_403</code>, <code>SUCCEED_WITH_RESPONSE_HEADER</code>, <code>SUCCEED_WITHOUT_RESPONSE_HEADER</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the method setting properties.' })

export type MethodSetting = z.infer<typeof MethodSettingSchema>

export const MapOfMethodSettingsSchema = z.record(z.string(), MethodSettingSchema)

export type MapOfMethodSettings = z.infer<typeof MapOfMethodSettingsSchema>

export const AccessLogSettingsSchema = z
  .object({
    format: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least <code>$context.requestId</code>.',
          }),
      )
      .exactOptional(),
    destinationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with <code>amazon-apigateway-</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Access log settings, including the access log format and access log destination ARN.',
  })

export type AccessLogSettings = z.infer<typeof AccessLogSettingsSchema>

export const CanarySettingsSchema = z
  .object({
    percentTraffic: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: 'The percent (0-100) of traffic diverted to a canary deployment.' }),
      )
      .exactOptional(),
    deploymentId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the canary deployment.' }))
      .exactOptional(),
    stageVariableOverrides: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
          }),
      )
      .exactOptional(),
    useStageCache: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration settings of a canary deployment.' })

export type CanarySettings = z.infer<typeof CanarySettingsSchema>

export const StageSchema = z
  .object({
    deploymentId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the Deployment that the stage points to.' }),
      )
      .exactOptional(),
    clientCertificateId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of a client certificate for an API stage.' }),
      )
      .exactOptional(),
    stageName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the stage is the first path segment in the Uniform Resource Identifier (URI) of a call to API Gateway. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: "The stage's description." }))
      .exactOptional(),
    cacheClusterEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Specifies whether a cache cluster is enabled for the stage.' }),
      )
      .exactOptional(),
    cacheClusterSize: z
      .intersection(
        CacheClusterSizeSchema,
        z
          .any()
          .meta({
            description:
              'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
          }),
      )
      .exactOptional(),
    cacheClusterStatus: z
      .intersection(
        CacheClusterStatusSchema,
        z.any().meta({ description: 'The status of the cache cluster for the stage, if enabled.' }),
      )
      .exactOptional(),
    methodSettings: z
      .intersection(
        MapOfMethodSettingsSchema,
        z
          .any()
          .meta({
            description:
              'A map that defines the method settings for a Stage resource. Keys (designated as <code>/{method_setting_key</code> below) are method paths defined as <code>{resource_path}/{http_method}</code> for an individual method override, or <code>/\\*/\\*</code> for overriding all methods in the stage. ',
          }),
      )
      .exactOptional(),
    variables: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A map that defines the stage variables for a Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          }),
      )
      .exactOptional(),
    documentationVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the associated API documentation.' }),
      )
      .exactOptional(),
    accessLogSettings: z
      .intersection(
        AccessLogSettingsSchema,
        z.any().meta({ description: 'Settings for logging access in this stage.' }),
      )
      .exactOptional(),
    canarySettings: z
      .intersection(
        CanarySettingsSchema,
        z.any().meta({ description: 'Settings for the canary deployment in this stage.' }),
      )
      .exactOptional(),
    tracingEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
          }),
      )
      .exactOptional(),
    webAclArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the WebAcl associated with the Stage.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the stage was created.' }),
      )
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the stage last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a unique identifier for a version of a deployed RestApi that is callable by users.',
  })

export type Stage = z.infer<typeof StageSchema>

export const ThrottleSettingsSchema = z
  .object({
    burstLimit: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
          }),
      )
      .exactOptional(),
    rateLimit: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The API target request rate limit.' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The API request rate limits.' })

export type ThrottleSettings = z.infer<typeof ThrottleSettingsSchema>

export const MapOfApiStageThrottleSettingsSchema = z.record(z.string(), ThrottleSettingsSchema)

export type MapOfApiStageThrottleSettings = z.infer<typeof MapOfApiStageThrottleSettingsSchema>

export const ApiStageSchema = z
  .object({
    apiId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'API Id of the associated API stage in a usage plan.' }),
      )
      .exactOptional(),
    stage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'API stage name of the associated API stage in a usage plan.' }),
      )
      .exactOptional(),
    throttle: z
      .intersection(
        MapOfApiStageThrottleSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Map containing method level throttling information for API stage in a usage plan.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'API stage name of the associated API stage in a usage plan.' })

export type ApiStage = z.infer<typeof ApiStageSchema>

export const ListOfApiStageSchema = z.array(ApiStageSchema)

export type ListOfApiStage = z.infer<typeof ListOfApiStageSchema>

export const QuotaPeriodTypeSchema = z.enum(['DAY', 'WEEK', 'MONTH'])

export type QuotaPeriodType = z.infer<typeof QuotaPeriodTypeSchema>

export const QuotaSettingsSchema = z
  .object({
    limit: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The target maximum number of requests that can be made in a given time period.',
          }),
      )
      .exactOptional(),
    offset: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of requests subtracted from the given limit in the initial time period.',
          }),
      )
      .exactOptional(),
    period: z
      .intersection(
        QuotaPeriodTypeSchema,
        z
          .any()
          .meta({
            description:
              'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Quotas configured for a usage plan.' })

export type QuotaSettings = z.infer<typeof QuotaSettingsSchema>

export const UsagePlanSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of a UsagePlan resource.' }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a usage plan.' }))
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of a usage plan.' }))
      .exactOptional(),
    apiStages: z
      .intersection(
        ListOfApiStageSchema,
        z.any().meta({ description: 'The associated API stages of a usage plan.' }),
      )
      .exactOptional(),
    throttle: z
      .intersection(
        ThrottleSettingsSchema,
        z
          .any()
          .meta({
            description:
              'A map containing method level throttling information for API stage in a usage plan.',
          }),
      )
      .exactOptional(),
    quota: z
      .intersection(
        QuotaSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The target maximum number of permitted requests per a given unit time interval.',
          }),
      )
      .exactOptional(),
    productCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Markeplace product identifier to associate with the usage plan as a SaaS product on AWS Marketplace.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a usage plan used to specify who can assess associated API stages. Optionally, target request rate and quota limits can be set. In some cases clients can exceed the targets that you set. Don’t rely on usage plans to control costs. Consider using <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html">Amazon Web Services Budgets</a> to monitor costs and <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">WAF</a> to manage API requests.',
  })

export type UsagePlan = z.infer<typeof UsagePlanSchema>

export const UsagePlanKeySchema = z
  .object({
    id: z
      .intersection(StringSchema, z.any().meta({ description: 'The Id of a usage plan key.' }))
      .exactOptional(),
    type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of a usage plan key. Currently, the valid key type is <code>API_KEY</code>.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of a usage plan key.' }))
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a usage plan key.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents a usage plan key to identify a plan customer.' })

export type UsagePlanKey = z.infer<typeof UsagePlanKeySchema>

export const VpcLinkStatusSchema = z.enum(['AVAILABLE', 'PENDING', 'DELETING', 'FAILED'])

export type VpcLinkStatus = z.infer<typeof VpcLinkStatusSchema>

export const VpcLinkSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the VpcLink. It is used in an Integration to reference this VpcLink.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name used to label and identify the VPC link.' }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the VPC link.' }))
      .exactOptional(),
    targetArns: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        VpcLinkStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the VPC link. The valid values are <code>AVAILABLE</code>, <code>PENDING</code>, <code>DELETING</code>, or <code>FAILED</code>. Deploying an API will wait if the status is <code>PENDING</code> and will fail if the status is <code>DELETING</code>. ',
          }),
      )
      .exactOptional(),
    statusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description about the VPC link status.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An API Gateway VPC link for a RestApi to access resources in an Amazon Virtual Private Cloud (VPC).',
  })

export type VpcLink = z.infer<typeof VpcLinkSchema>

export const ClientCertificateSchema = z
  .object({
    clientCertificateId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of the client certificate.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the client certificate.' }),
      )
      .exactOptional(),
    pemEncodedCertificate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The PEM-encoded public key of the client certificate, which can be used to configure certificate authentication in the integration endpoint .',
          }),
      )
      .exactOptional(),
    createdDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the client certificate was created.' }),
      )
      .exactOptional(),
    expirationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp when the client certificate will expire.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a client certificate used to configure client-side SSL authentication while sending requests to the integration endpoint.',
  })

export type ClientCertificate = z.infer<typeof ClientCertificateSchema>

export const AccountSchema = z
  .object({
    cloudwatchRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ARN of an Amazon CloudWatch role for the current Account. ' }),
      )
      .exactOptional(),
    throttleSettings: z
      .intersection(
        ThrottleSettingsSchema,
        z
          .any()
          .meta({
            description: 'Specifies the API request limits configured for the current Account.',
          }),
      )
      .exactOptional(),
    features: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of features supported for the account. When usage plans are enabled, the features list will include an entry of <code>"UsagePlans"</code>.',
          }),
      )
      .exactOptional(),
    apiKeyVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the API keys used for the account.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an AWS account that is associated with API Gateway.' })

export type Account = z.infer<typeof AccountSchema>

export const ListOfApiKeySchema = z.array(ApiKeySchema)

export type ListOfApiKey = z.infer<typeof ListOfApiKeySchema>

export const ApiKeysSchema = z
  .object({
    warnings: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of warning messages logged during the import of API keys when the <code>failOnWarnings</code> option is set to true.',
          }),
      )
      .exactOptional(),
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfApiKeySchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a collection of API keys as represented by an ApiKeys resource.',
  })

export type ApiKeys = z.infer<typeof ApiKeysSchema>

export const ListOfAuthorizerSchema = z.array(AuthorizerSchema)

export type ListOfAuthorizer = z.infer<typeof ListOfAuthorizerSchema>

export const AuthorizersSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfAuthorizerSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of Authorizer resources.' })

export type Authorizers = z.infer<typeof AuthorizersSchema>

export const ListOfBasePathMappingSchema = z.array(BasePathMappingSchema)

export type ListOfBasePathMapping = z.infer<typeof ListOfBasePathMappingSchema>

export const BasePathMappingsSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfBasePathMappingSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of BasePathMapping resources.' })

export type BasePathMappings = z.infer<typeof BasePathMappingsSchema>

export const ListOfClientCertificateSchema = z.array(ClientCertificateSchema)

export type ListOfClientCertificate = z.infer<typeof ListOfClientCertificateSchema>

export const ClientCertificatesSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfClientCertificateSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of ClientCertificate resources.' })

export type ClientCertificates = z.infer<typeof ClientCertificatesSchema>

export const ListOfDeploymentSchema = z.array(DeploymentSchema)

export type ListOfDeployment = z.infer<typeof ListOfDeploymentSchema>

export const DeploymentsSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfDeploymentSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a collection resource that contains zero or more references to your existing deployments, and links that guide you on how to interact with your collection. The collection offers a paginated view of the contained deployments.',
  })

export type Deployments = z.infer<typeof DeploymentsSchema>

export const ListOfDocumentationPartSchema = z.array(DocumentationPartSchema)

export type ListOfDocumentationPart = z.infer<typeof ListOfDocumentationPartSchema>

export const DocumentationPartsSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfDocumentationPartSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The collection of documentation parts of an API.' })

export type DocumentationParts = z.infer<typeof DocumentationPartsSchema>

export const ListOfDocumentationVersionSchema = z.array(DocumentationVersionSchema)

export type ListOfDocumentationVersion = z.infer<typeof ListOfDocumentationVersionSchema>

export const DocumentationVersionsSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfDocumentationVersionSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The collection of documentation snapshots of an API. ' })

export type DocumentationVersions = z.infer<typeof DocumentationVersionsSchema>

export const ListOfDomainNameSchema = z.array(DomainNameSchema)

export type ListOfDomainName = z.infer<typeof ListOfDomainNameSchema>

export const DomainNamesSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfDomainNameSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of DomainName resources.' })

export type DomainNames = z.infer<typeof DomainNamesSchema>

export const BlobSchema = z.string()

export type Blob = z.infer<typeof BlobSchema>

export const ExportResponseSchema = z
  .object({
    body: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description: 'The binary blob response to GetExport, which contains the export.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The binary blob response to GetExport, which contains the generated SDK.' })

export type ExportResponse = z.infer<typeof ExportResponseSchema>

export const GatewayResponseTypeSchema = z.enum([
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

export type GatewayResponseType = z.infer<typeof GatewayResponseTypeSchema>

export const GatewayResponseSchema = z
  .object({
    responseType: z
      .intersection(
        GatewayResponseTypeSchema,
        z.any().meta({ description: 'The response type of the associated GatewayResponse.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        StatusCodeSchema,
        z.any().meta({ description: 'The HTTP status code for this GatewayResponse.' }),
      )
      .exactOptional(),
    responseParameters: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
          }),
      )
      .exactOptional(),
    responseTemplates: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
          }),
      )
      .exactOptional(),
    defaultResponse: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean flag to indicate whether this GatewayResponse is the default gateway response (<code>true</code>) or not (<code>false</code>). A default gateway response is one generated by API Gateway without any customization by an API developer. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A gateway response of a given response type and status code, with optional response parameters and mapping templates.',
  })

export type GatewayResponse = z.infer<typeof GatewayResponseSchema>

export const ListOfGatewayResponseSchema = z.array(GatewayResponseSchema)

export type ListOfGatewayResponse = z.infer<typeof ListOfGatewayResponseSchema>

export const GatewayResponsesSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfGatewayResponseSchema,
        z
          .any()
          .meta({
            description: 'Returns the entire collection, because of no pagination support.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The collection of the GatewayResponse instances of a RestApi as a <code>responseType</code>-to-GatewayResponse object map of key-value pairs. As such, pagination is not supported for querying this collection.',
  })

export type GatewayResponses = z.infer<typeof GatewayResponsesSchema>

export const TemplateSchema = z
  .object({
    value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Apache Velocity Template Language (VTL) template content used for the template resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a mapping template used to transform a payload.' })

export type Template = z.infer<typeof TemplateSchema>

export const ListOfModelSchema = z.array(ModelSchema)

export type ListOfModel = z.infer<typeof ListOfModelSchema>

export const ModelsSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfModelSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of Model resources.' })

export type Models = z.infer<typeof ModelsSchema>

export const ListOfRequestValidatorSchema = z.array(RequestValidatorSchema)

export type ListOfRequestValidator = z.infer<typeof ListOfRequestValidatorSchema>

export const RequestValidatorsSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfRequestValidatorSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of RequestValidator resources of a given RestApi.' })

export type RequestValidators = z.infer<typeof RequestValidatorsSchema>

export const ListOfResourceSchema = z.array(ResourceSchema)

export type ListOfResource = z.infer<typeof ListOfResourceSchema>

export const ResourcesSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfResourceSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of Resource resources.' })

export type Resources = z.infer<typeof ResourcesSchema>

export const ListOfRestApiSchema = z.array(RestApiSchema)

export type ListOfRestApi = z.infer<typeof ListOfRestApiSchema>

export const RestApisSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfRestApiSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains references to your APIs and links that guide you in how to interact with your collection. A collection offers a paginated view of your APIs.',
  })

export type RestApis = z.infer<typeof RestApisSchema>

export const SdkResponseSchema = z
  .object({
    body: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description: 'The binary blob response to GetSdk, which contains the generated SDK.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The binary blob response to GetSdk, which contains the generated SDK.' })

export type SdkResponse = z.infer<typeof SdkResponseSchema>

export const SdkConfigurationPropertySchema = z
  .object({
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of a an SdkType configuration property.' }),
      )
      .exactOptional(),
    friendlyName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The user-friendly name of an SdkType configuration property.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of an SdkType configuration property.' }),
      )
      .exactOptional(),
    required: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean flag of an SdkType configuration property to indicate if the associated SDK configuration property is required (<code>true</code>) or not (<code>false</code>).',
          }),
      )
      .exactOptional(),
    defaultValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default value of an SdkType configuration property.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A configuration property of an SDK type.' })

export type SdkConfigurationProperty = z.infer<typeof SdkConfigurationPropertySchema>

export const ListOfSdkConfigurationPropertySchema = z.array(SdkConfigurationPropertySchema)

export type ListOfSdkConfigurationProperty = z.infer<typeof ListOfSdkConfigurationPropertySchema>

export const SdkTypeSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier of an SdkType instance.' }),
      )
      .exactOptional(),
    friendlyName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user-friendly name of an SdkType instance.' }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of an SdkType.' }))
      .exactOptional(),
    configurationProperties: z
      .intersection(
        ListOfSdkConfigurationPropertySchema,
        z.any().meta({ description: 'A list of configuration properties of an SdkType.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A type of SDK that API Gateway can generate.' })

export type SdkType = z.infer<typeof SdkTypeSchema>

export const ListOfSdkTypeSchema = z.array(SdkTypeSchema)

export type ListOfSdkType = z.infer<typeof ListOfSdkTypeSchema>

export const SdkTypesSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfSdkTypeSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The collection of SdkType instances.' })

export type SdkTypes = z.infer<typeof SdkTypesSchema>

export const ListOfStageSchema = z.array(StageSchema)

export type ListOfStage = z.infer<typeof ListOfStageSchema>

export const StagesSchema = z
  .object({
    item: z
      .intersection(
        ListOfStageSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of Stage resources that are associated with the ApiKey resource.' })

export type Stages = z.infer<typeof StagesSchema>

export const TagsSchema = z
  .object({
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The collection of tags. Each tag element is associated with a given resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The collection of tags. Each tag element is associated with a given resource.',
  })

export type Tags = z.infer<typeof TagsSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ListOfLongSchema = z.array(LongSchema)

export type ListOfLong = z.infer<typeof ListOfLongSchema>

export const ListOfUsageSchema = z.array(ListOfLongSchema)

export type ListOfUsage = z.infer<typeof ListOfUsageSchema>

export const MapOfKeyUsagesSchema = z.record(z.string(), ListOfUsageSchema)

export type MapOfKeyUsages = z.infer<typeof MapOfKeyUsagesSchema>

export const UsageSchema = z
  .object({
    usagePlanId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The plan Id associated with this usage data.' }),
      )
      .exactOptional(),
    startDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The starting date of the usage data.' }),
      )
      .exactOptional(),
    endDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ending date of the usage data.' }),
      )
      .exactOptional(),
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        MapOfKeyUsagesSchema,
        z
          .any()
          .meta({
            description:
              'The usage data, as daily logs of used and remaining quotas, over the specified time interval indexed over the API keys in a usage plan. For example, <code>{..., "values" : { "{api_key}" : [ [0, 100], [10, 90], [100, 10]]}</code>, where <code>{api_key}</code> stands for an API key value and the daily log entry is of the format <code>[used quota, remaining quota]</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the usage data of a usage plan.' })

export type Usage = z.infer<typeof UsageSchema>

export const ListOfUsagePlanKeySchema = z.array(UsagePlanKeySchema)

export type ListOfUsagePlanKey = z.infer<typeof ListOfUsagePlanKeySchema>

export const UsagePlanKeysSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfUsagePlanKeySchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the collection of usage plan keys added to usage plans for the associated API keys and, possibly, other types of keys.',
  })

export type UsagePlanKeys = z.infer<typeof UsagePlanKeysSchema>

export const ListOfUsagePlanSchema = z.array(UsagePlanSchema)

export type ListOfUsagePlan = z.infer<typeof ListOfUsagePlanSchema>

export const UsagePlansSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfUsagePlanSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a collection of usage plans for an AWS account.' })

export type UsagePlans = z.infer<typeof UsagePlansSchema>

export const ListOfVpcLinkSchema = z.array(VpcLinkSchema)

export type ListOfVpcLink = z.infer<typeof ListOfVpcLinkSchema>

export const VpcLinksSchema = z
  .object({
    position: StringSchema.exactOptional(),
    items: z
      .intersection(
        ListOfVpcLinkSchema,
        z.any().meta({ description: 'The current page of elements from this collection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "The collection of VPC links under the caller's account in a region." })

export type VpcLinks = z.infer<typeof VpcLinksSchema>

export const ApiKeyIdsSchema = z
  .object({
    ids: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of all the ApiKey identifiers.' }),
      )
      .exactOptional(),
    warnings: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of warning messages.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The identifier of an ApiKey used in a UsagePlan.' })

export type ApiKeyIds = z.infer<typeof ApiKeyIdsSchema>

export const DocumentationPartIdsSchema = z
  .object({
    ids: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of the returned documentation part identifiers.' }),
      )
      .exactOptional(),
    warnings: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of warning messages reported during import of documentation parts.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A collection of the imported DocumentationPart identifiers.' })

export type DocumentationPartIds = z.infer<typeof DocumentationPartIdsSchema>

export const MapOfStringToListSchema = z.record(z.string(), ListOfStringSchema)

export type MapOfStringToList = z.infer<typeof MapOfStringToListSchema>

export const TestInvokeAuthorizerResponseSchema = z
  .object({
    clientStatus: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP status code that the client would have received. Value is 0 if the authorizer succeeded.',
          }),
      )
      .exactOptional(),
    log: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The API Gateway execution log for the test authorizer request.' }),
      )
      .exactOptional(),
    latency: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The execution latency of the test authorizer request.' }),
      )
      .exactOptional(),
    principalId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The principal identity returned by the Authorizer' }),
      )
      .exactOptional(),
    policy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The JSON policy document returned by the Authorizer' }),
      )
      .exactOptional(),
    authorization: z
      .intersection(
        MapOfStringToListSchema,
        z.any().meta({ description: 'The authorization response.' }),
      )
      .exactOptional(),
    claims: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The open identity claims, with any supported custom attributes, returned from the Cognito Your User Pool configured for the API.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents the response of the test invoke request for a custom Authorizer',
  })

export type TestInvokeAuthorizerResponse = z.infer<typeof TestInvokeAuthorizerResponseSchema>

export const TestInvokeMethodResponseSchema = z
  .object({
    status: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The HTTP status code.' }))
      .exactOptional(),
    body: z
      .intersection(StringSchema, z.any().meta({ description: 'The body of the HTTP response.' }))
      .exactOptional(),
    headers: z
      .intersection(
        MapOfStringToStringSchema,
        z.any().meta({ description: 'The headers of the HTTP response.' }),
      )
      .exactOptional(),
    multiValueHeaders: z
      .intersection(
        MapOfStringToListSchema,
        z
          .any()
          .meta({
            description: 'The headers of the HTTP response as a map from string to list of values.',
          }),
      )
      .exactOptional(),
    log: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The API Gateway execution log for the test invoke request.' }),
      )
      .exactOptional(),
    latency: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The execution latency of the test invoke request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the response of the test invoke request in the HTTP method.' })

export type TestInvokeMethodResponse = z.infer<typeof TestInvokeMethodResponseSchema>

export const OpSchema = z.enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])

export type Op = z.infer<typeof OpSchema>

export const PatchOperationSchema = z
  .object({
    op: z
      .intersection(
        OpSchema,
        z
          .any()
          .meta({
            description:
              'An update operation to be performed with this PATCH request. The valid value can be add, remove, replace or copy. Not all valid operations are supported for a given resource. Support of the operations depends on specific operational contexts. Attempts to apply an unsupported operation on a resource will return an error message..',
          }),
      )
      .exactOptional(),
    path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The op operation\'s target, as identified by a JSON Pointer value that references a location within the targeted resource. For example, if the target resource has an updateable property of {"name":"value"}, the path for this property is /name. If the name property value is a JSON object (e.g., {"name": {"child/name": "child-value"}}), the path for the child/name property will be /name/child~1name. Any slash ("/") character appearing in path names must be escaped with "~1", as shown in the example above. Each op operation can have only one path associated with it.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The new target value of the update operation. It is applicable for the add or replace operation. When using AWS CLI to update a property of a JSON value, enclose the JSON object with a pair of single quotes in a Linux shell, e.g., \'{"a": ...}\'.',
          }),
      )
      .exactOptional(),
    from: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The copy update operation\'s source as identified by a JSON-Pointer value referencing the location within the targeted resource to copy the value from. For example, to promote a canary deployment, you copy the canary deployment ID to the affiliated deployment ID by calling a PATCH request on a Stage resource with "op":"copy", "from":"/canarySettings/deploymentId" and "path":"/deploymentId".',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
  })

export type PatchOperation = z.infer<typeof PatchOperationSchema>

export const ApiKeysFormatSchema = z.literal('csv')

export type ApiKeysFormat = z.infer<typeof ApiKeysFormatSchema>

export const ListOfStageKeysSchema = z.array(StageKeySchema)

export type ListOfStageKeys = z.infer<typeof ListOfStageKeysSchema>

export const CreateApiKeyRequestSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the ApiKey.' }))
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the ApiKey.' }))
      .exactOptional(),
    enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the ApiKey can be used by callers.' }),
      )
      .exactOptional(),
    generateDistinctId: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies a value of the API key.' }),
      )
      .exactOptional(),
    stageKeys: z
      .intersection(
        ListOfStageKeysSchema,
        z
          .any()
          .meta({
            description:
              'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
          }),
      )
      .exactOptional(),
    customerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to create an ApiKey resource.' })

export type CreateApiKeyRequest = z.infer<typeof CreateApiKeyRequestSchema>

export const CreateAuthorizerRequestSchema = z
  .object({
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the authorizer.' }),
    ),
    type: z.intersection(
      AuthorizerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
        }),
    ),
    providerARNs: z
      .intersection(
        ListOfARNsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
          }),
      )
      .exactOptional(),
    authType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
          }),
      )
      .exactOptional(),
    authorizerUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
          }),
      )
      .exactOptional(),
    authorizerCredentials: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
          }),
      )
      .exactOptional(),
    identitySource: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          }),
      )
      .exactOptional(),
    identityValidationExpression: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
          }),
      )
      .exactOptional(),
    authorizerResultTtlInSeconds: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to add a new Authorizer to an existing RestApi resource.' })

export type CreateAuthorizerRequest = z.infer<typeof CreateAuthorizerRequestSchema>

export const CreateBasePathMappingRequestSchema = z
  .object({
    basePath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
          }),
      )
      .exactOptional(),
    restApiId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The string identifier of the associated RestApi.' }),
    ),
    stage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Requests API Gateway to create a new BasePathMapping resource.' })

export type CreateBasePathMappingRequest = z.infer<typeof CreateBasePathMappingRequestSchema>

export const DeploymentCanarySettingsSchema = z
  .object({
    percentTraffic: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: 'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
          }),
      )
      .exactOptional(),
    stageVariableOverrides: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
          }),
      )
      .exactOptional(),
    useStageCache: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input configuration for a canary deployment.' })

export type DeploymentCanarySettings = z.infer<typeof DeploymentCanarySettingsSchema>

export const CreateDeploymentRequestSchema = z
  .object({
    stageName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the Stage resource for the Deployment resource to create.',
          }),
      )
      .exactOptional(),
    stageDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the Stage resource for the Deployment resource to create.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description for the Deployment resource to create.' }),
      )
      .exactOptional(),
    cacheClusterEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Enables a cache cluster for the Stage resource specified in the input.',
          }),
      )
      .exactOptional(),
    cacheClusterSize: z
      .intersection(
        CacheClusterSizeSchema,
        z
          .any()
          .meta({
            description:
              'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
          }),
      )
      .exactOptional(),
    variables: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          }),
      )
      .exactOptional(),
    canarySettings: z
      .intersection(
        DeploymentCanarySettingsSchema,
        z
          .any()
          .meta({
            description:
              'The input configuration for the canary deployment when the deployment is a canary release deployment. ',
          }),
      )
      .exactOptional(),
    tracingEnabled: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Requests API Gateway to create a Deployment resource.' })

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const CreateDocumentationPartRequestSchema = z
  .object({
    location: z.intersection(
      DocumentationPartLocationSchema,
      z
        .any()
        .meta({
          description:
            'The location of the targeted API entity of the to-be-created documentation part.',
        }),
    ),
    properties: z
      .any()
      .meta({
        description:
          'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
      }),
  })
  .meta({ description: 'Creates a new documentation part of a given API.' })

export type CreateDocumentationPartRequest = z.infer<typeof CreateDocumentationPartRequestSchema>

export const CreateDocumentationVersionRequestSchema = z
  .object({
    documentationVersion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The version identifier of the new snapshot.' }),
    ),
    stageName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The stage name to be associated with the new documentation snapshot.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description about the new documentation snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new documentation version of a given API.' })

export type CreateDocumentationVersionRequest = z.infer<
  typeof CreateDocumentationVersionRequestSchema
>

export const MutualTlsAuthenticationInputSchema = z
  .object({
    truststoreUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
          }),
      )
      .exactOptional(),
    truststoreVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
  })

export type MutualTlsAuthenticationInput = z.infer<typeof MutualTlsAuthenticationInputSchema>

export const CreateDomainNameRequestSchema = z
  .object({
    domainName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the DomainName resource.' }),
    ),
    certificateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
          }),
      )
      .exactOptional(),
    certificateBody: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
          }),
      )
      .exactOptional(),
    certificatePrivateKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
          }),
      )
      .exactOptional(),
    certificateChain: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
          }),
      )
      .exactOptional(),
    certificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          }),
      )
      .exactOptional(),
    regionalCertificateName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
          }),
      )
      .exactOptional(),
    regionalCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          }),
      )
      .exactOptional(),
    endpointConfiguration: z
      .intersection(
        EndpointConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint configuration of this DomainName showing the endpoint types of the domain name. ',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
      )
      .exactOptional(),
    securityPolicy: z
      .intersection(
        SecurityPolicySchema,
        z
          .any()
          .meta({
            description:
              'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
          }),
      )
      .exactOptional(),
    mutualTlsAuthentication: MutualTlsAuthenticationInputSchema.exactOptional(),
    ownershipVerificationCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to create a new domain name.' })

export type CreateDomainNameRequest = z.infer<typeof CreateDomainNameRequestSchema>

export const CreateModelRequestSchema = z
  .object({
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the model. Must be alphanumeric.' }),
    ),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the model.' }))
      .exactOptional(),
    schema: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
          }),
      )
      .exactOptional(),
    contentType: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The content-type for the model.' }),
    ),
  })
  .meta({ description: 'Request to add a new Model to an existing RestApi resource.' })

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const CreateRequestValidatorRequestSchema = z
  .object({
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the to-be-created RequestValidator.' }),
      )
      .exactOptional(),
    validateRequestBody: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
          }),
      )
      .exactOptional(),
    validateRequestParameters: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a RequestValidator of a given RestApi.' })

export type CreateRequestValidatorRequest = z.infer<typeof CreateRequestValidatorRequestSchema>

export const CreateResourceRequestSchema = z
  .object({
    pathPart: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The last path segment for this resource.' }),
    ),
  })
  .meta({ description: 'Requests API Gateway to create a Resource resource.' })

export type CreateResourceRequest = z.infer<typeof CreateResourceRequestSchema>

export const CreateRestApiRequestSchema = z
  .object({
    name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the RestApi.' })),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the RestApi.' }))
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A version identifier for the API.' }),
      )
      .exactOptional(),
    cloneFrom: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the RestApi that you want to clone from.' }),
      )
      .exactOptional(),
    binaryMediaTypes: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
          }),
      )
      .exactOptional(),
    minimumCompressionSize: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
          }),
      )
      .exactOptional(),
    apiKeySource: z
      .intersection(
        ApiKeySourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
          }),
      )
      .exactOptional(),
    endpointConfiguration: z
      .intersection(
        EndpointConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint configuration of this RestApi showing the endpoint types of the API. ',
          }),
      )
      .exactOptional(),
    policy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
      )
      .exactOptional(),
    disableExecuteApiEndpoint: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The POST Request to add a new RestApi resource to your collection.' })

export type CreateRestApiRequest = z.infer<typeof CreateRestApiRequestSchema>

export const CreateStageRequestSchema = z
  .object({
    stageName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
        }),
    ),
    deploymentId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier of the Deployment resource for the Stage resource.' }),
    ),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the Stage resource.' }),
      )
      .exactOptional(),
    cacheClusterEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether cache clustering is enabled for the stage.' }),
      )
      .exactOptional(),
    cacheClusterSize: z
      .intersection(
        CacheClusterSizeSchema,
        z
          .any()
          .meta({
            description:
              'The stage\'s cache capacity in GB. For more information about choosing a cache size, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html">Enabling API caching to enhance responsiveness</a>.',
          }),
      )
      .exactOptional(),
    variables: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          }),
      )
      .exactOptional(),
    documentationVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The version of the associated API documentation.' }),
      )
      .exactOptional(),
    canarySettings: z
      .intersection(
        CanarySettingsSchema,
        z.any().meta({ description: 'The canary deployment settings of this stage.' }),
      )
      .exactOptional(),
    tracingEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Requests API Gateway to create a Stage resource.' })

export type CreateStageRequest = z.infer<typeof CreateStageRequestSchema>

export const CreateUsagePlanKeyRequestSchema = z
  .object({
    keyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier of a UsagePlanKey resource for a plan customer.' }),
    ),
    keyType: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The type of a UsagePlanKey resource for a plan customer.' }),
    ),
  })
  .meta({
    description:
      'The POST request to create a usage plan key for adding an existing API key to a usage plan.',
  })

export type CreateUsagePlanKeyRequest = z.infer<typeof CreateUsagePlanKeyRequestSchema>

export const CreateUsagePlanRequestSchema = z
  .object({
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the usage plan.' }),
    ),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the usage plan.' }),
      )
      .exactOptional(),
    apiStages: z
      .intersection(
        ListOfApiStageSchema,
        z.any().meta({ description: 'The associated API stages of the usage plan.' }),
      )
      .exactOptional(),
    throttle: z
      .intersection(
        ThrottleSettingsSchema,
        z.any().meta({ description: 'The throttling limits of the usage plan.' }),
      )
      .exactOptional(),
    quota: z
      .intersection(
        QuotaSettingsSchema,
        z.any().meta({ description: 'The quota of the usage plan.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The POST request to create a usage plan with the name, description, throttle limits and quota limits, as well as the associated API stages, specified in the payload.',
  })

export type CreateUsagePlanRequest = z.infer<typeof CreateUsagePlanRequestSchema>

export const CreateVpcLinkRequestSchema = z
  .object({
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name used to label and identify the VPC link.' }),
    ),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the VPC link.' }))
      .exactOptional(),
    targetArns: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
        }),
    ),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
  })

export type CreateVpcLinkRequest = z.infer<typeof CreateVpcLinkRequestSchema>

export const DeleteApiKeyRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the ApiKey resource.' })

export type DeleteApiKeyRequest = z.infer<typeof DeleteApiKeyRequestSchema>

export const DeleteAuthorizerRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete an existing Authorizer resource.' })

export type DeleteAuthorizerRequest = z.infer<typeof DeleteAuthorizerRequestSchema>

export const DeleteBasePathMappingRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the BasePathMapping resource.' })

export type DeleteBasePathMappingRequest = z.infer<typeof DeleteBasePathMappingRequestSchema>

export const DeleteClientCertificateRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the ClientCertificate resource.' })

export type DeleteClientCertificateRequest = z.infer<typeof DeleteClientCertificateRequestSchema>

export const DeleteDeploymentRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to delete a Deployment resource.' })

export type DeleteDeploymentRequest = z.infer<typeof DeleteDeploymentRequestSchema>

export const DeleteDocumentationPartRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an existing documentation part of an API.' })

export type DeleteDocumentationPartRequest = z.infer<typeof DeleteDocumentationPartRequestSchema>

export const DeleteDocumentationVersionRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an existing documentation version of an API.' })

export type DeleteDocumentationVersionRequest = z.infer<
  typeof DeleteDocumentationVersionRequestSchema
>

export const DeleteDomainNameRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the DomainName resource.' })

export type DeleteDomainNameRequest = z.infer<typeof DeleteDomainNameRequestSchema>

export const DeleteGatewayResponseRequestSchema = z
  .object({})
  .meta({
    description:
      'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
  })

export type DeleteGatewayResponseRequest = z.infer<typeof DeleteGatewayResponseRequestSchema>

export const DeleteIntegrationRequestSchema = z
  .object({})
  .meta({ description: 'Represents a delete integration request.' })

export type DeleteIntegrationRequest = z.infer<typeof DeleteIntegrationRequestSchema>

export const DeleteIntegrationResponseRequestSchema = z
  .object({})
  .meta({ description: 'Represents a delete integration response request.' })

export type DeleteIntegrationResponseRequest = z.infer<
  typeof DeleteIntegrationResponseRequestSchema
>

export const DeleteMethodRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete an existing Method resource.' })

export type DeleteMethodRequest = z.infer<typeof DeleteMethodRequestSchema>

export const DeleteMethodResponseRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete an existing MethodResponse resource.' })

export type DeleteMethodResponseRequest = z.infer<typeof DeleteMethodResponseRequestSchema>

export const DeleteModelRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete an existing model in an existing RestApi resource.' })

export type DeleteModelRequest = z.infer<typeof DeleteModelRequestSchema>

export const DeleteRequestValidatorRequestSchema = z
  .object({})
  .meta({ description: 'Deletes a specified RequestValidator of a given RestApi.' })

export type DeleteRequestValidatorRequest = z.infer<typeof DeleteRequestValidatorRequestSchema>

export const DeleteResourceRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete a Resource.' })

export type DeleteResourceRequest = z.infer<typeof DeleteResourceRequestSchema>

export const DeleteRestApiRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete the specified API from your collection.' })

export type DeleteRestApiRequest = z.infer<typeof DeleteRestApiRequestSchema>

export const DeleteStageRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to delete a Stage resource.' })

export type DeleteStageRequest = z.infer<typeof DeleteStageRequestSchema>

export const DeleteUsagePlanKeyRequestSchema = z
  .object({})
  .meta({
    description:
      'The DELETE request to delete a usage plan key and remove the underlying API key from the associated usage plan.',
  })

export type DeleteUsagePlanKeyRequest = z.infer<typeof DeleteUsagePlanKeyRequestSchema>

export const DeleteUsagePlanRequestSchema = z
  .object({})
  .meta({ description: 'The DELETE request to delete a usage plan of a given plan Id.' })

export type DeleteUsagePlanRequest = z.infer<typeof DeleteUsagePlanRequestSchema>

export const DeleteVpcLinkRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an existing VpcLink of a specified identifier.' })

export type DeleteVpcLinkRequest = z.infer<typeof DeleteVpcLinkRequestSchema>

export const FlushStageAuthorizersCacheRequestSchema = z
  .object({})
  .meta({ description: 'Request to flush authorizer cache entries on a specified stage.' })

export type FlushStageAuthorizersCacheRequest = z.infer<
  typeof FlushStageAuthorizersCacheRequestSchema
>

export const FlushStageCacheRequestSchema = z
  .object({})
  .meta({ description: "Requests API Gateway to flush a stage's cache." })

export type FlushStageCacheRequest = z.infer<typeof FlushStageCacheRequestSchema>

export const GenerateClientCertificateRequestSchema = z
  .object({
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the ClientCertificate.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to generate a ClientCertificate resource.' })

export type GenerateClientCertificateRequest = z.infer<
  typeof GenerateClientCertificateRequestSchema
>

export const GetAccountRequestSchema = z
  .object({})
  .meta({
    description: 'Requests API Gateway to get information about the current Account resource.',
  })

export type GetAccountRequest = z.infer<typeof GetAccountRequestSchema>

export const GetApiKeyRequestSchema = z
  .object({})
  .meta({ description: 'A request to get information about the current ApiKey resource.' })

export type GetApiKeyRequest = z.infer<typeof GetApiKeyRequestSchema>

export const GetApiKeysRequestSchema = z
  .object({})
  .meta({ description: 'A request to get information about the current ApiKeys resource.' })

export type GetApiKeysRequest = z.infer<typeof GetApiKeysRequestSchema>

export const GetAuthorizerRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe an existing Authorizer resource.' })

export type GetAuthorizerRequest = z.infer<typeof GetAuthorizerRequestSchema>

export const GetAuthorizersRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe an existing Authorizers resource.' })

export type GetAuthorizersRequest = z.infer<typeof GetAuthorizersRequestSchema>

export const GetBasePathMappingRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe a BasePathMapping resource.' })

export type GetBasePathMappingRequest = z.infer<typeof GetBasePathMappingRequestSchema>

export const GetBasePathMappingsRequestSchema = z
  .object({})
  .meta({
    description: 'A request to get information about a collection of BasePathMapping resources.',
  })

export type GetBasePathMappingsRequest = z.infer<typeof GetBasePathMappingsRequestSchema>

export const GetClientCertificateRequestSchema = z
  .object({})
  .meta({
    description: 'A request to get information about the current ClientCertificate resource.',
  })

export type GetClientCertificateRequest = z.infer<typeof GetClientCertificateRequestSchema>

export const GetClientCertificatesRequestSchema = z
  .object({})
  .meta({
    description: 'A request to get information about a collection of ClientCertificate resources.',
  })

export type GetClientCertificatesRequest = z.infer<typeof GetClientCertificatesRequestSchema>

export const GetDeploymentRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to get information about a Deployment resource.' })

export type GetDeploymentRequest = z.infer<typeof GetDeploymentRequestSchema>

export const GetDeploymentsRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to get information about a Deployments collection.' })

export type GetDeploymentsRequest = z.infer<typeof GetDeploymentsRequestSchema>

export const GetDocumentationPartRequestSchema = z
  .object({})
  .meta({ description: 'Gets a specified documentation part of a given API.' })

export type GetDocumentationPartRequest = z.infer<typeof GetDocumentationPartRequestSchema>

export const LocationStatusTypeSchema = z.enum(['DOCUMENTED', 'UNDOCUMENTED'])

export type LocationStatusType = z.infer<typeof LocationStatusTypeSchema>

export const GetDocumentationPartsRequestSchema = z
  .object({})
  .meta({
    description:
      'Gets the documentation parts of an API. The result may be filtered by the type, name, or path of API entities (targets).',
  })

export type GetDocumentationPartsRequest = z.infer<typeof GetDocumentationPartsRequestSchema>

export const GetDocumentationVersionRequestSchema = z
  .object({})
  .meta({ description: 'Gets a documentation snapshot of an API.' })

export type GetDocumentationVersionRequest = z.infer<typeof GetDocumentationVersionRequestSchema>

export const GetDocumentationVersionsRequestSchema = z
  .object({})
  .meta({ description: 'Gets the documentation versions of an API.' })

export type GetDocumentationVersionsRequest = z.infer<typeof GetDocumentationVersionsRequestSchema>

export const GetDomainNameRequestSchema = z
  .object({})
  .meta({ description: 'Request to get the name of a DomainName resource.' })

export type GetDomainNameRequest = z.infer<typeof GetDomainNameRequestSchema>

export const GetDomainNamesRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe a collection of DomainName resources.' })

export type GetDomainNamesRequest = z.infer<typeof GetDomainNamesRequestSchema>

export const GetExportRequestSchema = z
  .object({})
  .meta({ description: 'Request a new export of a RestApi for a particular Stage.' })

export type GetExportRequest = z.infer<typeof GetExportRequestSchema>

export const GetGatewayResponseRequestSchema = z
  .object({})
  .meta({
    description: 'Gets a GatewayResponse of a specified response type on the given RestApi.',
  })

export type GetGatewayResponseRequest = z.infer<typeof GetGatewayResponseRequestSchema>

export const GetGatewayResponsesRequestSchema = z
  .object({})
  .meta({
    description:
      'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
  })

export type GetGatewayResponsesRequest = z.infer<typeof GetGatewayResponsesRequestSchema>

export const GetIntegrationRequestSchema = z
  .object({})
  .meta({ description: 'Represents a request to get the integration configuration.' })

export type GetIntegrationRequest = z.infer<typeof GetIntegrationRequestSchema>

export const GetIntegrationResponseRequestSchema = z
  .object({})
  .meta({ description: 'Represents a get integration response request.' })

export type GetIntegrationResponseRequest = z.infer<typeof GetIntegrationResponseRequestSchema>

export const GetMethodRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe an existing Method resource.' })

export type GetMethodRequest = z.infer<typeof GetMethodRequestSchema>

export const GetMethodResponseRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe a MethodResponse resource.' })

export type GetMethodResponseRequest = z.infer<typeof GetMethodResponseRequestSchema>

export const GetModelRequestSchema = z
  .object({})
  .meta({
    description: 'Request to list information about a model in an existing RestApi resource.',
  })

export type GetModelRequest = z.infer<typeof GetModelRequestSchema>

export const GetModelTemplateRequestSchema = z
  .object({})
  .meta({
    description: 'Request to generate a sample mapping template used to transform the payload.',
  })

export type GetModelTemplateRequest = z.infer<typeof GetModelTemplateRequestSchema>

export const GetModelsRequestSchema = z
  .object({})
  .meta({ description: 'Request to list existing Models defined for a RestApi resource.' })

export type GetModelsRequest = z.infer<typeof GetModelsRequestSchema>

export const GetRequestValidatorRequestSchema = z
  .object({})
  .meta({ description: 'Gets a RequestValidator of a given RestApi.' })

export type GetRequestValidatorRequest = z.infer<typeof GetRequestValidatorRequestSchema>

export const GetRequestValidatorsRequestSchema = z
  .object({})
  .meta({ description: 'Gets the RequestValidators collection of a given RestApi.' })

export type GetRequestValidatorsRequest = z.infer<typeof GetRequestValidatorsRequestSchema>

export const GetResourceRequestSchema = z
  .object({})
  .meta({ description: 'Request to list information about a resource.' })

export type GetResourceRequest = z.infer<typeof GetResourceRequestSchema>

export const GetResourcesRequestSchema = z
  .object({})
  .meta({ description: 'Request to list information about a collection of resources.' })

export type GetResourcesRequest = z.infer<typeof GetResourcesRequestSchema>

export const GetRestApiRequestSchema = z
  .object({})
  .meta({
    description: 'The GET request to list an existing RestApi defined for your collection. ',
  })

export type GetRestApiRequest = z.infer<typeof GetRestApiRequestSchema>

export const GetRestApisRequestSchema = z
  .object({})
  .meta({ description: 'The GET request to list existing RestApis defined for your collection.' })

export type GetRestApisRequest = z.infer<typeof GetRestApisRequestSchema>

export const GetSdkRequestSchema = z
  .object({})
  .meta({ description: 'Request a new generated client SDK for a RestApi and Stage.' })

export type GetSdkRequest = z.infer<typeof GetSdkRequestSchema>

export const GetSdkTypeRequestSchema = z
  .object({})
  .meta({ description: 'Get an SdkType instance.' })

export type GetSdkTypeRequest = z.infer<typeof GetSdkTypeRequestSchema>

export const GetSdkTypesRequestSchema = z
  .object({})
  .meta({ description: 'Get the SdkTypes collection.' })

export type GetSdkTypesRequest = z.infer<typeof GetSdkTypesRequestSchema>

export const GetStageRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to get information about a Stage resource.' })

export type GetStageRequest = z.infer<typeof GetStageRequestSchema>

export const GetStagesRequestSchema = z
  .object({})
  .meta({
    description: 'Requests API Gateway to get information about one or more Stage resources.',
  })

export type GetStagesRequest = z.infer<typeof GetStagesRequestSchema>

export const GetTagsRequestSchema = z
  .object({})
  .meta({ description: 'Gets the Tags collection for a given resource.' })

export type GetTagsRequest = z.infer<typeof GetTagsRequestSchema>

export const GetUsagePlanKeyRequestSchema = z
  .object({})
  .meta({ description: 'The GET request to get a usage plan key of a given key identifier.' })

export type GetUsagePlanKeyRequest = z.infer<typeof GetUsagePlanKeyRequestSchema>

export const GetUsagePlanKeysRequestSchema = z
  .object({})
  .meta({
    description:
      'The GET request to get all the usage plan keys representing the API keys added to a specified usage plan.',
  })

export type GetUsagePlanKeysRequest = z.infer<typeof GetUsagePlanKeysRequestSchema>

export const GetUsagePlanRequestSchema = z
  .object({})
  .meta({ description: 'The GET request to get a usage plan of a given plan identifier.' })

export type GetUsagePlanRequest = z.infer<typeof GetUsagePlanRequestSchema>

export const GetUsagePlansRequestSchema = z
  .object({})
  .meta({ description: "The GET request to get all the usage plans of the caller's account." })

export type GetUsagePlansRequest = z.infer<typeof GetUsagePlansRequestSchema>

export const GetUsageRequestSchema = z
  .object({})
  .meta({
    description:
      'The GET request to get the usage data of a usage plan in a specified time interval.',
  })

export type GetUsageRequest = z.infer<typeof GetUsageRequestSchema>

export const GetVpcLinkRequestSchema = z
  .object({})
  .meta({ description: "Gets a specified VPC link under the caller's account in a region." })

export type GetVpcLinkRequest = z.infer<typeof GetVpcLinkRequestSchema>

export const GetVpcLinksRequestSchema = z
  .object({})
  .meta({
    description: "Gets the VpcLinks collection under the caller's account in a selected region.",
  })

export type GetVpcLinksRequest = z.infer<typeof GetVpcLinksRequestSchema>

export const ImportApiKeysRequestSchema = z
  .object({
    body: z.intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        }),
    ),
  })
  .meta({
    description:
      'The POST request to import API keys from an external source, such as a CSV-formatted file.',
  })

export type ImportApiKeysRequest = z.infer<typeof ImportApiKeysRequestSchema>

export const PutModeSchema = z.enum(['merge', 'overwrite'])

export type PutMode = z.infer<typeof PutModeSchema>

export const ImportDocumentationPartsRequestSchema = z
  .object({
    body: z.intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
        }),
    ),
  })
  .meta({
    description: 'Import documentation parts from an external (e.g., OpenAPI) definition file. ',
  })

export type ImportDocumentationPartsRequest = z.infer<typeof ImportDocumentationPartsRequestSchema>

export const ImportRestApiRequestSchema = z
  .object({
    body: z.intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        }),
    ),
  })
  .meta({
    description:
      'A POST request to import an API to API Gateway using an input of an API definition file.',
  })

export type ImportRestApiRequest = z.infer<typeof ImportRestApiRequestSchema>

export const ListOfPatchOperationSchema = z
  .array(PatchOperationSchema)
  .meta({
    description:
      'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
  })

export type ListOfPatchOperation = z.infer<typeof ListOfPatchOperationSchema>

export const PutGatewayResponseRequestSchema = z
  .object({
    statusCode: z
      .intersection(
        StatusCodeSchema,
        z.any().meta({ description: 'The HTTP status code of the GatewayResponse.' }),
      )
      .exactOptional(),
    responseParameters: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
          }),
      )
      .exactOptional(),
    responseTemplates: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.',
  })

export type PutGatewayResponseRequest = z.infer<typeof PutGatewayResponseRequestSchema>

export const PutIntegrationRequestSchema = z
  .object({
    type: z.intersection(
      IntegrationTypeSchema,
      z.any().meta({ description: "Specifies a put integration input's type." }),
    ),
    integrationHttpMethod: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The HTTP method for the integration.' }),
      )
      .exactOptional(),
    uri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
          }),
      )
      .exactOptional(),
    connectionType: z
      .intersection(
        ConnectionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
          }),
      )
      .exactOptional(),
    connectionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
          }),
      )
      .exactOptional(),
    credentials: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether credentials are required for a put integration.',
          }),
      )
      .exactOptional(),
    requestParameters: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
          }),
      )
      .exactOptional(),
    requestTemplates: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
          }),
      )
      .exactOptional(),
    passthroughBehavior: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
          }),
      )
      .exactOptional(),
    cacheNamespace: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
          }),
      )
      .exactOptional(),
    cacheKeyParameters: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          }),
      )
      .exactOptional(),
    contentHandling: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
          }),
      )
      .exactOptional(),
    timeoutInMillis: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
          }),
      )
      .exactOptional(),
    tlsConfig: TlsConfigSchema.exactOptional(),
  })
  .meta({ description: "Sets up a method's integration." })

export type PutIntegrationRequest = z.infer<typeof PutIntegrationRequestSchema>

export const PutIntegrationResponseRequestSchema = z
  .object({
    selectionPattern: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Specifies the selection pattern of a put integration response.' }),
      )
      .exactOptional(),
    responseParameters: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
          }),
      )
      .exactOptional(),
    responseTemplates: z
      .intersection(
        MapOfStringToStringSchema,
        z.any().meta({ description: "Specifies a put integration response's templates." }),
      )
      .exactOptional(),
    contentHandling: z
      .intersection(
        ContentHandlingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a put integration response request.' })

export type PutIntegrationResponseRequest = z.infer<typeof PutIntegrationResponseRequestSchema>

export const PutMethodRequestSchema = z
  .object({
    authorizationType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
        }),
    ),
    authorizerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          }),
      )
      .exactOptional(),
    apiKeyRequired: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the method required a valid ApiKey.' }),
      )
      .exactOptional(),
    operationName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
          }),
      )
      .exactOptional(),
    requestParameters: z
      .intersection(
        MapOfStringToBooleanSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
          }),
      )
      .exactOptional(),
    requestModels: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
          }),
      )
      .exactOptional(),
    requestValidatorId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier of a RequestValidator for validating the method request.',
          }),
      )
      .exactOptional(),
    authorizationScopes: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to add a method to an existing Resource resource.' })

export type PutMethodRequest = z.infer<typeof PutMethodRequestSchema>

export const PutMethodResponseRequestSchema = z
  .object({
    responseParameters: z
      .intersection(
        MapOfStringToBooleanSchema,
        z
          .any()
          .meta({
            description:
              "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
          }),
      )
      .exactOptional(),
    responseModels: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to add a MethodResponse to an existing Method resource.' })

export type PutMethodResponseRequest = z.infer<typeof PutMethodResponseRequestSchema>

export const PutRestApiRequestSchema = z
  .object({
    body: z.intersection(
      BlobSchema,
      z
        .any()
        .meta({
          description:
            'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        }),
    ),
  })
  .meta({
    description:
      'A PUT request to update an existing API, with external API definitions specified as the request body.',
  })

export type PutRestApiRequest = z.infer<typeof PutRestApiRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      MapOfStringToStringSchema,
      z
        .any()
        .meta({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
    ),
  })
  .meta({ description: 'Adds or updates a tag on a given resource.' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestInvokeAuthorizerRequestSchema = z
  .object({
    headers: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
          }),
      )
      .exactOptional(),
    multiValueHeaders: z
      .intersection(
        MapOfStringToListSchema,
        z
          .any()
          .meta({
            description:
              'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
          }),
      )
      .exactOptional(),
    pathWithQueryString: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
          }),
      )
      .exactOptional(),
    body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The simulated request body of an incoming invocation request.' }),
      )
      .exactOptional(),
    stageVariables: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
          }),
      )
      .exactOptional(),
    additionalContext: z
      .intersection(
        MapOfStringToStringSchema,
        z.any().meta({ description: 'A key-value map of additional context variables.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Make a request to simulate the invocation of an Authorizer.' })

export type TestInvokeAuthorizerRequest = z.infer<typeof TestInvokeAuthorizerRequestSchema>

export const TestInvokeMethodRequestSchema = z
  .object({
    pathWithQueryString: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
          }),
      )
      .exactOptional(),
    body: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The simulated request body of an incoming invocation request.' }),
      )
      .exactOptional(),
    headers: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description: 'A key-value map of headers to simulate an incoming invocation request.',
          }),
      )
      .exactOptional(),
    multiValueHeaders: z
      .intersection(
        MapOfStringToListSchema,
        z
          .any()
          .meta({
            description:
              'The headers as a map from string to list of values to simulate an incoming invocation request.',
          }),
      )
      .exactOptional(),
    clientCertificateId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
          }),
      )
      .exactOptional(),
    stageVariables: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Make a request to simulate the invocation of a Method.' })

export type TestInvokeMethodRequest = z.infer<typeof TestInvokeMethodRequestSchema>

export const UntagResourceRequestSchema = z
  .object({})
  .meta({ description: 'Removes a tag from a given resource.' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccountRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Requests API Gateway to change information about the current Account resource.',
  })

export type UpdateAccountRequest = z.infer<typeof UpdateAccountRequestSchema>

export const UpdateApiKeyRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to change information about an ApiKey resource.' })

export type UpdateApiKeyRequest = z.infer<typeof UpdateApiKeyRequestSchema>

export const UpdateAuthorizerRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to update an existing Authorizer resource.' })

export type UpdateAuthorizerRequest = z.infer<typeof UpdateAuthorizerRequestSchema>

export const UpdateBasePathMappingRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to change information about the BasePathMapping resource.' })

export type UpdateBasePathMappingRequest = z.infer<typeof UpdateBasePathMappingRequestSchema>

export const UpdateClientCertificateRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to change information about an ClientCertificate resource.' })

export type UpdateClientCertificateRequest = z.infer<typeof UpdateClientCertificateRequestSchema>

export const UpdateDeploymentRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Requests API Gateway to change information about a Deployment resource.' })

export type UpdateDeploymentRequest = z.infer<typeof UpdateDeploymentRequestSchema>

export const UpdateDocumentationPartRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an existing documentation part of a given API.' })

export type UpdateDocumentationPartRequest = z.infer<typeof UpdateDocumentationPartRequestSchema>

export const UpdateDocumentationVersionRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an existing documentation version of an API.' })

export type UpdateDocumentationVersionRequest = z.infer<
  typeof UpdateDocumentationVersionRequestSchema
>

export const UpdateDomainNameRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to change information about the DomainName resource.' })

export type UpdateDomainNameRequest = z.infer<typeof UpdateDomainNameRequestSchema>

export const UpdateGatewayResponseRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Updates a GatewayResponse of a specified response type on the given RestApi.',
  })

export type UpdateGatewayResponseRequest = z.infer<typeof UpdateGatewayResponseRequestSchema>

export const UpdateIntegrationRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an update integration request.' })

export type UpdateIntegrationRequest = z.infer<typeof UpdateIntegrationRequestSchema>

export const UpdateIntegrationResponseRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an update integration response request.' })

export type UpdateIntegrationResponseRequest = z.infer<
  typeof UpdateIntegrationResponseRequestSchema
>

export const UpdateMethodRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to update an existing Method resource.' })

export type UpdateMethodRequest = z.infer<typeof UpdateMethodRequestSchema>

export const UpdateMethodResponseRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update an existing MethodResponse resource.' })

export type UpdateMethodResponseRequest = z.infer<typeof UpdateMethodResponseRequestSchema>

export const UpdateModelRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to update an existing model in an existing RestApi resource.' })

export type UpdateModelRequest = z.infer<typeof UpdateModelRequestSchema>

export const UpdateRequestValidatorRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates a RequestValidator of a given RestApi.' })

export type UpdateRequestValidatorRequest = z.infer<typeof UpdateRequestValidatorRequestSchema>

export const UpdateResourceRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to change information about a Resource resource.' })

export type UpdateResourceRequest = z.infer<typeof UpdateResourceRequestSchema>

export const UpdateRestApiRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to update an existing RestApi resource in your collection.' })

export type UpdateRestApiRequest = z.infer<typeof UpdateRestApiRequestSchema>

export const UpdateStageRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Requests API Gateway to change information about a Stage resource.' })

export type UpdateStageRequest = z.infer<typeof UpdateStageRequestSchema>

export const UpdateUsagePlanRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The PATCH request to update a usage plan of a given plan Id.' })

export type UpdateUsagePlanRequest = z.infer<typeof UpdateUsagePlanRequestSchema>

export const UpdateUsageRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The PATCH request to grant a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
  })

export type UpdateUsageRequest = z.infer<typeof UpdateUsageRequestSchema>

export const UpdateVpcLinkRequestSchema = z
  .object({
    patchOperations: z
      .intersection(
        ListOfPatchOperationSchema,
        z
          .any()
          .meta({
            description:
              'For more information about supported patch operations, see <a href="https://docs.aws.amazon.com/apigateway/latest/api/patch-operations.html">Patch Operations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates an existing VpcLink of a specified identifier.' })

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

export const getApikeysHandler = defineHandler({
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    customerId: z.string().exactOptional(),
    includeValues: z.stringbool().exactOptional(),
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
  response: ApiKeysSchema,
})

export const postApikeysHandler = defineHandler({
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
    name: z.string().meta({ description: 'The name of the ApiKey.' }).exactOptional(),
    description: z.string().meta({ description: 'The description of the ApiKey.' }).exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Specifies whether the ApiKey can be used by callers.' })
      .exactOptional(),
    generateDistinctId: z
      .boolean()
      .meta({
        description:
          'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'Specifies a value of the API key.' }).exactOptional(),
    stageKeys: z
      .array(StageKeySchema)
      .meta({
        description: 'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
      })
      .exactOptional(),
    customerId: z
      .string()
      .meta({
        description:
          'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      })
      .exactOptional(),
  }),
  response: ApiKeySchema,
})

export const getApikeysApiKeyHandler = defineHandler({
  param: z.object({ api_Key: z.string() }),
  query: z.object({ includeValue: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ApiKeySchema,
})

export const deleteApikeysApiKeyHandler = defineHandler({
  param: z.object({ api_Key: z.string() }),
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

export const patchApikeysApiKeyHandler = defineHandler({
  param: z.object({ api_Key: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: ApiKeySchema,
})

export const getRestapisRestapiIdAuthorizersHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: AuthorizersSchema,
})

export const postRestapisRestapiIdAuthorizersHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
    name: z.string().meta({ description: 'The name of the authorizer.' }),
    type: z
      .enum(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS'])
      .meta({
        description:
          'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
      }),
    providerARNs: z
      .array(ProviderARNSchema)
      .meta({
        description:
          'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
      })
      .exactOptional(),
    authType: z
      .string()
      .meta({
        description:
          'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
      })
      .exactOptional(),
    authorizerUri: z
      .string()
      .meta({
        description:
          "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
      })
      .exactOptional(),
    authorizerCredentials: z
      .string()
      .meta({
        description:
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
      })
      .exactOptional(),
    identitySource: z
      .string()
      .meta({
        description:
          'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
      })
      .exactOptional(),
    identityValidationExpression: z
      .string()
      .meta({
        description:
          "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
      })
      .exactOptional(),
    authorizerResultTtlInSeconds: z
      .int()
      .meta({
        description:
          'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
      })
      .exactOptional(),
  }),
  response: AuthorizerSchema,
})

export const getRestapisRestapiIdDeploymentsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: DeploymentsSchema,
})

export const postRestapisRestapiIdDeploymentsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
    stageName: z
      .string()
      .meta({
        description: 'The name of the Stage resource for the Deployment resource to create.',
      })
      .exactOptional(),
    stageDescription: z
      .string()
      .meta({
        description: 'The description of the Stage resource for the Deployment resource to create.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description for the Deployment resource to create.' })
      .exactOptional(),
    cacheClusterEnabled: z
      .boolean()
      .meta({
        description: 'Enables a cache cluster for the Stage resource specified in the input.',
      })
      .exactOptional(),
    cacheClusterSize: z
      .enum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'])
      .meta({ description: 'Returns the size of the CacheCluster.' })
      .exactOptional(),
    variables: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
      })
      .exactOptional(),
    canarySettings: z
      .object({
        percentTraffic: z
          .intersection(
            DoubleSchema,
            z
              .any()
              .meta({
                description:
                  'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
              }),
          )
          .exactOptional(),
        stageVariableOverrides: z
          .intersection(
            MapOfStringToStringSchema,
            z
              .any()
              .meta({
                description:
                  'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
              }),
          )
          .exactOptional(),
        useStageCache: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The input configuration for a canary deployment.' })
      .exactOptional(),
    tracingEnabled: z
      .boolean()
      .meta({
        description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
      })
      .exactOptional(),
  }),
  response: DeploymentSchema,
})

export const getRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    type: z
      .enum([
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
      .exactOptional(),
    name: z.string().exactOptional(),
    path: z.string().exactOptional(),
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    locationStatus: z.enum(['DOCUMENTED', 'UNDOCUMENTED']).exactOptional(),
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
  response: DocumentationPartsSchema,
})

export const putRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    mode: z.enum(['merge', 'overwrite']).exactOptional(),
    failonwarnings: z.stringbool().exactOptional(),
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
    body: z
      .string()
      .meta({
        description:
          'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
      }),
  }),
  response: DocumentationPartIdsSchema,
})

export const postRestapisRestapiIdDocumentationPartsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
    location: z
      .object({
        type: z
          .intersection(
            DocumentationPartTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
              }),
          )
          .exactOptional(),
        path: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
              }),
          )
          .exactOptional(),
        method: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
              }),
          )
          .exactOptional(),
        statusCode: z
          .intersection(
            DocumentationPartLocationStatusCodeSchema,
            z
              .any()
              .meta({
                description:
                  "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
              }),
          )
          .exactOptional(),
        name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the target API entity to which the documentation applies.' }),
    properties: z
      .string()
      .meta({
        description:
          'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
      }),
  }),
  response: DocumentationPartSchema,
})

export const getRestapisRestapiIdDocumentationVersionsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: DocumentationVersionsSchema,
})

export const postRestapisRestapiIdDocumentationVersionsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
    documentationVersion: z
      .string()
      .meta({ description: 'The version identifier of the new snapshot.' }),
    stageName: z
      .string()
      .meta({ description: 'The stage name to be associated with the new documentation snapshot.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description about the new documentation snapshot.' })
      .exactOptional(),
  }),
  response: DocumentationVersionSchema,
})

export const getRestapisRestapiIdModelsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ModelsSchema,
})

export const postRestapisRestapiIdModelsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
    name: z.string().meta({ description: 'The name of the model. Must be alphanumeric.' }),
    description: z.string().meta({ description: 'The description of the model.' }).exactOptional(),
    schema: z
      .string()
      .meta({
        description:
          'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
      })
      .exactOptional(),
    contentType: z.string().meta({ description: 'The content-type for the model.' }),
  }),
  response: ModelSchema,
})

export const getRestapisRestapiIdRequestvalidatorsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: RequestValidatorsSchema,
})

export const postRestapisRestapiIdRequestvalidatorsHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
      .meta({ description: 'The name of the to-be-created RequestValidator.' })
      .exactOptional(),
    validateRequestBody: z
      .boolean()
      .meta({
        description:
          'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
      })
      .exactOptional(),
    validateRequestParameters: z
      .boolean()
      .meta({
        description:
          'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
      })
      .exactOptional(),
  }),
  response: RequestValidatorSchema,
})

export const postRestapisRestapiIdResourcesParentIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), parent_id: z.string() }),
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
    pathPart: z.string().meta({ description: 'The last path segment for this resource.' }),
  }),
  response: ResourceSchema,
})

export const getRestapisHandler = defineHandler({
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: RestApisSchema,
})

export const postRestapisHandler = defineHandler({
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
    name: z.string().meta({ description: 'The name of the RestApi.' }),
    description: z
      .string()
      .meta({ description: 'The description of the RestApi.' })
      .exactOptional(),
    version: z.string().meta({ description: 'A version identifier for the API.' }).exactOptional(),
    cloneFrom: z
      .string()
      .meta({ description: 'The ID of the RestApi that you want to clone from.' })
      .exactOptional(),
    binaryMediaTypes: z
      .array(StringSchema)
      .meta({
        description:
          'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
      })
      .exactOptional(),
    minimumCompressionSize: z
      .int()
      .meta({
        description:
          'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
      })
      .exactOptional(),
    apiKeySource: z
      .enum(['HEADER', 'AUTHORIZER'])
      .meta({
        description:
          'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
      })
      .exactOptional(),
    endpointConfiguration: z
      .object({
        types: z
          .intersection(
            ListOfEndpointTypeSchema,
            z
              .any()
              .meta({
                description:
                  'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
              }),
          )
          .exactOptional(),
        vpcEndpointIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
      })
      .exactOptional(),
    policy: z
      .string()
      .meta({
        description:
          'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      })
      .exactOptional(),
    disableExecuteApiEndpoint: z
      .boolean()
      .meta({
        description:
          'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
      })
      .exactOptional(),
  }),
  response: RestApiSchema,
})

export const getRestapisRestapiIdStagesHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({ deploymentId: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StagesSchema,
})

export const postRestapisRestapiIdStagesHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
    stageName: z
      .string()
      .meta({
        description:
          'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
      }),
    deploymentId: z
      .string()
      .meta({ description: 'The identifier of the Deployment resource for the Stage resource.' }),
    description: z
      .string()
      .meta({ description: 'The description of the Stage resource.' })
      .exactOptional(),
    cacheClusterEnabled: z
      .boolean()
      .meta({ description: 'Whether cache clustering is enabled for the stage.' })
      .exactOptional(),
    cacheClusterSize: z
      .enum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'])
      .meta({ description: 'Returns the size of the CacheCluster.' })
      .exactOptional(),
    variables: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
      })
      .exactOptional(),
    documentationVersion: z
      .string()
      .meta({ description: 'The version of the associated API documentation.' })
      .exactOptional(),
    canarySettings: z
      .object({
        percentTraffic: z
          .intersection(
            DoubleSchema,
            z
              .any()
              .meta({
                description: 'The percent (0-100) of traffic diverted to a canary deployment.',
              }),
          )
          .exactOptional(),
        deploymentId: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The ID of the canary deployment.' }),
          )
          .exactOptional(),
        stageVariableOverrides: z
          .intersection(
            MapOfStringToStringSchema,
            z
              .any()
              .meta({
                description:
                  'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
              }),
          )
          .exactOptional(),
        useStageCache: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration settings of a canary deployment.' })
      .exactOptional(),
    tracingEnabled: z
      .boolean()
      .meta({
        description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      })
      .exactOptional(),
  }),
  response: StageSchema,
})

export const getRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), authorizer_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: AuthorizerSchema,
})

export const postRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), authorizer_id: z.string() }),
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
    headers: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
      })
      .exactOptional(),
    multiValueHeaders: z
      .record(z.string(), ListOfStringSchema)
      .meta({
        description:
          'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
      })
      .exactOptional(),
    pathWithQueryString: z
      .string()
      .meta({
        description:
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
      })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The simulated request body of an incoming invocation request.' })
      .exactOptional(),
    stageVariables: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
      })
      .exactOptional(),
    additionalContext: z
      .record(z.string(), StringSchema)
      .meta({ description: 'A key-value map of additional context variables.' })
      .exactOptional(),
  }),
  response: TestInvokeAuthorizerResponseSchema,
})

export const deleteRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), authorizer_id: z.string() }),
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

export const patchRestapisRestapiIdAuthorizersAuthorizerIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), authorizer_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: AuthorizerSchema,
})

export const getRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), deployment_id: z.string() }),
  query: z.object({
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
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
  response: DeploymentSchema,
})

export const deleteRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), deployment_id: z.string() }),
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

export const patchRestapisRestapiIdDeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), deployment_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: DeploymentSchema,
})

export const getRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), part_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DocumentationPartSchema,
})

export const deleteRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), part_id: z.string() }),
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

export const patchRestapisRestapiIdDocumentationPartsPartIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), part_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: DocumentationPartSchema,
})

export const getRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), doc_version: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DocumentationVersionSchema,
})

export const deleteRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), doc_version: z.string() }),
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

export const patchRestapisRestapiIdDocumentationVersionsDocVersionHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), doc_version: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: DocumentationVersionSchema,
})

export const getRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: z.object({
    restapi_id: z.string(),
    response_type: z.enum([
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
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GatewayResponseSchema,
})

export const putRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: z.object({
    restapi_id: z.string(),
    response_type: z.enum([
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
    statusCode: z
      .string()
      .regex(/[1-5]\d\d/)
      .meta({ description: 'The status code.' })
      .exactOptional(),
    responseParameters: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
      })
      .exactOptional(),
    responseTemplates: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
      })
      .exactOptional(),
  }),
  response: GatewayResponseSchema,
})

export const deleteRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: z.object({
    restapi_id: z.string(),
    response_type: z.enum([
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

export const patchRestapisRestapiIdGatewayresponsesResponseTypeHandler = defineHandler({
  param: z.object({
    restapi_id: z.string(),
    response_type: z.enum([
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: GatewayResponseSchema,
})

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: IntegrationSchema,
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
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
      type: z
        .enum(['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
        .meta({
          description:
            'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
        }),
      httpMethod: z
        .string()
        .meta({ description: 'The HTTP method for the integration.' })
        .exactOptional(),
      uri: z
        .string()
        .meta({
          description:
            'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
        })
        .exactOptional(),
      connectionType: z
        .enum(['INTERNET', 'VPC_LINK'])
        .meta({
          description:
            'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
        })
        .exactOptional(),
      connectionId: z
        .string()
        .meta({
          description:
            'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
        })
        .exactOptional(),
      credentials: z
        .string()
        .meta({ description: 'Specifies whether credentials are required for a put integration.' })
        .exactOptional(),
      requestParameters: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
        })
        .exactOptional(),
      requestTemplates: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
        })
        .exactOptional(),
      passthroughBehavior: z
        .string()
        .meta({
          description:
            'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
        })
        .exactOptional(),
      cacheNamespace: z
        .string()
        .meta({
          description:
            'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
        })
        .exactOptional(),
      cacheKeyParameters: z
        .array(StringSchema)
        .meta({
          description:
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
        })
        .exactOptional(),
      contentHandling: z
        .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
        .meta({
          description:
            '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
        })
        .exactOptional(),
      timeoutInMillis: z
        .int()
        .meta({
          description:
            'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
        })
        .exactOptional(),
      tlsConfig: z
        .object({
          insecureSkipVerification: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Specifies the TLS configuration for an integration.' })
        .exactOptional(),
    }),
    response: IntegrationSchema,
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationHandler =
  defineHandler({
    param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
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
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
    }),
    response: IntegrationSchema,
  })

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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
    response: IntegrationResponseSchema,
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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
      selectionPattern: z
        .string()
        .meta({ description: 'Specifies the selection pattern of a put integration response.' })
        .exactOptional(),
      responseParameters: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
        })
        .exactOptional(),
      responseTemplates: z
        .record(z.string(), StringSchema)
        .meta({ description: "Specifies a put integration response's templates." })
        .exactOptional(),
      contentHandling: z
        .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
        .meta({
          description:
            '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
        })
        .exactOptional(),
    }),
    response: IntegrationResponseSchema,
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
    }),
    response: IntegrationResponseSchema,
  })

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: MethodSchema,
})

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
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
    authorizationType: z
      .string()
      .meta({
        description:
          "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
      }),
    authorizerId: z
      .string()
      .meta({
        description:
          'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
      })
      .exactOptional(),
    apiKeyRequired: z
      .boolean()
      .meta({ description: 'Specifies whether the method required a valid ApiKey.' })
      .exactOptional(),
    operationName: z
      .string()
      .meta({
        description:
          'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
      })
      .exactOptional(),
    requestParameters: z
      .record(z.string(), NullableBooleanSchema)
      .meta({
        description:
          'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
      })
      .exactOptional(),
    requestModels: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
      })
      .exactOptional(),
    requestValidatorId: z
      .string()
      .meta({
        description: 'The identifier of a RequestValidator for validating the method request.',
      })
      .exactOptional(),
    authorizationScopes: z
      .array(StringSchema)
      .meta({
        description:
          'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
      })
      .exactOptional(),
  }),
  response: MethodSchema,
})

export const postRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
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
    pathWithQueryString: z
      .string()
      .meta({
        description:
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
      })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The simulated request body of an incoming invocation request.' })
      .exactOptional(),
    headers: z
      .record(z.string(), StringSchema)
      .meta({
        description: 'A key-value map of headers to simulate an incoming invocation request.',
      })
      .exactOptional(),
    multiValueHeaders: z
      .record(z.string(), ListOfStringSchema)
      .meta({
        description:
          'The headers as a map from string to list of values to simulate an incoming invocation request.',
      })
      .exactOptional(),
    clientCertificateId: z
      .string()
      .meta({
        description:
          'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
      })
      .exactOptional(),
    stageVariables: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
      })
      .exactOptional(),
  }),
  response: TestInvokeMethodResponseSchema,
})

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: MethodSchema,
})

export const getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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
    response: MethodResponseSchema,
  })

export const putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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
      responseParameters: z
        .record(z.string(), NullableBooleanSchema)
        .meta({
          description:
            "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
        })
        .exactOptional(),
      responseModels: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
        })
        .exactOptional(),
    }),
    response: MethodResponseSchema,
  })

export const deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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

export const patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCodeHandler =
  defineHandler({
    param: z.object({
      restapi_id: z.string(),
      resource_id: z.string(),
      http_method: z.string(),
      status_code: z
        .string()
        .regex(/[1-5]\d\d/)
        .meta({ description: 'The status code.' }),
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
      patchOperations: z
        .array(PatchOperationSchema)
        .meta({
          description:
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
        })
        .exactOptional(),
    }),
    response: MethodResponseSchema,
  })

export const getRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), model_name: z.string() }),
  query: z.object({ flatten: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ModelSchema,
})

export const deleteRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), model_name: z.string() }),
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

export const patchRestapisRestapiIdModelsModelNameHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), model_name: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: ModelSchema,
})

export const getRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), requestvalidator_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RequestValidatorSchema,
})

export const deleteRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), requestvalidator_id: z.string() }),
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

export const patchRestapisRestapiIdRequestvalidatorsRequestvalidatorIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), requestvalidator_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: RequestValidatorSchema,
})

export const getRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string() }),
  query: z.object({
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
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
  response: ResourceSchema,
})

export const deleteRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string() }),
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

export const patchRestapisRestapiIdResourcesResourceIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), resource_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: ResourceSchema,
})

export const getRestapisRestapiIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RestApiSchema,
})

export const putRestapisRestapiIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    mode: z.enum(['merge', 'overwrite']).exactOptional(),
    failonwarnings: z.stringbool().exactOptional(),
    parameters: z.record(z.string(), StringSchema).exactOptional(),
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
    body: z
      .string()
      .meta({
        description:
          'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      }),
  }),
  response: RestApiSchema,
})

export const deleteRestapisRestapiIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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

export const patchRestapisRestapiIdHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: RestApiSchema,
})

export const getRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), stage_name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StageSchema,
})

export const deleteRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), stage_name: z.string() }),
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

export const patchRestapisRestapiIdStagesStageNameHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), stage_name: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: StageSchema,
})

export const deleteRestapisRestapiIdStagesStageNameCacheAuthorizersHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), stage_name: z.string() }),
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

export const deleteRestapisRestapiIdStagesStageNameCacheDataHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), stage_name: z.string() }),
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

export const getRestapisRestapiIdStagesStageNameExportsExportTypeHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), stage_name: z.string(), export_type: z.string() }),
  query: z.object({ parameters: z.record(z.string(), StringSchema).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    accept: z.string().exactOptional(),
  }),
  response: ExportResponseSchema,
})

export const getRestapisRestapiIdGatewayresponsesHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: GatewayResponsesSchema,
})

export const getRestapisRestapiIdModelsModelNameDefaultTemplateHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), model_name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: TemplateSchema,
})

export const getRestapisRestapiIdResourcesHandler = defineHandler({
  param: z.object({ restapi_id: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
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
  response: ResourcesSchema,
})

export const getRestapisRestapiIdStagesStageNameSdksSdkTypeHandler = defineHandler({
  param: z.object({ restapi_id: z.string(), stage_name: z.string(), sdk_type: z.string() }),
  query: z.object({ parameters: z.record(z.string(), StringSchema).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: SdkResponseSchema,
})

export const getDomainnamesDomainNameBasepathmappingsHandler = defineHandler({
  param: z.object({ domain_name: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: BasePathMappingsSchema,
})

export const postDomainnamesDomainNameBasepathmappingsHandler = defineHandler({
  param: z.object({ domain_name: z.string() }),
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
    basePath: z
      .string()
      .meta({
        description:
          "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
      })
      .exactOptional(),
    restApiId: z.string().meta({ description: 'The string identifier of the associated RestApi.' }),
    stage: z
      .string()
      .meta({
        description:
          "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
      })
      .exactOptional(),
  }),
  response: BasePathMappingSchema,
})

export const getDomainnamesHandler = defineHandler({
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: DomainNamesSchema,
})

export const postDomainnamesHandler = defineHandler({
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
    domainName: z.string().meta({ description: 'The name of the DomainName resource.' }),
    certificateName: z
      .string()
      .meta({
        description:
          'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
      })
      .exactOptional(),
    certificateBody: z
      .string()
      .meta({
        description:
          '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
      })
      .exactOptional(),
    certificatePrivateKey: z
      .string()
      .meta({
        description:
          "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
      })
      .exactOptional(),
    certificateChain: z
      .string()
      .meta({
        description:
          '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
      })
      .exactOptional(),
    certificateArn: z
      .string()
      .meta({
        description:
          'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
      })
      .exactOptional(),
    regionalCertificateName: z
      .string()
      .meta({
        description:
          'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
      })
      .exactOptional(),
    regionalCertificateArn: z
      .string()
      .meta({
        description:
          'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
      })
      .exactOptional(),
    endpointConfiguration: z
      .object({
        types: z
          .intersection(
            ListOfEndpointTypeSchema,
            z
              .any()
              .meta({
                description:
                  'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
              }),
          )
          .exactOptional(),
        vpcEndpointIds: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      })
      .exactOptional(),
    securityPolicy: z
      .enum(['TLS_1_0', 'TLS_1_2'])
      .meta({
        description:
          'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
      })
      .exactOptional(),
    mutualTlsAuthentication: z
      .object({
        truststoreUri: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
              }),
          )
          .exactOptional(),
        truststoreVersion: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
      })
      .exactOptional(),
    ownershipVerificationCertificateArn: z
      .string()
      .meta({
        description:
          'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
      })
      .exactOptional(),
  }),
  response: DomainNameSchema,
})

export const getDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: z.object({ domain_name: z.string(), base_path: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: BasePathMappingSchema,
})

export const deleteDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: z.object({ domain_name: z.string(), base_path: z.string() }),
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

export const patchDomainnamesDomainNameBasepathmappingsBasePathHandler = defineHandler({
  param: z.object({ domain_name: z.string(), base_path: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: BasePathMappingSchema,
})

export const getDomainnamesDomainNameHandler = defineHandler({
  param: z.object({ domain_name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DomainNameSchema,
})

export const deleteDomainnamesDomainNameHandler = defineHandler({
  param: z.object({ domain_name: z.string() }),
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

export const patchDomainnamesDomainNameHandler = defineHandler({
  param: z.object({ domain_name: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: DomainNameSchema,
})

export const getUsageplansHandler = defineHandler({
  query: z.object({
    position: z.string().exactOptional(),
    keyId: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: UsagePlansSchema,
})

export const postUsageplansHandler = defineHandler({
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
    name: z.string().meta({ description: 'The name of the usage plan.' }),
    description: z
      .string()
      .meta({ description: 'The description of the usage plan.' })
      .exactOptional(),
    apiStages: z
      .array(ApiStageSchema)
      .meta({ description: 'The associated API stages of the usage plan.' })
      .exactOptional(),
    throttle: z
      .object({
        burstLimit: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
              }),
          )
          .exactOptional(),
        rateLimit: z
          .intersection(
            DoubleSchema,
            z.any().meta({ description: 'The API target request rate limit.' }),
          )
          .exactOptional(),
      })
      .meta({ description: ' The API request rate limits.' })
      .exactOptional(),
    quota: z
      .object({
        limit: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The target maximum number of requests that can be made in a given time period.',
              }),
          )
          .exactOptional(),
        offset: z
          .intersection(
            IntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The number of requests subtracted from the given limit in the initial time period.',
              }),
          )
          .exactOptional(),
        period: z
          .intersection(
            QuotaPeriodTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Quotas configured for a usage plan.' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      })
      .exactOptional(),
  }),
  response: UsagePlanSchema,
})

export const getUsageplansUsageplanIdKeysHandler = defineHandler({
  param: z.object({ usageplanId: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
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
  response: UsagePlanKeysSchema,
})

export const postUsageplansUsageplanIdKeysHandler = defineHandler({
  param: z.object({ usageplanId: z.string() }),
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
    keyId: z
      .string()
      .meta({ description: 'The identifier of a UsagePlanKey resource for a plan customer.' }),
    keyType: z
      .string()
      .meta({ description: 'The type of a UsagePlanKey resource for a plan customer.' }),
  }),
  response: UsagePlanKeySchema,
})

export const getUsageplansUsageplanIdHandler = defineHandler({
  param: z.object({ usageplanId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UsagePlanSchema,
})

export const deleteUsageplansUsageplanIdHandler = defineHandler({
  param: z.object({ usageplanId: z.string() }),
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

export const patchUsageplansUsageplanIdHandler = defineHandler({
  param: z.object({ usageplanId: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: UsagePlanSchema,
})

export const getUsageplansUsageplanIdKeysKeyIdHandler = defineHandler({
  param: z.object({ usageplanId: z.string(), keyId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UsagePlanKeySchema,
})

export const deleteUsageplansUsageplanIdKeysKeyIdHandler = defineHandler({
  param: z.object({ usageplanId: z.string(), keyId: z.string() }),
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

export const getUsageplansUsageplanIdUsageStartDateEndDateHandler = defineHandler({
  param: z.object({ usageplanId: z.string() }),
  query: z.object({
    keyId: z.string().exactOptional(),
    startDate: z.string(),
    endDate: z.string(),
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: UsageSchema,
})

export const patchUsageplansUsageplanIdKeysKeyIdUsageHandler = defineHandler({
  param: z.object({ usageplanId: z.string(), keyId: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: UsageSchema,
})

export const getVpclinksHandler = defineHandler({
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: VpcLinksSchema,
})

export const postVpclinksHandler = defineHandler({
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
    name: z.string().meta({ description: 'The name used to label and identify the VPC link.' }),
    description: z
      .string()
      .meta({ description: 'The description of the VPC link.' })
      .exactOptional(),
    targetArns: z
      .array(StringSchema)
      .meta({
        description:
          'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
      }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      })
      .exactOptional(),
  }),
  response: VpcLinkSchema,
})

export const getVpclinksVpclinkIdHandler = defineHandler({
  param: z.object({ vpclink_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: VpcLinkSchema,
})

export const deleteVpclinksVpclinkIdHandler = defineHandler({
  param: z.object({ vpclink_id: z.string() }),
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

export const patchVpclinksVpclinkIdHandler = defineHandler({
  param: z.object({ vpclink_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: VpcLinkSchema,
})

export const getClientcertificatesClientcertificateIdHandler = defineHandler({
  param: z.object({ clientcertificate_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ClientCertificateSchema,
})

export const deleteClientcertificatesClientcertificateIdHandler = defineHandler({
  param: z.object({ clientcertificate_id: z.string() }),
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

export const patchClientcertificatesClientcertificateIdHandler = defineHandler({
  param: z.object({ clientcertificate_id: z.string() }),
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: ClientCertificateSchema,
})

export const getClientcertificatesHandler = defineHandler({
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: ClientCertificatesSchema,
})

export const postClientcertificatesHandler = defineHandler({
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
      .meta({ description: 'The description of the ClientCertificate.' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      })
      .exactOptional(),
  }),
  response: ClientCertificateSchema,
})

export const getAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: AccountSchema,
})

export const patchAccountHandler = defineHandler({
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
    patchOperations: z
      .array(PatchOperationSchema)
      .meta({
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      })
      .exactOptional(),
  }),
  response: AccountSchema,
})

export const getSdktypesSdktypeIdHandler = defineHandler({
  param: z.object({ sdktype_id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: SdkTypeSchema,
})

export const getSdktypesHandler = defineHandler({
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: SdkTypesSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resource_arn: z.string() }),
  query: z.object({
    position: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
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
  response: TagsSchema,
})

export const putTagsResourceArnHandler = defineHandler({
  param: z.object({ resource_arn: z.string() }),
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
      .record(z.string(), StringSchema)
      .meta({
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resource_arn: z.string() }),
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

export const postApikeysModeImportFormatHandler = defineHandler({
  query: z.object({
    format: z.literal('csv'),
    failonwarnings: z.stringbool().exactOptional(),
    mode: z.literal('import'),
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
    body: z
      .string()
      .meta({
        description:
          'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
      }),
  }),
  response: ApiKeyIdsSchema,
})

export const postRestapisModeImportHandler = defineHandler({
  query: z.object({
    failonwarnings: z.stringbool().exactOptional(),
    parameters: z.record(z.string(), StringSchema).exactOptional(),
    mode: z.literal('import'),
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
    body: z
      .string()
      .meta({
        description:
          'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      }),
  }),
  response: RestApiSchema,
})
