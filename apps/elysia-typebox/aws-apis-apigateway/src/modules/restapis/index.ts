import { Elysia, t } from 'elysia'
import {
  AccessLogSettingsSchema,
  ApiKeySourceTypeSchema,
  AuthorizerSchema,
  AuthorizerTypeSchema,
  AuthorizersSchema,
  BadRequestExceptionSchema,
  BlobSchema,
  BooleanSchema,
  CacheClusterSizeSchema,
  CacheClusterStatusSchema,
  CanarySettingsSchema,
  ConflictExceptionSchema,
  ConnectionTypeSchema,
  ContentHandlingStrategySchema,
  DeploymentSchema,
  DeploymentsSchema,
  DocumentationPartSchema,
  DocumentationPartIdsSchema,
  DocumentationPartLocationSchema,
  DocumentationPartLocationStatusCodeSchema,
  DocumentationPartTypeSchema,
  DocumentationPartsSchema,
  DocumentationVersionSchema,
  DocumentationVersionsSchema,
  DoubleSchema,
  EndpointConfigurationSchema,
  EndpointTypeSchema,
  ExportResponseSchema,
  GatewayResponseSchema,
  GatewayResponseTypeSchema,
  GatewayResponsesSchema,
  IntegerSchema,
  IntegrationSchema,
  IntegrationResponseSchema,
  IntegrationTypeSchema,
  LimitExceededExceptionSchema,
  ListOfARNsSchema,
  ListOfAuthorizerSchema,
  ListOfDeploymentSchema,
  ListOfDocumentationPartSchema,
  ListOfDocumentationVersionSchema,
  ListOfEndpointTypeSchema,
  ListOfGatewayResponseSchema,
  ListOfModelSchema,
  ListOfRequestValidatorSchema,
  ListOfResourceSchema,
  ListOfRestApiSchema,
  ListOfStageSchema,
  ListOfStringSchema,
  LongSchema,
  MapOfIntegrationResponseSchema,
  MapOfMethodSchema,
  MapOfMethodResponseSchema,
  MapOfMethodSettingsSchema,
  MapOfMethodSnapshotSchema,
  MapOfStringToBooleanSchema,
  MapOfStringToListSchema,
  MapOfStringToStringSchema,
  MethodSchema,
  MethodResponseSchema,
  MethodSettingSchema,
  MethodSnapshotSchema,
  ModelSchema,
  ModelsSchema,
  NotFoundExceptionSchema,
  NullableBooleanSchema,
  NullableIntegerSchema,
  OpSchema,
  PatchOperationSchema,
  PathToMapOfMethodSnapshotSchema,
  ProviderARNSchema,
  RequestValidatorSchema,
  RequestValidatorsSchema,
  ResourceSchema,
  ResourcesSchema,
  RestApiSchema,
  RestApisSchema,
  SdkResponseSchema,
  ServiceUnavailableExceptionSchema,
  StageSchema,
  StagesSchema,
  StatusCodeSchema,
  StringSchema,
  TemplateSchema,
  TestInvokeAuthorizerResponseSchema,
  TestInvokeMethodResponseSchema,
  TimestampSchema,
  TlsConfigSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedCacheControlHeaderStrategySchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { RestapisModel } from './model'

export const restapis = new Elysia()
  .model({
    AccessLogSettings: AccessLogSettingsSchema,
    ApiKeySourceType: ApiKeySourceTypeSchema,
    Authorizer: AuthorizerSchema,
    AuthorizerType: AuthorizerTypeSchema,
    Authorizers: AuthorizersSchema,
    BadRequestException: BadRequestExceptionSchema,
    Blob: BlobSchema,
    Boolean: BooleanSchema,
    CacheClusterSize: CacheClusterSizeSchema,
    CacheClusterStatus: CacheClusterStatusSchema,
    CanarySettings: CanarySettingsSchema,
    ConflictException: ConflictExceptionSchema,
    ConnectionType: ConnectionTypeSchema,
    ContentHandlingStrategy: ContentHandlingStrategySchema,
    Deployment: DeploymentSchema,
    Deployments: DeploymentsSchema,
    DocumentationPart: DocumentationPartSchema,
    DocumentationPartIds: DocumentationPartIdsSchema,
    DocumentationPartLocation: DocumentationPartLocationSchema,
    DocumentationPartLocationStatusCode: DocumentationPartLocationStatusCodeSchema,
    DocumentationPartType: DocumentationPartTypeSchema,
    DocumentationParts: DocumentationPartsSchema,
    DocumentationVersion: DocumentationVersionSchema,
    DocumentationVersions: DocumentationVersionsSchema,
    Double: DoubleSchema,
    EndpointConfiguration: EndpointConfigurationSchema,
    EndpointType: EndpointTypeSchema,
    ExportResponse: ExportResponseSchema,
    GatewayResponse: GatewayResponseSchema,
    GatewayResponseType: GatewayResponseTypeSchema,
    GatewayResponses: GatewayResponsesSchema,
    Integer: IntegerSchema,
    Integration: IntegrationSchema,
    IntegrationResponse: IntegrationResponseSchema,
    IntegrationType: IntegrationTypeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfARNs: ListOfARNsSchema,
    ListOfAuthorizer: ListOfAuthorizerSchema,
    ListOfDeployment: ListOfDeploymentSchema,
    ListOfDocumentationPart: ListOfDocumentationPartSchema,
    ListOfDocumentationVersion: ListOfDocumentationVersionSchema,
    ListOfEndpointType: ListOfEndpointTypeSchema,
    ListOfGatewayResponse: ListOfGatewayResponseSchema,
    ListOfModel: ListOfModelSchema,
    ListOfRequestValidator: ListOfRequestValidatorSchema,
    ListOfResource: ListOfResourceSchema,
    ListOfRestApi: ListOfRestApiSchema,
    ListOfStage: ListOfStageSchema,
    ListOfString: ListOfStringSchema,
    Long: LongSchema,
    MapOfIntegrationResponse: MapOfIntegrationResponseSchema,
    MapOfMethod: MapOfMethodSchema,
    MapOfMethodResponse: MapOfMethodResponseSchema,
    MapOfMethodSettings: MapOfMethodSettingsSchema,
    MapOfMethodSnapshot: MapOfMethodSnapshotSchema,
    MapOfStringToBoolean: MapOfStringToBooleanSchema,
    MapOfStringToList: MapOfStringToListSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    Method: MethodSchema,
    MethodResponse: MethodResponseSchema,
    MethodSetting: MethodSettingSchema,
    MethodSnapshot: MethodSnapshotSchema,
    Model: ModelSchema,
    Models: ModelsSchema,
    NotFoundException: NotFoundExceptionSchema,
    NullableBoolean: NullableBooleanSchema,
    NullableInteger: NullableIntegerSchema,
    Op: OpSchema,
    PatchOperation: PatchOperationSchema,
    PathToMapOfMethodSnapshot: PathToMapOfMethodSnapshotSchema,
    ProviderARN: ProviderARNSchema,
    RequestValidator: RequestValidatorSchema,
    RequestValidators: RequestValidatorsSchema,
    Resource: ResourceSchema,
    Resources: ResourcesSchema,
    RestApi: RestApiSchema,
    RestApis: RestApisSchema,
    SdkResponse: SdkResponseSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Stage: StageSchema,
    Stages: StagesSchema,
    StatusCode: StatusCodeSchema,
    String: StringSchema,
    Template: TemplateSchema,
    TestInvokeAuthorizerResponse: TestInvokeAuthorizerResponseSchema,
    TestInvokeMethodResponse: TestInvokeMethodResponseSchema,
    Timestamp: TimestampSchema,
    TlsConfig: TlsConfigSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedCacheControlHeaderStrategy: UnauthorizedCacheControlHeaderStrategySchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/restapis/:restapi_id/authorizers', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetAuthorizersParams,
    query: RestapisModel.GetAuthorizersQuery,
    headers: RestapisModel.GetAuthorizersHeaders,
    response: {
      200: 'Authorizers',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Describe an existing Authorizers resource.',
      operationId: 'GetAuthorizers',
    },
  })
  .post('/restapis/:restapi_id/authorizers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateAuthorizerParams,
    headers: RestapisModel.CreateAuthorizerHeaders,
    body: RestapisModel.CreateAuthorizerBody,
    response: {
      201: 'Authorizer',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Adds a new Authorizer resource to an existing RestApi resource.',
      operationId: 'CreateAuthorizer',
    },
  })
  .get('/restapis/:restapi_id/deployments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetDeploymentsParams,
    query: RestapisModel.GetDeploymentsQuery,
    headers: RestapisModel.GetDeploymentsHeaders,
    response: {
      200: 'Deployments',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a Deployments collection.',
      operationId: 'GetDeployments',
    },
  })
  .post('/restapis/:restapi_id/deployments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateDeploymentParams,
    headers: RestapisModel.CreateDeploymentHeaders,
    body: RestapisModel.CreateDeploymentBody,
    response: {
      201: 'Deployment',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
      486: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Creates a Deployment resource, which makes a specified RestApi callable over the internet.',
      operationId: 'CreateDeployment',
    },
  })
  .get('/restapis/:restapi_id/documentation/parts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetDocumentationPartsParams,
    query: RestapisModel.GetDocumentationPartsQuery,
    headers: RestapisModel.GetDocumentationPartsHeaders,
    response: {
      200: 'DocumentationParts',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets documentation parts.',
      operationId: 'GetDocumentationParts',
    },
  })
  .put('/restapis/:restapi_id/documentation/parts', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.ImportDocumentationPartsParams,
    query: RestapisModel.ImportDocumentationPartsQuery,
    headers: RestapisModel.ImportDocumentationPartsHeaders,
    body: RestapisModel.ImportDocumentationPartsBody,
    response: {
      200: 'DocumentationPartIds',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Imports documentation parts',
      operationId: 'ImportDocumentationParts',
    },
  })
  .post('/restapis/:restapi_id/documentation/parts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateDocumentationPartParams,
    headers: RestapisModel.CreateDocumentationPartHeaders,
    body: RestapisModel.CreateDocumentationPartBody,
    response: {
      201: 'DocumentationPart',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a documentation part.',
      operationId: 'CreateDocumentationPart',
    },
  })
  .get('/restapis/:restapi_id/documentation/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetDocumentationVersionsParams,
    query: RestapisModel.GetDocumentationVersionsQuery,
    headers: RestapisModel.GetDocumentationVersionsHeaders,
    response: {
      200: 'DocumentationVersions',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets documentation versions.',
      operationId: 'GetDocumentationVersions',
    },
  })
  .post('/restapis/:restapi_id/documentation/versions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateDocumentationVersionParams,
    headers: RestapisModel.CreateDocumentationVersionHeaders,
    body: RestapisModel.CreateDocumentationVersionBody,
    response: {
      201: 'DocumentationVersion',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a documentation version',
      operationId: 'CreateDocumentationVersion',
    },
  })
  .get('/restapis/:restapi_id/models', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetModelsParams,
    query: RestapisModel.GetModelsQuery,
    headers: RestapisModel.GetModelsHeaders,
    response: {
      200: 'Models',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Describes existing Models defined for a RestApi resource.',
      operationId: 'GetModels',
    },
  })
  .post('/restapis/:restapi_id/models', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateModelParams,
    headers: RestapisModel.CreateModelHeaders,
    body: RestapisModel.CreateModelBody,
    response: {
      201: 'Model',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Adds a new Model resource to an existing RestApi resource.',
      operationId: 'CreateModel',
    },
  })
  .get('/restapis/:restapi_id/requestvalidators', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetRequestValidatorsParams,
    query: RestapisModel.GetRequestValidatorsQuery,
    headers: RestapisModel.GetRequestValidatorsHeaders,
    response: {
      200: 'RequestValidators',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets the RequestValidators collection of a given RestApi.',
      operationId: 'GetRequestValidators',
    },
  })
  .post('/restapis/:restapi_id/requestvalidators', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateRequestValidatorParams,
    headers: RestapisModel.CreateRequestValidatorHeaders,
    body: RestapisModel.CreateRequestValidatorBody,
    response: {
      201: 'RequestValidator',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a RequestValidator of a given RestApi.',
      operationId: 'CreateRequestValidator',
    },
  })
  .post('/restapis/:restapi_id/resources/:resource_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateResourceParams,
    headers: RestapisModel.CreateResourceHeaders,
    body: RestapisModel.CreateResourceBody,
    response: {
      201: 'Resource',
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'ConflictException',
      483: 'LimitExceededException',
      484: 'BadRequestException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a Resource resource.',
      operationId: 'CreateResource',
    },
  })
  .get('/restapis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RestapisModel.GetRestApisQuery,
    headers: RestapisModel.GetRestApisHeaders,
    response: {
      200: 'RestApis',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Lists the RestApis resources for your collection.',
      operationId: 'GetRestApis',
    },
  })
  .post('/restapis', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestapisModel.CreateRestApiHeaders,
    body: RestapisModel.CreateRestApiBody,
    response: {
      201: 'RestApi',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a new RestApi resource.',
      operationId: 'CreateRestApi',
    },
  })
  .get('/restapis/:restapi_id/stages', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetStagesParams,
    query: RestapisModel.GetStagesQuery,
    headers: RestapisModel.GetStagesHeaders,
    response: {
      200: 'Stages',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets information about one or more Stage resources.',
      operationId: 'GetStages',
    },
  })
  .post('/restapis/:restapi_id/stages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.CreateStageParams,
    headers: RestapisModel.CreateStageHeaders,
    body: RestapisModel.CreateStageBody,
    response: {
      201: 'Stage',
      480: 'UnauthorizedException',
      481: 'BadRequestException',
      482: 'NotFoundException',
      483: 'ConflictException',
      484: 'LimitExceededException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new Stage resource that references a pre-existing Deployment for the API. ',
      operationId: 'CreateStage',
    },
  })
  .get('/restapis/:restapi_id/authorizers/:authorizer_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetAuthorizerParams,
    headers: RestapisModel.GetAuthorizerHeaders,
    response: {
      200: 'Authorizer',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Describe an existing Authorizer resource.',
      operationId: 'GetAuthorizer',
    },
  })
  .post('/restapis/:restapi_id/authorizers/:authorizer_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.TestInvokeAuthorizerParams,
    headers: RestapisModel.TestInvokeAuthorizerHeaders,
    body: RestapisModel.TestInvokeAuthorizerBody,
    response: {
      200: 'TestInvokeAuthorizerResponse',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an incoming request body.',
      operationId: 'TestInvokeAuthorizer',
    },
  })
  .delete('/restapis/:restapi_id/authorizers/:authorizer_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteAuthorizerParams,
    headers: RestapisModel.DeleteAuthorizerHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing Authorizer resource.',
      operationId: 'DeleteAuthorizer',
    },
  })
  .patch('/restapis/:restapi_id/authorizers/:authorizer_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.UpdateAuthorizerParams,
    headers: RestapisModel.UpdateAuthorizerHeaders,
    body: RestapisModel.UpdateAuthorizerBody,
    response: {
      200: 'Authorizer',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates an existing Authorizer resource.',
      operationId: 'UpdateAuthorizer',
    },
  })
  .get('/restapis/:restapi_id/deployments/:deployment_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetDeploymentParams,
    query: RestapisModel.GetDeploymentQuery,
    headers: RestapisModel.GetDeploymentHeaders,
    response: {
      200: 'Deployment',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a Deployment resource.',
      operationId: 'GetDeployment',
    },
  })
  .delete('/restapis/:restapi_id/deployments/:deployment_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteDeploymentParams,
    headers: RestapisModel.DeleteDeploymentHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it.',
      operationId: 'DeleteDeployment',
    },
  })
  .patch('/restapis/:restapi_id/deployments/:deployment_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.UpdateDeploymentParams,
    headers: RestapisModel.UpdateDeploymentHeaders,
    body: RestapisModel.UpdateDeploymentBody,
    response: {
      200: 'Deployment',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
      486: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Changes information about a Deployment resource.',
      operationId: 'UpdateDeployment',
    },
  })
  .get('/restapis/:restapi_id/documentation/parts/:part_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetDocumentationPartParams,
    headers: RestapisModel.GetDocumentationPartHeaders,
    response: {
      200: 'DocumentationPart',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets a documentation part.',
      operationId: 'GetDocumentationPart',
    },
  })
  .delete('/restapis/:restapi_id/documentation/parts/:part_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteDocumentationPartParams,
    headers: RestapisModel.DeleteDocumentationPartHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes a documentation part',
      operationId: 'DeleteDocumentationPart',
    },
  })
  .patch('/restapis/:restapi_id/documentation/parts/:part_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.UpdateDocumentationPartParams,
    headers: RestapisModel.UpdateDocumentationPartHeaders,
    body: RestapisModel.UpdateDocumentationPartBody,
    response: {
      200: 'DocumentationPart',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates a documentation part.',
      operationId: 'UpdateDocumentationPart',
    },
  })
  .get('/restapis/:restapi_id/documentation/versions/:doc_version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetDocumentationVersionParams,
    headers: RestapisModel.GetDocumentationVersionHeaders,
    response: {
      200: 'DocumentationVersion',
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets a documentation version.',
      operationId: 'GetDocumentationVersion',
    },
  })
  .delete(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.DeleteDocumentationVersionParams,
      headers: RestapisModel.DeleteDocumentationVersionHeaders,
      response: {
        202: t.Void(),
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'NotFoundException',
        483: 'UnauthorizedException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Deletes a documentation version.',
        operationId: 'DeleteDocumentationVersion',
      },
    },
  )
  .patch(
    '/restapis/:restapi_id/documentation/versions/:doc_version',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.UpdateDocumentationVersionParams,
      headers: RestapisModel.UpdateDocumentationVersionHeaders,
      body: RestapisModel.UpdateDocumentationVersionBody,
      response: {
        200: 'DocumentationVersion',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Updates a documentation version.',
        operationId: 'UpdateDocumentationVersion',
      },
    },
  )
  .get('/restapis/:restapi_id/gatewayresponses/:response_type', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetGatewayResponseParams,
    headers: RestapisModel.GetGatewayResponseHeaders,
    response: {
      200: 'GatewayResponse',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets a GatewayResponse of a specified response type on the given RestApi.',
      operationId: 'GetGatewayResponse',
    },
  })
  .put('/restapis/:restapi_id/gatewayresponses/:response_type', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.PutGatewayResponseParams,
    headers: RestapisModel.PutGatewayResponseHeaders,
    body: RestapisModel.PutGatewayResponseBody,
    response: {
      201: 'GatewayResponse',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.',
      operationId: 'PutGatewayResponse',
    },
  })
  .delete('/restapis/:restapi_id/gatewayresponses/:response_type', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteGatewayResponseParams,
    headers: RestapisModel.DeleteGatewayResponseHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
      operationId: 'DeleteGatewayResponse',
    },
  })
  .patch(
    '/restapis/:restapi_id/gatewayresponses/:response_type',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.UpdateGatewayResponseParams,
      headers: RestapisModel.UpdateGatewayResponseHeaders,
      body: RestapisModel.UpdateGatewayResponseBody,
      response: {
        200: 'GatewayResponse',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Updates a GatewayResponse of a specified response type on the given RestApi.',
        operationId: 'UpdateGatewayResponse',
      },
    },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.GetIntegrationParams,
      headers: RestapisModel.GetIntegrationHeaders,
      response: {
        200: 'Integration',
        480: 'BadRequestException',
        481: 'NotFoundException',
        482: 'UnauthorizedException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Get the integration settings.',
        operationId: 'GetIntegration',
      },
    },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.PutIntegrationParams,
      headers: RestapisModel.PutIntegrationHeaders,
      body: RestapisModel.PutIntegrationBody,
      response: {
        201: 'Integration',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: "Sets up a method's integration.",
        operationId: 'PutIntegration',
      },
    },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.DeleteIntegrationParams,
      headers: RestapisModel.DeleteIntegrationHeaders,
      response: {
        204: t.Void(),
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'NotFoundException',
        483: 'UnauthorizedException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Represents a delete integration.',
        operationId: 'DeleteIntegration',
      },
    },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.UpdateIntegrationParams,
      headers: RestapisModel.UpdateIntegrationHeaders,
      body: RestapisModel.UpdateIntegrationBody,
      response: {
        200: 'Integration',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Represents an update integration.',
        operationId: 'UpdateIntegration',
      },
    },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.GetIntegrationResponseParams,
      headers: RestapisModel.GetIntegrationResponseHeaders,
      response: {
        200: 'IntegrationResponse',
        480: 'BadRequestException',
        481: 'NotFoundException',
        482: 'UnauthorizedException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Represents a get integration response.',
        operationId: 'GetIntegrationResponse',
      },
    },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.PutIntegrationResponseParams,
      headers: RestapisModel.PutIntegrationResponseHeaders,
      body: RestapisModel.PutIntegrationResponseBody,
      response: {
        201: 'IntegrationResponse',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Represents a put integration.',
        operationId: 'PutIntegrationResponse',
      },
    },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.DeleteIntegrationResponseParams,
      headers: RestapisModel.DeleteIntegrationResponseHeaders,
      response: {
        204: t.Void(),
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'NotFoundException',
        483: 'UnauthorizedException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Represents a delete integration response.',
        operationId: 'DeleteIntegrationResponse',
      },
    },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/integration/responses/:status_code',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.UpdateIntegrationResponseParams,
      headers: RestapisModel.UpdateIntegrationResponseHeaders,
      body: RestapisModel.UpdateIntegrationResponseBody,
      response: {
        200: 'IntegrationResponse',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Represents an update integration response.',
        operationId: 'UpdateIntegrationResponse',
      },
    },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.GetMethodParams,
      headers: RestapisModel.GetMethodHeaders,
      response: {
        200: 'Method',
        480: 'UnauthorizedException',
        481: 'NotFoundException',
        482: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Describe an existing Method resource.',
        operationId: 'GetMethod',
      },
    },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.PutMethodParams,
      headers: RestapisModel.PutMethodHeaders,
      body: RestapisModel.PutMethodBody,
      response: {
        201: 'Method',
        480: 'BadRequestException',
        481: 'UnauthorizedException',
        482: 'NotFoundException',
        483: 'ConflictException',
        484: 'LimitExceededException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Add a method to an existing Resource resource.',
        operationId: 'PutMethod',
      },
    },
  )
  .post(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.TestInvokeMethodParams,
      headers: RestapisModel.TestInvokeMethodHeaders,
      body: RestapisModel.TestInvokeMethodBody,
      response: {
        200: 'TestInvokeMethodResponse',
        480: 'BadRequestException',
        481: 'UnauthorizedException',
        482: 'NotFoundException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          'Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming request body.',
        operationId: 'TestInvokeMethod',
      },
    },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.DeleteMethodParams,
      headers: RestapisModel.DeleteMethodHeaders,
      response: {
        204: t.Void(),
        480: 'UnauthorizedException',
        481: 'NotFoundException',
        482: 'TooManyRequestsException',
        483: 'ConflictException',
      },
      detail: {
        tags: [],
        description: 'Deletes an existing Method resource.',
        operationId: 'DeleteMethod',
      },
    },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.UpdateMethodParams,
      headers: RestapisModel.UpdateMethodHeaders,
      body: RestapisModel.UpdateMethodBody,
      response: {
        200: 'Method',
        480: 'UnauthorizedException',
        481: 'NotFoundException',
        482: 'BadRequestException',
        483: 'ConflictException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Updates an existing Method resource.',
        operationId: 'UpdateMethod',
      },
    },
  )
  .get(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.GetMethodResponseParams,
      headers: RestapisModel.GetMethodResponseHeaders,
      response: {
        200: 'MethodResponse',
        480: 'UnauthorizedException',
        481: 'NotFoundException',
        482: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Describes a MethodResponse resource.',
        operationId: 'GetMethodResponse',
      },
    },
  )
  .put(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.PutMethodResponseParams,
      headers: RestapisModel.PutMethodResponseHeaders,
      body: RestapisModel.PutMethodResponseBody,
      response: {
        201: 'MethodResponse',
        480: 'UnauthorizedException',
        481: 'NotFoundException',
        482: 'ConflictException',
        483: 'LimitExceededException',
        484: 'BadRequestException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Adds a MethodResponse to an existing Method resource.',
        operationId: 'PutMethodResponse',
      },
    },
  )
  .delete(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.DeleteMethodResponseParams,
      headers: RestapisModel.DeleteMethodResponseHeaders,
      response: {
        204: t.Void(),
        480: 'UnauthorizedException',
        481: 'NotFoundException',
        482: 'TooManyRequestsException',
        483: 'BadRequestException',
        484: 'ConflictException',
      },
      detail: {
        tags: [],
        description: 'Deletes an existing MethodResponse resource.',
        operationId: 'DeleteMethodResponse',
      },
    },
  )
  .patch(
    '/restapis/:restapi_id/resources/:resource_id/methods/:http_method/responses/:status_code',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.UpdateMethodResponseParams,
      headers: RestapisModel.UpdateMethodResponseHeaders,
      body: RestapisModel.UpdateMethodResponseBody,
      response: {
        201: 'MethodResponse',
        480: 'UnauthorizedException',
        481: 'NotFoundException',
        482: 'ConflictException',
        483: 'LimitExceededException',
        484: 'BadRequestException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Updates an existing MethodResponse resource.',
        operationId: 'UpdateMethodResponse',
      },
    },
  )
  .get('/restapis/:restapi_id/models/:model_name', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetModelParams,
    query: RestapisModel.GetModelQuery,
    headers: RestapisModel.GetModelHeaders,
    response: {
      200: 'Model',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Describes an existing model defined for a RestApi resource.',
      operationId: 'GetModel',
    },
  })
  .delete('/restapis/:restapi_id/models/:model_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteModelParams,
    headers: RestapisModel.DeleteModelHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Deletes a model.', operationId: 'DeleteModel' },
  })
  .patch('/restapis/:restapi_id/models/:model_name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.UpdateModelParams,
    headers: RestapisModel.UpdateModelHeaders,
    body: RestapisModel.UpdateModelBody,
    response: {
      200: 'Model',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about a model.',
      operationId: 'UpdateModel',
    },
  })
  .get(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.GetRequestValidatorParams,
      headers: RestapisModel.GetRequestValidatorHeaders,
      response: {
        200: 'RequestValidator',
        480: 'BadRequestException',
        481: 'NotFoundException',
        482: 'UnauthorizedException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Gets a RequestValidator of a given RestApi.',
        operationId: 'GetRequestValidator',
      },
    },
  )
  .delete(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.DeleteRequestValidatorParams,
      headers: RestapisModel.DeleteRequestValidatorHeaders,
      response: {
        202: t.Void(),
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'NotFoundException',
        483: 'UnauthorizedException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Deletes a RequestValidator of a given RestApi.',
        operationId: 'DeleteRequestValidator',
      },
    },
  )
  .patch(
    '/restapis/:restapi_id/requestvalidators/:requestvalidator_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.UpdateRequestValidatorParams,
      headers: RestapisModel.UpdateRequestValidatorHeaders,
      body: RestapisModel.UpdateRequestValidatorBody,
      response: {
        200: 'RequestValidator',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Updates a RequestValidator of a given RestApi.',
        operationId: 'UpdateRequestValidator',
      },
    },
  )
  .get('/restapis/:restapi_id/resources/:resource_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetResourceParams,
    query: RestapisModel.GetResourceQuery,
    headers: RestapisModel.GetResourceHeaders,
    response: {
      200: 'Resource',
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Lists information about a resource.',
      operationId: 'GetResource',
    },
  })
  .delete('/restapis/:restapi_id/resources/:resource_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteResourceParams,
    headers: RestapisModel.DeleteResourceHeaders,
    response: {
      202: t.Void(),
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'BadRequestException',
      483: 'ConflictException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes a Resource resource.',
      operationId: 'DeleteResource',
    },
  })
  .patch('/restapis/:restapi_id/resources/:resource_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.UpdateResourceParams,
    headers: RestapisModel.UpdateResourceHeaders,
    body: RestapisModel.UpdateResourceBody,
    response: {
      200: 'Resource',
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'ConflictException',
      483: 'BadRequestException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about a Resource resource.',
      operationId: 'UpdateResource',
    },
  })
  .get('/restapis/:restapi_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetRestApiParams,
    headers: RestapisModel.GetRestApiHeaders,
    response: {
      200: 'RestApi',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Lists the RestApi resource in the collection.',
      operationId: 'GetRestApi',
    },
  })
  .put('/restapis/:restapi_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.PutRestApiParams,
    query: RestapisModel.PutRestApiQuery,
    headers: RestapisModel.PutRestApiHeaders,
    body: RestapisModel.PutRestApiBody,
    response: {
      200: 'RestApi',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'A feature of the API Gateway control service for updating an existing API with an input of external API definitions. The update can take the form of merging the supplied definition into the existing API or overwriting the existing API.',
      operationId: 'PutRestApi',
    },
  })
  .delete('/restapis/:restapi_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteRestApiParams,
    headers: RestapisModel.DeleteRestApiHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Deletes the specified API.', operationId: 'DeleteRestApi' },
  })
  .patch('/restapis/:restapi_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.UpdateRestApiParams,
    headers: RestapisModel.UpdateRestApiHeaders,
    body: RestapisModel.UpdateRestApiBody,
    response: {
      200: 'RestApi',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about the specified API.',
      operationId: 'UpdateRestApi',
    },
  })
  .get('/restapis/:restapi_id/stages/:stage_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetStageParams,
    headers: RestapisModel.GetStageHeaders,
    response: {
      200: 'Stage',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a Stage resource.',
      operationId: 'GetStage',
    },
  })
  .delete('/restapis/:restapi_id/stages/:stage_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.DeleteStageParams,
    headers: RestapisModel.DeleteStageHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Deletes a Stage resource.', operationId: 'DeleteStage' },
  })
  .patch('/restapis/:restapi_id/stages/:stage_name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.UpdateStageParams,
    headers: RestapisModel.UpdateStageHeaders,
    body: RestapisModel.UpdateStageBody,
    response: {
      200: 'Stage',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about a Stage resource.',
      operationId: 'UpdateStage',
    },
  })
  .delete(
    '/restapis/:restapi_id/stages/:stage_name/cache/authorizers',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.FlushStageAuthorizersCacheParams,
      headers: RestapisModel.FlushStageAuthorizersCacheHeaders,
      response: {
        202: t.Void(),
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Flushes all authorizer cache entries on a stage.',
        operationId: 'FlushStageAuthorizersCache',
      },
    },
  )
  .delete('/restapis/:restapi_id/stages/:stage_name/cache/data', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.FlushStageCacheParams,
    headers: RestapisModel.FlushStageCacheHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: { tags: [], description: "Flushes a stage's cache.", operationId: 'FlushStageCache' },
  })
  .get(
    '/restapis/:restapi_id/stages/:stage_name/exports/:export_type',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.GetExportParams,
      query: RestapisModel.GetExportQuery,
      headers: RestapisModel.GetExportHeaders,
      response: {
        200: 'ExportResponse',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Exports a deployed version of a RestApi in a specified format.',
        operationId: 'GetExport',
      },
    },
  )
  .get('/restapis/:restapi_id/gatewayresponses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetGatewayResponsesParams,
    query: RestapisModel.GetGatewayResponsesQuery,
    headers: RestapisModel.GetGatewayResponsesHeaders,
    response: {
      200: 'GatewayResponses',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
      operationId: 'GetGatewayResponses',
    },
  })
  .get('/restapis/:restapi_id/models/:model_name/default_template', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetModelTemplateParams,
    headers: RestapisModel.GetModelTemplateHeaders,
    response: {
      200: 'Template',
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'BadRequestException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Generates a sample mapping template that can be used to transform a payload into the structure of a model.',
      operationId: 'GetModelTemplate',
    },
  })
  .get('/restapis/:restapi_id/resources', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RestapisModel.GetResourcesParams,
    query: RestapisModel.GetResourcesQuery,
    headers: RestapisModel.GetResourcesHeaders,
    response: {
      200: 'Resources',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Lists information about a collection of Resource resources.',
      operationId: 'GetResources',
    },
  })
  .get(
    '/restapis/:restapi_id/stages/:stage_name/sdks/:sdk_type',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: RestapisModel.GetSdkParams,
      query: RestapisModel.GetSdkQuery,
      headers: RestapisModel.GetSdkHeaders,
      response: {
        200: 'SdkResponse',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Generates a client SDK for a RestApi and Stage.',
        operationId: 'GetSdk',
      },
    },
  )
