import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StringSchema,
  ProviderARNSchema,
  DoubleSchema,
  MapOfStringToStringSchema,
  BooleanSchema,
  DocumentationPartTypeSchema,
  DocumentationPartLocationStatusCodeSchema,
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  NullableBooleanSchema,
  PatchOperationSchema,
} from '../components'

export const restapisHandler = new Hono()
  .get(
    '/restapis/:restapi_id/authorizers',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/authorizers',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/deployments',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/deployments',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/documentation/parts',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restapis/:restapi_id/documentation/parts',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          mode: v.picklist(['merge', 'overwrite']),
          failonwarnings: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        body: v.pipe(
          v.string(),
          v.description(
            'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/documentation/parts',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/documentation/versions',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/documentation/versions',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/models',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/models',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/requestvalidators',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/requestvalidators',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the to-be-created RequestValidator.'),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/resources/:parent_id',
    sValidator('param', v.object({ restapi_id: v.string(), parent_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        pathPart: v.pipe(v.string(), v.description('The last path segment for this resource.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis',
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis',
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the RestApi.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the RestApi.')),
        ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/stages',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator('query', v.partial(v.object({ deploymentId: v.string() }))),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/stages',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
                    v.description(
                      'The percent (0-100) of traffic diverted to a canary deployment.',
                    ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    sValidator('param', v.object({ restapi_id: v.string(), authorizer_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    sValidator('param', v.object({ restapi_id: v.string(), authorizer_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    sValidator('param', v.object({ restapi_id: v.string(), authorizer_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/authorizers/:authorizer_id',
    sValidator('param', v.object({ restapi_id: v.string(), authorizer_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/deployments/:deployment_id',
    sValidator('param', v.object({ restapi_id: v.string(), deployment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          embed: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/deployments/:deployment_id',
    sValidator('param', v.object({ restapi_id: v.string(), deployment_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/deployments/:deployment_id',
    sValidator('param', v.object({ restapi_id: v.string(), deployment_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/documentation/parts/:part_id',
    sValidator('param', v.object({ restapi_id: v.string(), part_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/documentation/parts/:part_id',
    sValidator('param', v.object({ restapi_id: v.string(), part_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/documentation/parts/:part_id',
    sValidator('param', v.object({ restapi_id: v.string(), part_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    sValidator('param', v.object({ restapi_id: v.string(), doc_version: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    sValidator('param', v.object({ restapi_id: v.string(), doc_version: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    sValidator('param', v.object({ restapi_id: v.string(), doc_version: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    sValidator(
      'param',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    sValidator(
      'param',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    sValidator(
      'param',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    sValidator(
      'param',
      v.object({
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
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
          v.pipe(
            v.boolean(),
            v.description('Specifies whether the method required a valid ApiKey.'),
          ),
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
            v.description(
              'The identifier of a RequestValidator for validating the method request.',
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), resource_id: v.string(), http_method: v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    sValidator(
      'param',
      v.object({
        restapi_id: v.string(),
        resource_id: v.string(),
        http_method: v.string(),
        status_code: v.pipe(
          v.pipe(v.string(), v.regex(/[1-5]\d\d/)),
          v.description('The status code.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/models/:model_name',
    sValidator('param', v.object({ restapi_id: v.string(), model_name: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          flatten: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/models/:model_name',
    sValidator('param', v.object({ restapi_id: v.string(), model_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/models/:model_name',
    sValidator('param', v.object({ restapi_id: v.string(), model_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    sValidator('param', v.object({ restapi_id: v.string(), requestvalidator_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    sValidator('param', v.object({ restapi_id: v.string(), requestvalidator_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    sValidator('param', v.object({ restapi_id: v.string(), requestvalidator_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id',
    sValidator('param', v.object({ restapi_id: v.string(), resource_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          embed: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id',
    sValidator('param', v.object({ restapi_id: v.string(), resource_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id',
    sValidator('param', v.object({ restapi_id: v.string(), resource_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restapis/:restapi_id',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.object({
        body: v.pipe(
          v.string(),
          v.description(
            'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/stages/:stage_name',
    sValidator('param', v.object({ restapi_id: v.string(), stage_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/stages/:stage_name',
    sValidator('param', v.object({ restapi_id: v.string(), stage_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/restapis/:restapi_id/stages/:stage_name',
    sValidator('param', v.object({ restapi_id: v.string(), stage_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          patchOperations: v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/stages/:stage_name/cache/authorizers',
    sValidator('param', v.object({ restapi_id: v.string(), stage_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/restapis/:restapi_id/stages/:stage_name/cache/data',
    sValidator('param', v.object({ restapi_id: v.string(), stage_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/stages/:stage_name/exports/:export_type',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), stage_name: v.string(), export_type: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ parameters: v.record(v.string(), StringSchema) }))),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/gatewayresponses',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/models/:model_name/default_template',
    sValidator('param', v.object({ restapi_id: v.string(), model_name: v.string() })),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/resources',
    sValidator('param', v.object({ restapi_id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restapis/:restapi_id/stages/:stage_name/sdks/:sdk_type',
    sValidator(
      'param',
      v.object({ restapi_id: v.string(), stage_name: v.string(), sdk_type: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ parameters: v.record(v.string(), StringSchema) }))),
    sValidator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
