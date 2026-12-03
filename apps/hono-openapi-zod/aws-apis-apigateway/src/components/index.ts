import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: 'ListOfString' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const MapOfStringToStringSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'MapOfStringToString' })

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
  .meta({ ref: 'ApiKey' })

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
  .meta({ ref: 'StageKey' })

export type StageKey = z.infer<typeof StageKeySchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const AuthorizerTypeSchema = z
  .enum(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS'])
  .meta({
    description:
      'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
  })
  .meta({ ref: 'AuthorizerType' })

export type AuthorizerType = z.infer<typeof AuthorizerTypeSchema>

export const ProviderARNSchema = z.string().meta({ ref: 'ProviderARN' })

export type ProviderARN = z.infer<typeof ProviderARNSchema>

export const ListOfARNsSchema = z.array(ProviderARNSchema).meta({ ref: 'ListOfARNs' })

export type ListOfARNs = z.infer<typeof ListOfARNsSchema>

export const NullableIntegerSchema = z.int().meta({ ref: 'NullableInteger' })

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
  .meta({ ref: 'Authorizer' })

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
  .meta({ ref: 'BasePathMapping' })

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
  .meta({ ref: 'MethodSnapshot' })

export type MethodSnapshot = z.infer<typeof MethodSnapshotSchema>

export const MapOfMethodSnapshotSchema = z
  .record(z.string(), MethodSnapshotSchema)
  .meta({ ref: 'MapOfMethodSnapshot' })

export type MapOfMethodSnapshot = z.infer<typeof MapOfMethodSnapshotSchema>

export const PathToMapOfMethodSnapshotSchema = z
  .record(z.string(), MapOfMethodSnapshotSchema)
  .meta({ ref: 'PathToMapOfMethodSnapshot' })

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
  .meta({ ref: 'Deployment' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DoubleSchema = z.number().meta({ ref: 'Double' })

export type Double = z.infer<typeof DoubleSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const DocumentationPartTypeSchema = z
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
  .meta({ ref: 'DocumentationPartType' })

export type DocumentationPartType = z.infer<typeof DocumentationPartTypeSchema>

export const DocumentationPartLocationStatusCodeSchema = z
  .string()
  .regex(/^([1-5]\d\d|\*|\s*)$/)
  .meta({ ref: 'DocumentationPartLocationStatusCode' })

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
  .meta({ ref: 'DocumentationPartLocation' })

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
  .meta({ ref: 'DocumentationPart' })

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
  .meta({ ref: 'DocumentationVersion' })

export type DocumentationVersion = z.infer<typeof DocumentationVersionSchema>

export const EndpointTypeSchema = z
  .enum(['REGIONAL', 'EDGE', 'PRIVATE'])
  .meta({
    description:
      'The endpoint type. The valid values are <code>EDGE</code> for edge-optimized API setup, most suitable for mobile applications; <code>REGIONAL</code> for regional API endpoint setup, most suitable for calling from AWS Region; and <code>PRIVATE</code> for private APIs.',
  })
  .meta({ ref: 'EndpointType' })

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const ListOfEndpointTypeSchema = z
  .array(EndpointTypeSchema)
  .meta({ ref: 'ListOfEndpointType' })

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
  .meta({ ref: 'EndpointConfiguration' })

export type EndpointConfiguration = z.infer<typeof EndpointConfigurationSchema>

export const DomainNameStatusSchema = z
  .enum([
    'AVAILABLE',
    'UPDATING',
    'PENDING',
    'PENDING_CERTIFICATE_REIMPORT',
    'PENDING_OWNERSHIP_VERIFICATION',
  ])
  .meta({ ref: 'DomainNameStatus' })

export type DomainNameStatus = z.infer<typeof DomainNameStatusSchema>

export const SecurityPolicySchema = z.enum(['TLS_1_0', 'TLS_1_2']).meta({ ref: 'SecurityPolicy' })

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
  .meta({ ref: 'MutualTlsAuthentication' })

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
  .meta({ ref: 'DomainName' })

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
  .meta({ ref: 'Model' })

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
  .meta({ ref: 'RequestValidator' })

export type RequestValidator = z.infer<typeof RequestValidatorSchema>

export const NullableBooleanSchema = z.boolean().meta({ ref: 'NullableBoolean' })

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const MapOfStringToBooleanSchema = z
  .record(z.string(), NullableBooleanSchema)
  .meta({ ref: 'MapOfStringToBoolean' })

export type MapOfStringToBoolean = z.infer<typeof MapOfStringToBooleanSchema>

export const StatusCodeSchema = z
  .string()
  .regex(/[1-5]\d\d/)
  .meta({ description: 'The status code.' })
  .meta({ ref: 'StatusCode' })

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
  .meta({ ref: 'MethodResponse' })

export type MethodResponse = z.infer<typeof MethodResponseSchema>

export const MapOfMethodResponseSchema = z
  .record(z.string(), MethodResponseSchema)
  .meta({ ref: 'MapOfMethodResponse' })

export type MapOfMethodResponse = z.infer<typeof MapOfMethodResponseSchema>

export const IntegrationTypeSchema = z
  .enum(['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
  .meta({
    description:
      'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
  })
  .meta({ ref: 'IntegrationType' })

export type IntegrationType = z.infer<typeof IntegrationTypeSchema>

export const ConnectionTypeSchema = z.enum(['INTERNET', 'VPC_LINK']).meta({ ref: 'ConnectionType' })

export type ConnectionType = z.infer<typeof ConnectionTypeSchema>

export const ContentHandlingStrategySchema = z
  .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
  .meta({ ref: 'ContentHandlingStrategy' })

export type ContentHandlingStrategy = z.infer<typeof ContentHandlingStrategySchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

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
  .meta({ ref: 'IntegrationResponse' })

export type IntegrationResponse = z.infer<typeof IntegrationResponseSchema>

export const MapOfIntegrationResponseSchema = z
  .record(z.string(), IntegrationResponseSchema)
  .meta({ ref: 'MapOfIntegrationResponse' })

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
  .meta({ ref: 'TlsConfig' })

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
  .meta({ ref: 'Integration' })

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
  .meta({ ref: 'Method' })

export type Method = z.infer<typeof MethodSchema>

export const MapOfMethodSchema = z.record(z.string(), MethodSchema).meta({ ref: 'MapOfMethod' })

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
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const ApiKeySourceTypeSchema = z
  .enum(['HEADER', 'AUTHORIZER'])
  .meta({ ref: 'ApiKeySourceType' })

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
  .meta({ ref: 'RestApi' })

export type RestApi = z.infer<typeof RestApiSchema>

export const CacheClusterSizeSchema = z
  .enum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'])
  .meta({ description: 'Returns the size of the CacheCluster.' })
  .meta({ ref: 'CacheClusterSize' })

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
  .meta({ ref: 'CacheClusterStatus' })

export type CacheClusterStatus = z.infer<typeof CacheClusterStatusSchema>

export const UnauthorizedCacheControlHeaderStrategySchema = z
  .enum(['FAIL_WITH_403', 'SUCCEED_WITH_RESPONSE_HEADER', 'SUCCEED_WITHOUT_RESPONSE_HEADER'])
  .meta({ ref: 'UnauthorizedCacheControlHeaderStrategy' })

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
  .meta({ ref: 'MethodSetting' })

export type MethodSetting = z.infer<typeof MethodSettingSchema>

export const MapOfMethodSettingsSchema = z
  .record(z.string(), MethodSettingSchema)
  .meta({ ref: 'MapOfMethodSettings' })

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
  .meta({ ref: 'AccessLogSettings' })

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
  .meta({ ref: 'CanarySettings' })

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
  .meta({ ref: 'Stage' })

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
  .meta({ ref: 'ThrottleSettings' })

export type ThrottleSettings = z.infer<typeof ThrottleSettingsSchema>

export const MapOfApiStageThrottleSettingsSchema = z
  .record(z.string(), ThrottleSettingsSchema)
  .meta({ ref: 'MapOfApiStageThrottleSettings' })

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
  .meta({ ref: 'ApiStage' })

export type ApiStage = z.infer<typeof ApiStageSchema>

export const ListOfApiStageSchema = z.array(ApiStageSchema).meta({ ref: 'ListOfApiStage' })

export type ListOfApiStage = z.infer<typeof ListOfApiStageSchema>

export const QuotaPeriodTypeSchema = z
  .enum(['DAY', 'WEEK', 'MONTH'])
  .meta({ ref: 'QuotaPeriodType' })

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
  .meta({ ref: 'QuotaSettings' })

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
  .meta({ ref: 'UsagePlan' })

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
  .meta({ ref: 'UsagePlanKey' })

export type UsagePlanKey = z.infer<typeof UsagePlanKeySchema>

export const VpcLinkStatusSchema = z
  .enum(['AVAILABLE', 'PENDING', 'DELETING', 'FAILED'])
  .meta({ ref: 'VpcLinkStatus' })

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
  .meta({ ref: 'VpcLink' })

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
  .meta({ ref: 'ClientCertificate' })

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
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const ListOfApiKeySchema = z.array(ApiKeySchema).meta({ ref: 'ListOfApiKey' })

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
  .meta({ ref: 'ApiKeys' })

export type ApiKeys = z.infer<typeof ApiKeysSchema>

export const ListOfAuthorizerSchema = z.array(AuthorizerSchema).meta({ ref: 'ListOfAuthorizer' })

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
  .meta({ ref: 'Authorizers' })

export type Authorizers = z.infer<typeof AuthorizersSchema>

export const ListOfBasePathMappingSchema = z
  .array(BasePathMappingSchema)
  .meta({ ref: 'ListOfBasePathMapping' })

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
  .meta({ ref: 'BasePathMappings' })

export type BasePathMappings = z.infer<typeof BasePathMappingsSchema>

export const ListOfClientCertificateSchema = z
  .array(ClientCertificateSchema)
  .meta({ ref: 'ListOfClientCertificate' })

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
  .meta({ ref: 'ClientCertificates' })

export type ClientCertificates = z.infer<typeof ClientCertificatesSchema>

export const ListOfDeploymentSchema = z.array(DeploymentSchema).meta({ ref: 'ListOfDeployment' })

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
  .meta({ ref: 'Deployments' })

export type Deployments = z.infer<typeof DeploymentsSchema>

export const ListOfDocumentationPartSchema = z
  .array(DocumentationPartSchema)
  .meta({ ref: 'ListOfDocumentationPart' })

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
  .meta({ ref: 'DocumentationParts' })

export type DocumentationParts = z.infer<typeof DocumentationPartsSchema>

export const ListOfDocumentationVersionSchema = z
  .array(DocumentationVersionSchema)
  .meta({ ref: 'ListOfDocumentationVersion' })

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
  .meta({ ref: 'DocumentationVersions' })

export type DocumentationVersions = z.infer<typeof DocumentationVersionsSchema>

export const ListOfDomainNameSchema = z.array(DomainNameSchema).meta({ ref: 'ListOfDomainName' })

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
  .meta({ ref: 'DomainNames' })

export type DomainNames = z.infer<typeof DomainNamesSchema>

export const BlobSchema = z.string().meta({ ref: 'Blob' })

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
  .meta({ ref: 'ExportResponse' })

export type ExportResponse = z.infer<typeof ExportResponseSchema>

export const GatewayResponseTypeSchema = z
  .enum([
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
  .meta({ ref: 'GatewayResponseType' })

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
  .meta({ ref: 'GatewayResponse' })

export type GatewayResponse = z.infer<typeof GatewayResponseSchema>

export const ListOfGatewayResponseSchema = z
  .array(GatewayResponseSchema)
  .meta({ ref: 'ListOfGatewayResponse' })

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
  .meta({ ref: 'GatewayResponses' })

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
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const ListOfModelSchema = z.array(ModelSchema).meta({ ref: 'ListOfModel' })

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
  .meta({ ref: 'Models' })

export type Models = z.infer<typeof ModelsSchema>

export const ListOfRequestValidatorSchema = z
  .array(RequestValidatorSchema)
  .meta({ ref: 'ListOfRequestValidator' })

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
  .meta({ ref: 'RequestValidators' })

export type RequestValidators = z.infer<typeof RequestValidatorsSchema>

export const ListOfResourceSchema = z.array(ResourceSchema).meta({ ref: 'ListOfResource' })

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
  .meta({ ref: 'Resources' })

export type Resources = z.infer<typeof ResourcesSchema>

export const ListOfRestApiSchema = z.array(RestApiSchema).meta({ ref: 'ListOfRestApi' })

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
  .meta({ ref: 'RestApis' })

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
  .meta({ ref: 'SdkResponse' })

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
  .meta({ ref: 'SdkConfigurationProperty' })

export type SdkConfigurationProperty = z.infer<typeof SdkConfigurationPropertySchema>

export const ListOfSdkConfigurationPropertySchema = z
  .array(SdkConfigurationPropertySchema)
  .meta({ ref: 'ListOfSdkConfigurationProperty' })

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
  .meta({ ref: 'SdkType' })

export type SdkType = z.infer<typeof SdkTypeSchema>

export const ListOfSdkTypeSchema = z.array(SdkTypeSchema).meta({ ref: 'ListOfSdkType' })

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
  .meta({ ref: 'SdkTypes' })

export type SdkTypes = z.infer<typeof SdkTypesSchema>

export const ListOfStageSchema = z.array(StageSchema).meta({ ref: 'ListOfStage' })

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
  .meta({ ref: 'Stages' })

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
  .meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const ListOfLongSchema = z.array(LongSchema).meta({ ref: 'ListOfLong' })

export type ListOfLong = z.infer<typeof ListOfLongSchema>

export const ListOfUsageSchema = z.array(ListOfLongSchema).meta({ ref: 'ListOfUsage' })

export type ListOfUsage = z.infer<typeof ListOfUsageSchema>

export const MapOfKeyUsagesSchema = z
  .record(z.string(), ListOfUsageSchema)
  .meta({ ref: 'MapOfKeyUsages' })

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
  .meta({ ref: 'Usage' })

export type Usage = z.infer<typeof UsageSchema>

export const ListOfUsagePlanKeySchema = z
  .array(UsagePlanKeySchema)
  .meta({ ref: 'ListOfUsagePlanKey' })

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
  .meta({ ref: 'UsagePlanKeys' })

export type UsagePlanKeys = z.infer<typeof UsagePlanKeysSchema>

export const ListOfUsagePlanSchema = z.array(UsagePlanSchema).meta({ ref: 'ListOfUsagePlan' })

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
  .meta({ ref: 'UsagePlans' })

export type UsagePlans = z.infer<typeof UsagePlansSchema>

export const ListOfVpcLinkSchema = z.array(VpcLinkSchema).meta({ ref: 'ListOfVpcLink' })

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
  .meta({ ref: 'VpcLinks' })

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
  .meta({ ref: 'ApiKeyIds' })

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
  .meta({ ref: 'DocumentationPartIds' })

export type DocumentationPartIds = z.infer<typeof DocumentationPartIdsSchema>

export const MapOfStringToListSchema = z
  .record(z.string(), ListOfStringSchema)
  .meta({ ref: 'MapOfStringToList' })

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
  .meta({ ref: 'TestInvokeAuthorizerResponse' })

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
  .meta({ ref: 'TestInvokeMethodResponse' })

export type TestInvokeMethodResponse = z.infer<typeof TestInvokeMethodResponseSchema>

export const OpSchema = z
  .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
  .meta({ ref: 'Op' })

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
  .meta({ ref: 'PatchOperation' })

export type PatchOperation = z.infer<typeof PatchOperationSchema>

export const ApiKeysFormatSchema = z.literal('csv').meta({ ref: 'ApiKeysFormat' })

export type ApiKeysFormat = z.infer<typeof ApiKeysFormatSchema>

export const ListOfStageKeysSchema = z.array(StageKeySchema).meta({ ref: 'ListOfStageKeys' })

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
  .meta({ ref: 'CreateApiKeyRequest' })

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
  .meta({ ref: 'CreateAuthorizerRequest' })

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
  .meta({ ref: 'CreateBasePathMappingRequest' })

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
  .meta({ ref: 'DeploymentCanarySettings' })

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
  .meta({ ref: 'CreateDeploymentRequest' })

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
  .meta({ ref: 'CreateDocumentationPartRequest' })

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
  .meta({ ref: 'CreateDocumentationVersionRequest' })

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
  .meta({ ref: 'MutualTlsAuthenticationInput' })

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
  .meta({ ref: 'CreateDomainNameRequest' })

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
  .meta({ ref: 'CreateModelRequest' })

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
  .meta({ ref: 'CreateRequestValidatorRequest' })

export type CreateRequestValidatorRequest = z.infer<typeof CreateRequestValidatorRequestSchema>

export const CreateResourceRequestSchema = z
  .object({
    pathPart: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The last path segment for this resource.' }),
    ),
  })
  .meta({ description: 'Requests API Gateway to create a Resource resource.' })
  .meta({ ref: 'CreateResourceRequest' })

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
  .meta({ ref: 'CreateRestApiRequest' })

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
  .meta({ ref: 'CreateStageRequest' })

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
  .meta({ ref: 'CreateUsagePlanKeyRequest' })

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
  .meta({ ref: 'CreateUsagePlanRequest' })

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
  .meta({ ref: 'CreateVpcLinkRequest' })

export type CreateVpcLinkRequest = z.infer<typeof CreateVpcLinkRequestSchema>

export const DeleteApiKeyRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the ApiKey resource.' })
  .meta({ ref: 'DeleteApiKeyRequest' })

export type DeleteApiKeyRequest = z.infer<typeof DeleteApiKeyRequestSchema>

export const DeleteAuthorizerRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete an existing Authorizer resource.' })
  .meta({ ref: 'DeleteAuthorizerRequest' })

export type DeleteAuthorizerRequest = z.infer<typeof DeleteAuthorizerRequestSchema>

export const DeleteBasePathMappingRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the BasePathMapping resource.' })
  .meta({ ref: 'DeleteBasePathMappingRequest' })

export type DeleteBasePathMappingRequest = z.infer<typeof DeleteBasePathMappingRequestSchema>

export const DeleteClientCertificateRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the ClientCertificate resource.' })
  .meta({ ref: 'DeleteClientCertificateRequest' })

export type DeleteClientCertificateRequest = z.infer<typeof DeleteClientCertificateRequestSchema>

export const DeleteDeploymentRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to delete a Deployment resource.' })
  .meta({ ref: 'DeleteDeploymentRequest' })

export type DeleteDeploymentRequest = z.infer<typeof DeleteDeploymentRequestSchema>

export const DeleteDocumentationPartRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an existing documentation part of an API.' })
  .meta({ ref: 'DeleteDocumentationPartRequest' })

export type DeleteDocumentationPartRequest = z.infer<typeof DeleteDocumentationPartRequestSchema>

export const DeleteDocumentationVersionRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an existing documentation version of an API.' })
  .meta({ ref: 'DeleteDocumentationVersionRequest' })

export type DeleteDocumentationVersionRequest = z.infer<
  typeof DeleteDocumentationVersionRequestSchema
>

export const DeleteDomainNameRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete the DomainName resource.' })
  .meta({ ref: 'DeleteDomainNameRequest' })

export type DeleteDomainNameRequest = z.infer<typeof DeleteDomainNameRequestSchema>

export const DeleteGatewayResponseRequestSchema = z
  .object({})
  .meta({
    description:
      'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
  })
  .meta({ ref: 'DeleteGatewayResponseRequest' })

export type DeleteGatewayResponseRequest = z.infer<typeof DeleteGatewayResponseRequestSchema>

export const DeleteIntegrationRequestSchema = z
  .object({})
  .meta({ description: 'Represents a delete integration request.' })
  .meta({ ref: 'DeleteIntegrationRequest' })

export type DeleteIntegrationRequest = z.infer<typeof DeleteIntegrationRequestSchema>

export const DeleteIntegrationResponseRequestSchema = z
  .object({})
  .meta({ description: 'Represents a delete integration response request.' })
  .meta({ ref: 'DeleteIntegrationResponseRequest' })

export type DeleteIntegrationResponseRequest = z.infer<
  typeof DeleteIntegrationResponseRequestSchema
>

export const DeleteMethodRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete an existing Method resource.' })
  .meta({ ref: 'DeleteMethodRequest' })

export type DeleteMethodRequest = z.infer<typeof DeleteMethodRequestSchema>

export const DeleteMethodResponseRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete an existing MethodResponse resource.' })
  .meta({ ref: 'DeleteMethodResponseRequest' })

export type DeleteMethodResponseRequest = z.infer<typeof DeleteMethodResponseRequestSchema>

export const DeleteModelRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete an existing model in an existing RestApi resource.' })
  .meta({ ref: 'DeleteModelRequest' })

export type DeleteModelRequest = z.infer<typeof DeleteModelRequestSchema>

export const DeleteRequestValidatorRequestSchema = z
  .object({})
  .meta({ description: 'Deletes a specified RequestValidator of a given RestApi.' })
  .meta({ ref: 'DeleteRequestValidatorRequest' })

export type DeleteRequestValidatorRequest = z.infer<typeof DeleteRequestValidatorRequestSchema>

export const DeleteResourceRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete a Resource.' })
  .meta({ ref: 'DeleteResourceRequest' })

export type DeleteResourceRequest = z.infer<typeof DeleteResourceRequestSchema>

export const DeleteRestApiRequestSchema = z
  .object({})
  .meta({ description: 'Request to delete the specified API from your collection.' })
  .meta({ ref: 'DeleteRestApiRequest' })

export type DeleteRestApiRequest = z.infer<typeof DeleteRestApiRequestSchema>

export const DeleteStageRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to delete a Stage resource.' })
  .meta({ ref: 'DeleteStageRequest' })

export type DeleteStageRequest = z.infer<typeof DeleteStageRequestSchema>

export const DeleteUsagePlanKeyRequestSchema = z
  .object({})
  .meta({
    description:
      'The DELETE request to delete a usage plan key and remove the underlying API key from the associated usage plan.',
  })
  .meta({ ref: 'DeleteUsagePlanKeyRequest' })

export type DeleteUsagePlanKeyRequest = z.infer<typeof DeleteUsagePlanKeyRequestSchema>

export const DeleteUsagePlanRequestSchema = z
  .object({})
  .meta({ description: 'The DELETE request to delete a usage plan of a given plan Id.' })
  .meta({ ref: 'DeleteUsagePlanRequest' })

export type DeleteUsagePlanRequest = z.infer<typeof DeleteUsagePlanRequestSchema>

export const DeleteVpcLinkRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an existing VpcLink of a specified identifier.' })
  .meta({ ref: 'DeleteVpcLinkRequest' })

export type DeleteVpcLinkRequest = z.infer<typeof DeleteVpcLinkRequestSchema>

export const FlushStageAuthorizersCacheRequestSchema = z
  .object({})
  .meta({ description: 'Request to flush authorizer cache entries on a specified stage.' })
  .meta({ ref: 'FlushStageAuthorizersCacheRequest' })

export type FlushStageAuthorizersCacheRequest = z.infer<
  typeof FlushStageAuthorizersCacheRequestSchema
>

export const FlushStageCacheRequestSchema = z
  .object({})
  .meta({ description: "Requests API Gateway to flush a stage's cache." })
  .meta({ ref: 'FlushStageCacheRequest' })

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
  .meta({ ref: 'GenerateClientCertificateRequest' })

export type GenerateClientCertificateRequest = z.infer<
  typeof GenerateClientCertificateRequestSchema
>

export const GetAccountRequestSchema = z
  .object({})
  .meta({
    description: 'Requests API Gateway to get information about the current Account resource.',
  })
  .meta({ ref: 'GetAccountRequest' })

export type GetAccountRequest = z.infer<typeof GetAccountRequestSchema>

export const GetApiKeyRequestSchema = z
  .object({})
  .meta({ description: 'A request to get information about the current ApiKey resource.' })
  .meta({ ref: 'GetApiKeyRequest' })

export type GetApiKeyRequest = z.infer<typeof GetApiKeyRequestSchema>

export const GetApiKeysRequestSchema = z
  .object({})
  .meta({ description: 'A request to get information about the current ApiKeys resource.' })
  .meta({ ref: 'GetApiKeysRequest' })

export type GetApiKeysRequest = z.infer<typeof GetApiKeysRequestSchema>

export const GetAuthorizerRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe an existing Authorizer resource.' })
  .meta({ ref: 'GetAuthorizerRequest' })

export type GetAuthorizerRequest = z.infer<typeof GetAuthorizerRequestSchema>

export const GetAuthorizersRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe an existing Authorizers resource.' })
  .meta({ ref: 'GetAuthorizersRequest' })

export type GetAuthorizersRequest = z.infer<typeof GetAuthorizersRequestSchema>

export const GetBasePathMappingRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe a BasePathMapping resource.' })
  .meta({ ref: 'GetBasePathMappingRequest' })

export type GetBasePathMappingRequest = z.infer<typeof GetBasePathMappingRequestSchema>

export const GetBasePathMappingsRequestSchema = z
  .object({})
  .meta({
    description: 'A request to get information about a collection of BasePathMapping resources.',
  })
  .meta({ ref: 'GetBasePathMappingsRequest' })

export type GetBasePathMappingsRequest = z.infer<typeof GetBasePathMappingsRequestSchema>

export const GetClientCertificateRequestSchema = z
  .object({})
  .meta({
    description: 'A request to get information about the current ClientCertificate resource.',
  })
  .meta({ ref: 'GetClientCertificateRequest' })

export type GetClientCertificateRequest = z.infer<typeof GetClientCertificateRequestSchema>

export const GetClientCertificatesRequestSchema = z
  .object({})
  .meta({
    description: 'A request to get information about a collection of ClientCertificate resources.',
  })
  .meta({ ref: 'GetClientCertificatesRequest' })

export type GetClientCertificatesRequest = z.infer<typeof GetClientCertificatesRequestSchema>

export const GetDeploymentRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to get information about a Deployment resource.' })
  .meta({ ref: 'GetDeploymentRequest' })

export type GetDeploymentRequest = z.infer<typeof GetDeploymentRequestSchema>

export const GetDeploymentsRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to get information about a Deployments collection.' })
  .meta({ ref: 'GetDeploymentsRequest' })

export type GetDeploymentsRequest = z.infer<typeof GetDeploymentsRequestSchema>

export const GetDocumentationPartRequestSchema = z
  .object({})
  .meta({ description: 'Gets a specified documentation part of a given API.' })
  .meta({ ref: 'GetDocumentationPartRequest' })

export type GetDocumentationPartRequest = z.infer<typeof GetDocumentationPartRequestSchema>

export const LocationStatusTypeSchema = z
  .enum(['DOCUMENTED', 'UNDOCUMENTED'])
  .meta({ ref: 'LocationStatusType' })

export type LocationStatusType = z.infer<typeof LocationStatusTypeSchema>

export const GetDocumentationPartsRequestSchema = z
  .object({})
  .meta({
    description:
      'Gets the documentation parts of an API. The result may be filtered by the type, name, or path of API entities (targets).',
  })
  .meta({ ref: 'GetDocumentationPartsRequest' })

export type GetDocumentationPartsRequest = z.infer<typeof GetDocumentationPartsRequestSchema>

export const GetDocumentationVersionRequestSchema = z
  .object({})
  .meta({ description: 'Gets a documentation snapshot of an API.' })
  .meta({ ref: 'GetDocumentationVersionRequest' })

export type GetDocumentationVersionRequest = z.infer<typeof GetDocumentationVersionRequestSchema>

export const GetDocumentationVersionsRequestSchema = z
  .object({})
  .meta({ description: 'Gets the documentation versions of an API.' })
  .meta({ ref: 'GetDocumentationVersionsRequest' })

export type GetDocumentationVersionsRequest = z.infer<typeof GetDocumentationVersionsRequestSchema>

export const GetDomainNameRequestSchema = z
  .object({})
  .meta({ description: 'Request to get the name of a DomainName resource.' })
  .meta({ ref: 'GetDomainNameRequest' })

export type GetDomainNameRequest = z.infer<typeof GetDomainNameRequestSchema>

export const GetDomainNamesRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe a collection of DomainName resources.' })
  .meta({ ref: 'GetDomainNamesRequest' })

export type GetDomainNamesRequest = z.infer<typeof GetDomainNamesRequestSchema>

export const GetExportRequestSchema = z
  .object({})
  .meta({ description: 'Request a new export of a RestApi for a particular Stage.' })
  .meta({ ref: 'GetExportRequest' })

export type GetExportRequest = z.infer<typeof GetExportRequestSchema>

export const GetGatewayResponseRequestSchema = z
  .object({})
  .meta({
    description: 'Gets a GatewayResponse of a specified response type on the given RestApi.',
  })
  .meta({ ref: 'GetGatewayResponseRequest' })

export type GetGatewayResponseRequest = z.infer<typeof GetGatewayResponseRequestSchema>

export const GetGatewayResponsesRequestSchema = z
  .object({})
  .meta({
    description:
      'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
  })
  .meta({ ref: 'GetGatewayResponsesRequest' })

export type GetGatewayResponsesRequest = z.infer<typeof GetGatewayResponsesRequestSchema>

export const GetIntegrationRequestSchema = z
  .object({})
  .meta({ description: 'Represents a request to get the integration configuration.' })
  .meta({ ref: 'GetIntegrationRequest' })

export type GetIntegrationRequest = z.infer<typeof GetIntegrationRequestSchema>

export const GetIntegrationResponseRequestSchema = z
  .object({})
  .meta({ description: 'Represents a get integration response request.' })
  .meta({ ref: 'GetIntegrationResponseRequest' })

export type GetIntegrationResponseRequest = z.infer<typeof GetIntegrationResponseRequestSchema>

export const GetMethodRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe an existing Method resource.' })
  .meta({ ref: 'GetMethodRequest' })

export type GetMethodRequest = z.infer<typeof GetMethodRequestSchema>

export const GetMethodResponseRequestSchema = z
  .object({})
  .meta({ description: 'Request to describe a MethodResponse resource.' })
  .meta({ ref: 'GetMethodResponseRequest' })

export type GetMethodResponseRequest = z.infer<typeof GetMethodResponseRequestSchema>

export const GetModelRequestSchema = z
  .object({})
  .meta({
    description: 'Request to list information about a model in an existing RestApi resource.',
  })
  .meta({ ref: 'GetModelRequest' })

export type GetModelRequest = z.infer<typeof GetModelRequestSchema>

export const GetModelTemplateRequestSchema = z
  .object({})
  .meta({
    description: 'Request to generate a sample mapping template used to transform the payload.',
  })
  .meta({ ref: 'GetModelTemplateRequest' })

export type GetModelTemplateRequest = z.infer<typeof GetModelTemplateRequestSchema>

export const GetModelsRequestSchema = z
  .object({})
  .meta({ description: 'Request to list existing Models defined for a RestApi resource.' })
  .meta({ ref: 'GetModelsRequest' })

export type GetModelsRequest = z.infer<typeof GetModelsRequestSchema>

export const GetRequestValidatorRequestSchema = z
  .object({})
  .meta({ description: 'Gets a RequestValidator of a given RestApi.' })
  .meta({ ref: 'GetRequestValidatorRequest' })

export type GetRequestValidatorRequest = z.infer<typeof GetRequestValidatorRequestSchema>

export const GetRequestValidatorsRequestSchema = z
  .object({})
  .meta({ description: 'Gets the RequestValidators collection of a given RestApi.' })
  .meta({ ref: 'GetRequestValidatorsRequest' })

export type GetRequestValidatorsRequest = z.infer<typeof GetRequestValidatorsRequestSchema>

export const GetResourceRequestSchema = z
  .object({})
  .meta({ description: 'Request to list information about a resource.' })
  .meta({ ref: 'GetResourceRequest' })

export type GetResourceRequest = z.infer<typeof GetResourceRequestSchema>

export const GetResourcesRequestSchema = z
  .object({})
  .meta({ description: 'Request to list information about a collection of resources.' })
  .meta({ ref: 'GetResourcesRequest' })

export type GetResourcesRequest = z.infer<typeof GetResourcesRequestSchema>

export const GetRestApiRequestSchema = z
  .object({})
  .meta({
    description: 'The GET request to list an existing RestApi defined for your collection. ',
  })
  .meta({ ref: 'GetRestApiRequest' })

export type GetRestApiRequest = z.infer<typeof GetRestApiRequestSchema>

export const GetRestApisRequestSchema = z
  .object({})
  .meta({ description: 'The GET request to list existing RestApis defined for your collection.' })
  .meta({ ref: 'GetRestApisRequest' })

export type GetRestApisRequest = z.infer<typeof GetRestApisRequestSchema>

export const GetSdkRequestSchema = z
  .object({})
  .meta({ description: 'Request a new generated client SDK for a RestApi and Stage.' })
  .meta({ ref: 'GetSdkRequest' })

export type GetSdkRequest = z.infer<typeof GetSdkRequestSchema>

export const GetSdkTypeRequestSchema = z
  .object({})
  .meta({ description: 'Get an SdkType instance.' })
  .meta({ ref: 'GetSdkTypeRequest' })

export type GetSdkTypeRequest = z.infer<typeof GetSdkTypeRequestSchema>

export const GetSdkTypesRequestSchema = z
  .object({})
  .meta({ description: 'Get the SdkTypes collection.' })
  .meta({ ref: 'GetSdkTypesRequest' })

export type GetSdkTypesRequest = z.infer<typeof GetSdkTypesRequestSchema>

export const GetStageRequestSchema = z
  .object({})
  .meta({ description: 'Requests API Gateway to get information about a Stage resource.' })
  .meta({ ref: 'GetStageRequest' })

export type GetStageRequest = z.infer<typeof GetStageRequestSchema>

export const GetStagesRequestSchema = z
  .object({})
  .meta({
    description: 'Requests API Gateway to get information about one or more Stage resources.',
  })
  .meta({ ref: 'GetStagesRequest' })

export type GetStagesRequest = z.infer<typeof GetStagesRequestSchema>

export const GetTagsRequestSchema = z
  .object({})
  .meta({ description: 'Gets the Tags collection for a given resource.' })
  .meta({ ref: 'GetTagsRequest' })

export type GetTagsRequest = z.infer<typeof GetTagsRequestSchema>

export const GetUsagePlanKeyRequestSchema = z
  .object({})
  .meta({ description: 'The GET request to get a usage plan key of a given key identifier.' })
  .meta({ ref: 'GetUsagePlanKeyRequest' })

export type GetUsagePlanKeyRequest = z.infer<typeof GetUsagePlanKeyRequestSchema>

export const GetUsagePlanKeysRequestSchema = z
  .object({})
  .meta({
    description:
      'The GET request to get all the usage plan keys representing the API keys added to a specified usage plan.',
  })
  .meta({ ref: 'GetUsagePlanKeysRequest' })

export type GetUsagePlanKeysRequest = z.infer<typeof GetUsagePlanKeysRequestSchema>

export const GetUsagePlanRequestSchema = z
  .object({})
  .meta({ description: 'The GET request to get a usage plan of a given plan identifier.' })
  .meta({ ref: 'GetUsagePlanRequest' })

export type GetUsagePlanRequest = z.infer<typeof GetUsagePlanRequestSchema>

export const GetUsagePlansRequestSchema = z
  .object({})
  .meta({ description: "The GET request to get all the usage plans of the caller's account." })
  .meta({ ref: 'GetUsagePlansRequest' })

export type GetUsagePlansRequest = z.infer<typeof GetUsagePlansRequestSchema>

export const GetUsageRequestSchema = z
  .object({})
  .meta({
    description:
      'The GET request to get the usage data of a usage plan in a specified time interval.',
  })
  .meta({ ref: 'GetUsageRequest' })

export type GetUsageRequest = z.infer<typeof GetUsageRequestSchema>

export const GetVpcLinkRequestSchema = z
  .object({})
  .meta({ description: "Gets a specified VPC link under the caller's account in a region." })
  .meta({ ref: 'GetVpcLinkRequest' })

export type GetVpcLinkRequest = z.infer<typeof GetVpcLinkRequestSchema>

export const GetVpcLinksRequestSchema = z
  .object({})
  .meta({
    description: "Gets the VpcLinks collection under the caller's account in a selected region.",
  })
  .meta({ ref: 'GetVpcLinksRequest' })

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
  .meta({ ref: 'ImportApiKeysRequest' })

export type ImportApiKeysRequest = z.infer<typeof ImportApiKeysRequestSchema>

export const PutModeSchema = z.enum(['merge', 'overwrite']).meta({ ref: 'PutMode' })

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
  .meta({ ref: 'ImportDocumentationPartsRequest' })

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
  .meta({ ref: 'ImportRestApiRequest' })

export type ImportRestApiRequest = z.infer<typeof ImportRestApiRequestSchema>

export const ListOfPatchOperationSchema = z
  .array(PatchOperationSchema)
  .meta({
    description:
      'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
  })
  .meta({ ref: 'ListOfPatchOperation' })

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
  .meta({ ref: 'PutGatewayResponseRequest' })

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
  .meta({ ref: 'PutIntegrationRequest' })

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
  .meta({ ref: 'PutIntegrationResponseRequest' })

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
  .meta({ ref: 'PutMethodRequest' })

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
  .meta({ ref: 'PutMethodResponseRequest' })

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
  .meta({ ref: 'PutRestApiRequest' })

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
  .meta({ ref: 'TagResourceRequest' })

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
  .meta({ ref: 'TestInvokeAuthorizerRequest' })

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
  .meta({ ref: 'TestInvokeMethodRequest' })

export type TestInvokeMethodRequest = z.infer<typeof TestInvokeMethodRequestSchema>

export const UntagResourceRequestSchema = z
  .object({})
  .meta({ description: 'Removes a tag from a given resource.' })
  .meta({ ref: 'UntagResourceRequest' })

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
  .meta({ ref: 'UpdateAccountRequest' })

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
  .meta({ ref: 'UpdateApiKeyRequest' })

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
  .meta({ ref: 'UpdateAuthorizerRequest' })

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
  .meta({ ref: 'UpdateBasePathMappingRequest' })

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
  .meta({ ref: 'UpdateClientCertificateRequest' })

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
  .meta({ ref: 'UpdateDeploymentRequest' })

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
  .meta({ ref: 'UpdateDocumentationPartRequest' })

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
  .meta({ ref: 'UpdateDocumentationVersionRequest' })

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
  .meta({ ref: 'UpdateDomainNameRequest' })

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
  .meta({ ref: 'UpdateGatewayResponseRequest' })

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
  .meta({ ref: 'UpdateIntegrationRequest' })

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
  .meta({ ref: 'UpdateIntegrationResponseRequest' })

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
  .meta({ ref: 'UpdateMethodRequest' })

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
  .meta({ ref: 'UpdateMethodResponseRequest' })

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
  .meta({ ref: 'UpdateModelRequest' })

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
  .meta({ ref: 'UpdateRequestValidatorRequest' })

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
  .meta({ ref: 'UpdateResourceRequest' })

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
  .meta({ ref: 'UpdateRestApiRequest' })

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
  .meta({ ref: 'UpdateStageRequest' })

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
  .meta({ ref: 'UpdateUsagePlanRequest' })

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
  .meta({ ref: 'UpdateUsageRequest' })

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
  .meta({ ref: 'UpdateVpcLinkRequest' })

export type UpdateVpcLinkRequest = z.infer<typeof UpdateVpcLinkRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
