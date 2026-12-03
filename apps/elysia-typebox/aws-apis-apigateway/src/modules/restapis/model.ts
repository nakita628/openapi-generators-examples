import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  DocumentationPartLocationStatusCodeSchema,
  DocumentationPartTypeSchema,
  DoubleSchema,
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  MapOfStringToStringSchema,
  NullableBooleanSchema,
  PatchOperationSchema,
  ProviderARNSchema,
  StringSchema,
} from '../../components/schemas'

export const RestapisModel = {
  GetAuthorizersParams: t.Object({ restapi_id: t.String() }),
  GetAuthorizersQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetAuthorizersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAuthorizerParams: t.Object({ restapi_id: t.String() }),
  CreateAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAuthorizerBody: t.Object({
    name: t.String({ description: 'The name of the authorizer.' }),
    type: t.UnionEnum(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS'], {
      description:
        'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
      default: undefined,
    }),
    providerARNs: t.Optional(
      t.Array(ProviderARNSchema, {
        description:
          'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
      }),
    ),
    authType: t.Optional(
      t.String({
        description:
          'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
      }),
    ),
    authorizerUri: t.Optional(
      t.String({
        description:
          "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
      }),
    ),
    authorizerCredentials: t.Optional(
      t.String({
        description:
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
      }),
    ),
    identitySource: t.Optional(
      t.String({
        description:
          'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
      }),
    ),
    identityValidationExpression: t.Optional(
      t.String({
        description:
          "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
      }),
    ),
    authorizerResultTtlInSeconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
      }),
    ),
  }),
  GetDeploymentsParams: t.Object({ restapi_id: t.String() }),
  GetDeploymentsQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetDeploymentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentParams: t.Object({ restapi_id: t.String() }),
  CreateDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentBody: t.Object({
    stageName: t.Optional(
      t.String({
        description: 'The name of the Stage resource for the Deployment resource to create.',
      }),
    ),
    stageDescription: t.Optional(
      t.String({
        description: 'The description of the Stage resource for the Deployment resource to create.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'The description for the Deployment resource to create.' }),
    ),
    cacheClusterEnabled: t.Optional(
      t.Boolean({
        description: 'Enables a cache cluster for the Stage resource specified in the input.',
      }),
    ),
    cacheClusterSize: t.Optional(
      t.UnionEnum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'], {
        description: 'Returns the size of the CacheCluster.',
        default: undefined,
      }),
    ),
    variables: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
      }),
    ),
    canarySettings: t.Optional(
      t.Object(
        {
          percentTraffic: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
          stageVariableOverrides: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
          useStageCache: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'The input configuration for a canary deployment.' },
      ),
    ),
    tracingEnabled: t.Optional(
      t.Boolean({
        description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
      }),
    ),
  }),
  GetDocumentationPartsParams: t.Object({ restapi_id: t.String() }),
  GetDocumentationPartsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    name: t.Optional(t.String()),
    path: t.Optional(t.String()),
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    locationStatus: t.Optional(t.UnionEnum(['DOCUMENTED', 'UNDOCUMENTED'], { default: undefined })),
  }),
  GetDocumentationPartsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportDocumentationPartsParams: t.Object({ restapi_id: t.String() }),
  ImportDocumentationPartsQuery: t.Object({
    mode: t.Optional(t.UnionEnum(['merge', 'overwrite'], { default: undefined })),
    failonwarnings: t.Optional(t.Boolean()),
  }),
  ImportDocumentationPartsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportDocumentationPartsBody: t.Object({
    body: t.String({
      description:
        'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
    }),
  }),
  CreateDocumentationPartParams: t.Object({ restapi_id: t.String() }),
  CreateDocumentationPartHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDocumentationPartBody: t.Object({
    location: t.Object(
      {
        type: t.Optional(t.Intersect([DocumentationPartTypeSchema, t.Unknown()])),
        path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        method: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        statusCode: t.Optional(
          t.Intersect([DocumentationPartLocationStatusCodeSchema, t.Unknown()]),
        ),
        name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      { description: 'Specifies the target API entity to which the documentation applies.' },
    ),
    properties: t.String({
      description:
        'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
    }),
  }),
  GetDocumentationVersionsParams: t.Object({ restapi_id: t.String() }),
  GetDocumentationVersionsQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetDocumentationVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDocumentationVersionParams: t.Object({ restapi_id: t.String() }),
  CreateDocumentationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDocumentationVersionBody: t.Object({
    documentationVersion: t.String({ description: 'The version identifier of the new snapshot.' }),
    stageName: t.Optional(
      t.String({
        description: 'The stage name to be associated with the new documentation snapshot.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'A description about the new documentation snapshot.' }),
    ),
  }),
  GetModelsParams: t.Object({ restapi_id: t.String() }),
  GetModelsQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateModelParams: t.Object({ restapi_id: t.String() }),
  CreateModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateModelBody: t.Object({
    name: t.String({ description: 'The name of the model. Must be alphanumeric.' }),
    description: t.Optional(t.String({ description: 'The description of the model.' })),
    schema: t.Optional(
      t.String({
        description:
          'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
      }),
    ),
    contentType: t.String({ description: 'The content-type for the model.' }),
  }),
  GetRequestValidatorsParams: t.Object({ restapi_id: t.String() }),
  GetRequestValidatorsQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetRequestValidatorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRequestValidatorParams: t.Object({ restapi_id: t.String() }),
  CreateRequestValidatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRequestValidatorBody: t.Object({
    name: t.Optional(t.String({ description: 'The name of the to-be-created RequestValidator.' })),
    validateRequestBody: t.Optional(
      t.Boolean({
        description:
          'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
      }),
    ),
    validateRequestParameters: t.Optional(
      t.Boolean({
        description:
          'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
      }),
    ),
  }),
  CreateResourceParams: t.Object({ restapi_id: t.String(), resource_id: t.String() }),
  CreateResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateResourceBody: t.Object({
    pathPart: t.String({ description: 'The last path segment for this resource.' }),
  }),
  GetRestApisQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetRestApisHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRestApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRestApiBody: t.Object({
    name: t.String({ description: 'The name of the RestApi.' }),
    description: t.Optional(t.String({ description: 'The description of the RestApi.' })),
    version: t.Optional(t.String({ description: 'A version identifier for the API.' })),
    cloneFrom: t.Optional(
      t.String({ description: 'The ID of the RestApi that you want to clone from.' }),
    ),
    binaryMediaTypes: t.Optional(
      t.Array(StringSchema, {
        description:
          'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
      }),
    ),
    minimumCompressionSize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
      }),
    ),
    apiKeySource: t.Optional(
      t.UnionEnum(['HEADER', 'AUTHORIZER'], {
        description:
          'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
        default: undefined,
      }),
    ),
    endpointConfiguration: t.Optional(
      t.Object(
        {
          types: t.Optional(t.Intersect([ListOfEndpointTypeSchema, t.Unknown()])),
          vpcEndpointIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
        },
        {
          description:
            'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
        },
      ),
    ),
    policy: t.Optional(
      t.String({
        description:
          'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ),
    disableExecuteApiEndpoint: t.Optional(
      t.Boolean({
        description:
          'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
      }),
    ),
  }),
  GetStagesParams: t.Object({ restapi_id: t.String() }),
  GetStagesQuery: t.Object({ deploymentId: t.Optional(t.String()) }),
  GetStagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStageParams: t.Object({ restapi_id: t.String() }),
  CreateStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStageBody: t.Object({
    stageName: t.String({
      description:
        'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
    }),
    deploymentId: t.String({
      description: 'The identifier of the Deployment resource for the Stage resource.',
    }),
    description: t.Optional(t.String({ description: 'The description of the Stage resource.' })),
    cacheClusterEnabled: t.Optional(
      t.Boolean({ description: 'Whether cache clustering is enabled for the stage.' }),
    ),
    cacheClusterSize: t.Optional(
      t.UnionEnum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'], {
        description: 'Returns the size of the CacheCluster.',
        default: undefined,
      }),
    ),
    variables: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
      }),
    ),
    documentationVersion: t.Optional(
      t.String({ description: 'The version of the associated API documentation.' }),
    ),
    canarySettings: t.Optional(
      t.Object(
        {
          percentTraffic: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
          deploymentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          stageVariableOverrides: t.Optional(t.Intersect([MapOfStringToStringSchema, t.Unknown()])),
          useStageCache: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Configuration settings of a canary deployment.' },
      ),
    ),
    tracingEnabled: t.Optional(
      t.Boolean({
        description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
    ),
  }),
  GetAuthorizerParams: t.Object({ restapi_id: t.String(), authorizer_id: t.String() }),
  GetAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestInvokeAuthorizerParams: t.Object({ restapi_id: t.String(), authorizer_id: t.String() }),
  TestInvokeAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestInvokeAuthorizerBody: t.Object({
    headers: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
      }),
    ),
    multiValueHeaders: t.Optional(
      t.Record(t.String(), ListOfStringSchema, {
        description:
          'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
      }),
    ),
    pathWithQueryString: t.Optional(
      t.String({
        description:
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
      }),
    ),
    body: t.Optional(
      t.String({ description: 'The simulated request body of an incoming invocation request.' }),
    ),
    stageVariables: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
      }),
    ),
    additionalContext: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'A key-value map of additional context variables.',
      }),
    ),
  }),
  DeleteAuthorizerParams: t.Object({ restapi_id: t.String(), authorizer_id: t.String() }),
  DeleteAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuthorizerParams: t.Object({ restapi_id: t.String(), authorizer_id: t.String() }),
  UpdateAuthorizerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAuthorizerBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetDeploymentParams: t.Object({ restapi_id: t.String(), deployment_id: t.String() }),
  GetDeploymentQuery: t.Object({ embed: t.Optional(t.Array(t.String())) }),
  GetDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDeploymentParams: t.Object({ restapi_id: t.String(), deployment_id: t.String() }),
  DeleteDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeploymentParams: t.Object({ restapi_id: t.String(), deployment_id: t.String() }),
  UpdateDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDeploymentBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetDocumentationPartParams: t.Object({ restapi_id: t.String(), part_id: t.String() }),
  GetDocumentationPartHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDocumentationPartParams: t.Object({ restapi_id: t.String(), part_id: t.String() }),
  DeleteDocumentationPartHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDocumentationPartParams: t.Object({ restapi_id: t.String(), part_id: t.String() }),
  UpdateDocumentationPartHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDocumentationPartBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetDocumentationVersionParams: t.Object({ restapi_id: t.String(), doc_version: t.String() }),
  GetDocumentationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDocumentationVersionParams: t.Object({ restapi_id: t.String(), doc_version: t.String() }),
  DeleteDocumentationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDocumentationVersionParams: t.Object({ restapi_id: t.String(), doc_version: t.String() }),
  UpdateDocumentationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDocumentationVersionBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetGatewayResponseParams: t.Object({
    restapi_id: t.String(),
    response_type: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  GetGatewayResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutGatewayResponseParams: t.Object({
    restapi_id: t.String(),
    response_type: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  PutGatewayResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutGatewayResponseBody: t.Object({
    statusCode: t.Optional(t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' })),
    responseParameters: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
      }),
    ),
    responseTemplates: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
      }),
    ),
  }),
  DeleteGatewayResponseParams: t.Object({
    restapi_id: t.String(),
    response_type: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  DeleteGatewayResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGatewayResponseParams: t.Object({
    restapi_id: t.String(),
    response_type: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  UpdateGatewayResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateGatewayResponseBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetIntegrationParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  GetIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntegrationParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  PutIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntegrationBody: t.Object({
    type: t.UnionEnum(['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'], {
      description:
        'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
      default: undefined,
    }),
    httpMethod: t.Optional(t.String({ description: 'The HTTP method for the integration.' })),
    uri: t.Optional(
      t.String({
        description:
          'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
      }),
    ),
    connectionType: t.Optional(
      t.UnionEnum(['INTERNET', 'VPC_LINK'], {
        description:
          'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
        default: undefined,
      }),
    ),
    connectionId: t.Optional(
      t.String({
        description:
          'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
      }),
    ),
    credentials: t.Optional(
      t.String({
        description: 'Specifies whether credentials are required for a put integration.',
      }),
    ),
    requestParameters: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
      }),
    ),
    requestTemplates: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
      }),
    ),
    passthroughBehavior: t.Optional(
      t.String({
        description:
          'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
      }),
    ),
    cacheNamespace: t.Optional(
      t.String({
        description:
          'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
      }),
    ),
    cacheKeyParameters: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
      }),
    ),
    contentHandling: t.Optional(
      t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
        description:
          '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
        default: undefined,
      }),
    ),
    timeoutInMillis: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
      }),
    ),
    tlsConfig: t.Optional(
      t.Object(
        { insecureSkipVerification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Specifies the TLS configuration for an integration.' },
      ),
    ),
  }),
  DeleteIntegrationParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  DeleteIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  UpdateIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetIntegrationResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  GetIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntegrationResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  PutIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntegrationResponseBody: t.Object({
    selectionPattern: t.Optional(
      t.String({ description: 'Specifies the selection pattern of a put integration response.' }),
    ),
    responseParameters: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
      }),
    ),
    responseTemplates: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: "Specifies a put integration response's templates.",
      }),
    ),
    contentHandling: t.Optional(
      t.UnionEnum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'], {
        description:
          '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
        default: undefined,
      }),
    ),
  }),
  DeleteIntegrationResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  DeleteIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  UpdateIntegrationResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateIntegrationResponseBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetMethodParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  GetMethodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutMethodParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  PutMethodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutMethodBody: t.Object({
    authorizationType: t.String({
      description:
        "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
    }),
    authorizerId: t.Optional(
      t.String({
        description:
          'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
      }),
    ),
    apiKeyRequired: t.Optional(
      t.Boolean({ description: 'Specifies whether the method required a valid ApiKey.' }),
    ),
    operationName: t.Optional(
      t.String({
        description:
          'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
      }),
    ),
    requestParameters: t.Optional(
      t.Record(t.String(), NullableBooleanSchema, {
        description:
          'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
      }),
    ),
    requestModels: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
      }),
    ),
    requestValidatorId: t.Optional(
      t.String({
        description: 'The identifier of a RequestValidator for validating the method request.',
      }),
    ),
    authorizationScopes: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
      }),
    ),
  }),
  TestInvokeMethodParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  TestInvokeMethodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestInvokeMethodBody: t.Object({
    pathWithQueryString: t.Optional(
      t.String({
        description:
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
      }),
    ),
    body: t.Optional(
      t.String({ description: 'The simulated request body of an incoming invocation request.' }),
    ),
    headers: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'A key-value map of headers to simulate an incoming invocation request.',
      }),
    ),
    multiValueHeaders: t.Optional(
      t.Record(t.String(), ListOfStringSchema, {
        description:
          'The headers as a map from string to list of values to simulate an incoming invocation request.',
      }),
    ),
    clientCertificateId: t.Optional(
      t.String({
        description:
          'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
      }),
    ),
    stageVariables: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
      }),
    ),
  }),
  DeleteMethodParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  DeleteMethodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMethodParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
  }),
  UpdateMethodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMethodBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetMethodResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  GetMethodResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutMethodResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  PutMethodResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutMethodResponseBody: t.Object({
    responseParameters: t.Optional(
      t.Record(t.String(), NullableBooleanSchema, {
        description:
          "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
      }),
    ),
    responseModels: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
      }),
    ),
  }),
  DeleteMethodResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  DeleteMethodResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMethodResponseParams: t.Object({
    restapi_id: t.String(),
    resource_id: t.String(),
    http_method: t.String(),
    status_code: t.String({ pattern: '[1-5]\\d\\d', description: 'The status code.' }),
  }),
  UpdateMethodResponseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateMethodResponseBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetModelParams: t.Object({ restapi_id: t.String(), model_name: t.String() }),
  GetModelQuery: t.Object({ flatten: t.Optional(t.Boolean()) }),
  GetModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteModelParams: t.Object({ restapi_id: t.String(), model_name: t.String() }),
  DeleteModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateModelParams: t.Object({ restapi_id: t.String(), model_name: t.String() }),
  UpdateModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateModelBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetRequestValidatorParams: t.Object({ restapi_id: t.String(), requestvalidator_id: t.String() }),
  GetRequestValidatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteRequestValidatorParams: t.Object({
    restapi_id: t.String(),
    requestvalidator_id: t.String(),
  }),
  DeleteRequestValidatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRequestValidatorParams: t.Object({
    restapi_id: t.String(),
    requestvalidator_id: t.String(),
  }),
  UpdateRequestValidatorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRequestValidatorBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetResourceParams: t.Object({ restapi_id: t.String(), resource_id: t.String() }),
  GetResourceQuery: t.Object({ embed: t.Optional(t.Array(t.String())) }),
  GetResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteResourceParams: t.Object({ restapi_id: t.String(), resource_id: t.String() }),
  DeleteResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceParams: t.Object({ restapi_id: t.String(), resource_id: t.String() }),
  UpdateResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourceBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetRestApiParams: t.Object({ restapi_id: t.String() }),
  GetRestApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRestApiParams: t.Object({ restapi_id: t.String() }),
  PutRestApiQuery: t.Object({
    mode: t.Optional(t.UnionEnum(['merge', 'overwrite'], { default: undefined })),
    failonwarnings: t.Optional(t.Boolean()),
    parameters: t.Optional(t.Record(t.String(), StringSchema)),
  }),
  PutRestApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRestApiBody: t.Object({
    body: t.String({
      description:
        'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
    }),
  }),
  DeleteRestApiParams: t.Object({ restapi_id: t.String() }),
  DeleteRestApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRestApiParams: t.Object({ restapi_id: t.String() }),
  UpdateRestApiHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRestApiBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  GetStageParams: t.Object({ restapi_id: t.String(), stage_name: t.String() }),
  GetStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStageParams: t.Object({ restapi_id: t.String(), stage_name: t.String() }),
  DeleteStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStageParams: t.Object({ restapi_id: t.String(), stage_name: t.String() }),
  UpdateStageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateStageBody: t.Object({
    patchOperations: t.Optional(
      t.Array(PatchOperationSchema, {
        description:
          'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
      }),
    ),
  }),
  FlushStageAuthorizersCacheParams: t.Object({ restapi_id: t.String(), stage_name: t.String() }),
  FlushStageAuthorizersCacheHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  FlushStageCacheParams: t.Object({ restapi_id: t.String(), stage_name: t.String() }),
  FlushStageCacheHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetExportParams: t.Object({
    restapi_id: t.String(),
    stage_name: t.String(),
    export_type: t.String(),
  }),
  GetExportQuery: t.Object({ parameters: t.Optional(t.Record(t.String(), StringSchema)) }),
  GetExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    accept: t.Optional(t.String()),
  }),
  GetGatewayResponsesParams: t.Object({ restapi_id: t.String() }),
  GetGatewayResponsesQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetGatewayResponsesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetModelTemplateParams: t.Object({ restapi_id: t.String(), model_name: t.String() }),
  GetModelTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetResourcesParams: t.Object({ restapi_id: t.String() }),
  GetResourcesQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    embed: t.Optional(t.Array(t.String())),
  }),
  GetResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSdkParams: t.Object({ restapi_id: t.String(), stage_name: t.String(), sdk_type: t.String() }),
  GetSdkQuery: t.Object({ parameters: t.Optional(t.Record(t.String(), StringSchema)) }),
  GetSdkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type RestapisModel = {
  [k in keyof typeof RestapisModel]: UnwrapSchema<(typeof RestapisModel)[k]>
}
