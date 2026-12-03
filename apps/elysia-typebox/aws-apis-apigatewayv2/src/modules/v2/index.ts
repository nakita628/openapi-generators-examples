import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessLogSettingsSchema,
  ApiSchema,
  ApiMappingSchema,
  ArnSchema,
  AuthorizationScopesSchema,
  AuthorizationTypeSchema,
  AuthorizerSchema,
  AuthorizerTypeSchema,
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  ConnectionTypeSchema,
  ContentHandlingStrategySchema,
  CorsSchema,
  CorsHeaderListSchema,
  CorsMethodListSchema,
  CorsOriginListSchema,
  CreateApiMappingResponseSchema,
  CreateApiResponseSchema,
  CreateAuthorizerResponseSchema,
  CreateDeploymentResponseSchema,
  CreateDomainNameResponseSchema,
  CreateIntegrationResponseResponseSchema,
  CreateIntegrationResultSchema,
  CreateModelResponseSchema,
  CreateRouteResponseResponseSchema,
  CreateRouteResultSchema,
  CreateStageResponseSchema,
  CreateVpcLinkResponseSchema,
  DeleteVpcLinkResponseSchema,
  DeploymentSchema,
  DeploymentStatusSchema,
  DomainNameSchema,
  DomainNameConfigurationSchema,
  DomainNameConfigurationsSchema,
  DomainNameStatusSchema,
  EndpointTypeSchema,
  GetApiMappingResponseSchema,
  GetApiMappingsResponseSchema,
  GetApiResponseSchema,
  GetApisResponseSchema,
  GetAuthorizerResponseSchema,
  GetAuthorizersResponseSchema,
  GetDeploymentResponseSchema,
  GetDeploymentsResponseSchema,
  GetDomainNameResponseSchema,
  GetDomainNamesResponseSchema,
  GetIntegrationResponseResponseSchema,
  GetIntegrationResponsesResponseSchema,
  GetIntegrationResultSchema,
  GetIntegrationsResponseSchema,
  GetModelResponseSchema,
  GetModelTemplateResponseSchema,
  GetModelsResponseSchema,
  GetRouteResponseResponseSchema,
  GetRouteResponsesResponseSchema,
  GetRouteResultSchema,
  GetRoutesResponseSchema,
  GetStageResponseSchema,
  GetStagesResponseSchema,
  GetTagsResponseSchema,
  GetVpcLinkResponseSchema,
  GetVpcLinksResponseSchema,
  IdSchema,
  IdentitySourceListSchema,
  ImportApiResponseSchema,
  IntegerWithLengthBetween0And3600Schema,
  IntegerWithLengthBetween50And30000Schema,
  IntegerWithLengthBetweenMinus1And86400Schema,
  IntegrationSchema,
  IntegrationParametersSchema,
  IntegrationResponseSchema,
  IntegrationTypeSchema,
  JWTConfigurationSchema,
  LoggingLevelSchema,
  ModelSchema,
  MutualTlsAuthenticationSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  ParameterConstraintsSchema,
  PassthroughBehaviorSchema,
  ProtocolTypeSchema,
  ReimportApiResponseSchema,
  ResponseParametersSchema,
  RouteSchema,
  RouteModelsSchema,
  RouteParametersSchema,
  RouteResponseSchema,
  RouteSettingsSchema,
  RouteSettingsMapSchema,
  SecurityGroupIdListSchema,
  SecurityPolicySchema,
  SelectionExpressionSchema,
  SelectionKeySchema,
  StageSchema,
  StageVariablesMapSchema,
  StringWithLengthBetween0And1024Schema,
  StringWithLengthBetween0And2048Schema,
  StringWithLengthBetween0And32KSchema,
  StringWithLengthBetween1And1024Schema,
  StringWithLengthBetween1And128Schema,
  StringWithLengthBetween1And1600Schema,
  StringWithLengthBetween1And256Schema,
  StringWithLengthBetween1And512Schema,
  StringWithLengthBetween1And64Schema,
  SubnetIdListSchema,
  TagResourceResponseSchema,
  TagsSchema,
  TemplateMapSchema,
  TlsConfigSchema,
  TooManyRequestsExceptionSchema,
  UpdateApiMappingResponseSchema,
  UpdateApiResponseSchema,
  UpdateAuthorizerResponseSchema,
  UpdateDeploymentResponseSchema,
  UpdateDomainNameResponseSchema,
  UpdateIntegrationResponseResponseSchema,
  UpdateIntegrationResultSchema,
  UpdateModelResponseSchema,
  UpdateRouteResponseResponseSchema,
  UpdateRouteResultSchema,
  UpdateStageResponseSchema,
  UpdateVpcLinkResponseSchema,
  UriWithLengthBetween1And2048Schema,
  VpcLinkSchema,
  VpcLinkStatusSchema,
  VpcLinkVersionSchema,
  BooleanSchema,
  DoubleSchema,
  IntegerSchema,
  ListOfApiSchema,
  ListOfApiMappingSchema,
  ListOfAuthorizerSchema,
  ListOfDeploymentSchema,
  ListOfDomainNameSchema,
  ListOfIntegrationSchema,
  ListOfIntegrationResponseSchema,
  ListOfModelSchema,
  ListOfRouteSchema,
  ListOfRouteResponseSchema,
  ListOfStageSchema,
  ListOfVpcLinkSchema,
  ListOfStringSchema,
  StringSchema,
  TimestampIso8601Schema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessLogSettings: AccessLogSettingsSchema,
    Api: ApiSchema,
    ApiMapping: ApiMappingSchema,
    Arn: ArnSchema,
    AuthorizationScopes: AuthorizationScopesSchema,
    AuthorizationType: AuthorizationTypeSchema,
    Authorizer: AuthorizerSchema,
    AuthorizerType: AuthorizerTypeSchema,
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    ConnectionType: ConnectionTypeSchema,
    ContentHandlingStrategy: ContentHandlingStrategySchema,
    Cors: CorsSchema,
    CorsHeaderList: CorsHeaderListSchema,
    CorsMethodList: CorsMethodListSchema,
    CorsOriginList: CorsOriginListSchema,
    CreateApiMappingResponse: CreateApiMappingResponseSchema,
    CreateApiResponse: CreateApiResponseSchema,
    CreateAuthorizerResponse: CreateAuthorizerResponseSchema,
    CreateDeploymentResponse: CreateDeploymentResponseSchema,
    CreateDomainNameResponse: CreateDomainNameResponseSchema,
    CreateIntegrationResponseResponse: CreateIntegrationResponseResponseSchema,
    CreateIntegrationResult: CreateIntegrationResultSchema,
    CreateModelResponse: CreateModelResponseSchema,
    CreateRouteResponseResponse: CreateRouteResponseResponseSchema,
    CreateRouteResult: CreateRouteResultSchema,
    CreateStageResponse: CreateStageResponseSchema,
    CreateVpcLinkResponse: CreateVpcLinkResponseSchema,
    DeleteVpcLinkResponse: DeleteVpcLinkResponseSchema,
    Deployment: DeploymentSchema,
    DeploymentStatus: DeploymentStatusSchema,
    DomainName: DomainNameSchema,
    DomainNameConfiguration: DomainNameConfigurationSchema,
    DomainNameConfigurations: DomainNameConfigurationsSchema,
    DomainNameStatus: DomainNameStatusSchema,
    EndpointType: EndpointTypeSchema,
    GetApiMappingResponse: GetApiMappingResponseSchema,
    GetApiMappingsResponse: GetApiMappingsResponseSchema,
    GetApiResponse: GetApiResponseSchema,
    GetApisResponse: GetApisResponseSchema,
    GetAuthorizerResponse: GetAuthorizerResponseSchema,
    GetAuthorizersResponse: GetAuthorizersResponseSchema,
    GetDeploymentResponse: GetDeploymentResponseSchema,
    GetDeploymentsResponse: GetDeploymentsResponseSchema,
    GetDomainNameResponse: GetDomainNameResponseSchema,
    GetDomainNamesResponse: GetDomainNamesResponseSchema,
    GetIntegrationResponseResponse: GetIntegrationResponseResponseSchema,
    GetIntegrationResponsesResponse: GetIntegrationResponsesResponseSchema,
    GetIntegrationResult: GetIntegrationResultSchema,
    GetIntegrationsResponse: GetIntegrationsResponseSchema,
    GetModelResponse: GetModelResponseSchema,
    GetModelTemplateResponse: GetModelTemplateResponseSchema,
    GetModelsResponse: GetModelsResponseSchema,
    GetRouteResponseResponse: GetRouteResponseResponseSchema,
    GetRouteResponsesResponse: GetRouteResponsesResponseSchema,
    GetRouteResult: GetRouteResultSchema,
    GetRoutesResponse: GetRoutesResponseSchema,
    GetStageResponse: GetStageResponseSchema,
    GetStagesResponse: GetStagesResponseSchema,
    GetTagsResponse: GetTagsResponseSchema,
    GetVpcLinkResponse: GetVpcLinkResponseSchema,
    GetVpcLinksResponse: GetVpcLinksResponseSchema,
    Id: IdSchema,
    IdentitySourceList: IdentitySourceListSchema,
    ImportApiResponse: ImportApiResponseSchema,
    IntegerWithLengthBetween0And3600: IntegerWithLengthBetween0And3600Schema,
    IntegerWithLengthBetween50And30000: IntegerWithLengthBetween50And30000Schema,
    IntegerWithLengthBetweenMinus1And86400: IntegerWithLengthBetweenMinus1And86400Schema,
    Integration: IntegrationSchema,
    IntegrationParameters: IntegrationParametersSchema,
    IntegrationResponse: IntegrationResponseSchema,
    IntegrationType: IntegrationTypeSchema,
    JWTConfiguration: JWTConfigurationSchema,
    LoggingLevel: LoggingLevelSchema,
    Model: ModelSchema,
    MutualTlsAuthentication: MutualTlsAuthenticationSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    ParameterConstraints: ParameterConstraintsSchema,
    PassthroughBehavior: PassthroughBehaviorSchema,
    ProtocolType: ProtocolTypeSchema,
    ReimportApiResponse: ReimportApiResponseSchema,
    ResponseParameters: ResponseParametersSchema,
    Route: RouteSchema,
    RouteModels: RouteModelsSchema,
    RouteParameters: RouteParametersSchema,
    RouteResponse: RouteResponseSchema,
    RouteSettings: RouteSettingsSchema,
    RouteSettingsMap: RouteSettingsMapSchema,
    SecurityGroupIdList: SecurityGroupIdListSchema,
    SecurityPolicy: SecurityPolicySchema,
    SelectionExpression: SelectionExpressionSchema,
    SelectionKey: SelectionKeySchema,
    Stage: StageSchema,
    StageVariablesMap: StageVariablesMapSchema,
    StringWithLengthBetween0And1024: StringWithLengthBetween0And1024Schema,
    StringWithLengthBetween0And2048: StringWithLengthBetween0And2048Schema,
    StringWithLengthBetween0And32K: StringWithLengthBetween0And32KSchema,
    StringWithLengthBetween1And1024: StringWithLengthBetween1And1024Schema,
    StringWithLengthBetween1And128: StringWithLengthBetween1And128Schema,
    StringWithLengthBetween1And1600: StringWithLengthBetween1And1600Schema,
    StringWithLengthBetween1And256: StringWithLengthBetween1And256Schema,
    StringWithLengthBetween1And512: StringWithLengthBetween1And512Schema,
    StringWithLengthBetween1And64: StringWithLengthBetween1And64Schema,
    SubnetIdList: SubnetIdListSchema,
    TagResourceResponse: TagResourceResponseSchema,
    Tags: TagsSchema,
    TemplateMap: TemplateMapSchema,
    TlsConfig: TlsConfigSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateApiMappingResponse: UpdateApiMappingResponseSchema,
    UpdateApiResponse: UpdateApiResponseSchema,
    UpdateAuthorizerResponse: UpdateAuthorizerResponseSchema,
    UpdateDeploymentResponse: UpdateDeploymentResponseSchema,
    UpdateDomainNameResponse: UpdateDomainNameResponseSchema,
    UpdateIntegrationResponseResponse: UpdateIntegrationResponseResponseSchema,
    UpdateIntegrationResult: UpdateIntegrationResultSchema,
    UpdateModelResponse: UpdateModelResponseSchema,
    UpdateRouteResponseResponse: UpdateRouteResponseResponseSchema,
    UpdateRouteResult: UpdateRouteResultSchema,
    UpdateStageResponse: UpdateStageResponseSchema,
    UpdateVpcLinkResponse: UpdateVpcLinkResponseSchema,
    UriWithLengthBetween1And2048: UriWithLengthBetween1And2048Schema,
    VpcLink: VpcLinkSchema,
    VpcLinkStatus: VpcLinkStatusSchema,
    VpcLinkVersion: VpcLinkVersionSchema,
    Boolean: BooleanSchema,
    Double: DoubleSchema,
    Integer: IntegerSchema,
    ListOfApi: ListOfApiSchema,
    ListOfApiMapping: ListOfApiMappingSchema,
    ListOfAuthorizer: ListOfAuthorizerSchema,
    ListOfDeployment: ListOfDeploymentSchema,
    ListOfDomainName: ListOfDomainNameSchema,
    ListOfIntegration: ListOfIntegrationSchema,
    ListOfIntegrationResponse: ListOfIntegrationResponseSchema,
    ListOfModel: ListOfModelSchema,
    ListOfRoute: ListOfRouteSchema,
    ListOfRouteResponse: ListOfRouteResponseSchema,
    ListOfStage: ListOfStageSchema,
    ListOfVpcLink: ListOfVpcLinkSchema,
    ListOfString: ListOfStringSchema,
    String: StringSchema,
    TimestampIso8601: TimestampIso8601Schema,
  })
  .get('/v2/apis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.GetApisQuery,
    headers: V2Model.GetApisHeaders,
    response: {
      200: 'GetApisResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Gets a collection of Api resources.',
      operationId: 'GetApis',
    },
  })
  .put('/v2/apis', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.ImportApiQuery,
    headers: V2Model.ImportApiHeaders,
    body: V2Model.ImportApiBody,
    response: {
      201: 'ImportApiResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Imports an API.', operationId: 'ImportApi' },
  })
  .post('/v2/apis', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateApiHeaders,
    body: V2Model.CreateApiBody,
    response: {
      201: 'CreateApiResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Creates an Api resource.', operationId: 'CreateApi' },
  })
  .get('/v2/domainnames/:domainName/apimappings', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetApiMappingsParams,
    query: V2Model.GetApiMappingsQuery,
    headers: V2Model.GetApiMappingsHeaders,
    response: {
      200: 'GetApiMappingsResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: 'Gets API mappings.', operationId: 'GetApiMappings' },
  })
  .post('/v2/domainnames/:domainName/apimappings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateApiMappingParams,
    headers: V2Model.CreateApiMappingHeaders,
    body: V2Model.CreateApiMappingBody,
    response: {
      201: 'CreateApiMappingResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Creates an API mapping.', operationId: 'CreateApiMapping' },
  })
  .get('/v2/apis/:apiId/authorizers', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAuthorizersParams,
    query: V2Model.GetAuthorizersQuery,
    headers: V2Model.GetAuthorizersHeaders,
    response: {
      200: 'GetAuthorizersResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Gets the Authorizers for an API.',
      operationId: 'GetAuthorizers',
    },
  })
  .post('/v2/apis/:apiId/authorizers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateAuthorizerParams,
    headers: V2Model.CreateAuthorizerHeaders,
    body: V2Model.CreateAuthorizerBody,
    response: {
      201: 'CreateAuthorizerResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Creates an Authorizer for an API.',
      operationId: 'CreateAuthorizer',
    },
  })
  .get('/v2/apis/:apiId/deployments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDeploymentsParams,
    query: V2Model.GetDeploymentsQuery,
    headers: V2Model.GetDeploymentsHeaders,
    response: {
      200: 'GetDeploymentsResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Gets the Deployments for an API.',
      operationId: 'GetDeployments',
    },
  })
  .post('/v2/apis/:apiId/deployments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateDeploymentParams,
    headers: V2Model.CreateDeploymentHeaders,
    body: V2Model.CreateDeploymentBody,
    response: {
      201: 'CreateDeploymentResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Creates a Deployment for an API.',
      operationId: 'CreateDeployment',
    },
  })
  .get('/v2/domainnames', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.GetDomainNamesQuery,
    headers: V2Model.GetDomainNamesHeaders,
    response: {
      200: 'GetDomainNamesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Gets the domain names for an AWS account.',
      operationId: 'GetDomainNames',
    },
  })
  .post('/v2/domainnames', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateDomainNameHeaders,
    body: V2Model.CreateDomainNameBody,
    response: {
      201: 'CreateDomainNameResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
      484: 'AccessDeniedException',
    },
    detail: { tags: [], description: 'Creates a domain name.', operationId: 'CreateDomainName' },
  })
  .get('/v2/apis/:apiId/integrations', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetIntegrationsParams,
    query: V2Model.GetIntegrationsQuery,
    headers: V2Model.GetIntegrationsHeaders,
    response: {
      200: 'GetIntegrationsResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Gets the Integrations for an API.',
      operationId: 'GetIntegrations',
    },
  })
  .post('/v2/apis/:apiId/integrations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateIntegrationParams,
    headers: V2Model.CreateIntegrationHeaders,
    body: V2Model.CreateIntegrationBody,
    response: {
      201: 'CreateIntegrationResult',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Creates an Integration.', operationId: 'CreateIntegration' },
  })
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetIntegrationResponsesParams,
      query: V2Model.GetIntegrationResponsesQuery,
      headers: V2Model.GetIntegrationResponsesHeaders,
      response: {
        200: 'GetIntegrationResponsesResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
      },
      detail: {
        tags: [],
        description: 'Gets the IntegrationResponses for an Integration.',
        operationId: 'GetIntegrationResponses',
      },
    },
  )
  .post(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.CreateIntegrationResponseParams,
      headers: V2Model.CreateIntegrationResponseHeaders,
      body: V2Model.CreateIntegrationResponseBody,
      response: {
        201: 'CreateIntegrationResponseResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
        483: 'ConflictException',
      },
      detail: {
        tags: [],
        description: 'Creates an IntegrationResponses.',
        operationId: 'CreateIntegrationResponse',
      },
    },
  )
  .get('/v2/apis/:apiId/models', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetModelsParams,
    query: V2Model.GetModelsQuery,
    headers: V2Model.GetModelsHeaders,
    response: {
      200: 'GetModelsResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: 'Gets the Models for an API.', operationId: 'GetModels' },
  })
  .post('/v2/apis/:apiId/models', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateModelParams,
    headers: V2Model.CreateModelHeaders,
    body: V2Model.CreateModelBody,
    response: {
      201: 'CreateModelResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Creates a Model for an API.', operationId: 'CreateModel' },
  })
  .get('/v2/apis/:apiId/routes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetRoutesParams,
    query: V2Model.GetRoutesQuery,
    headers: V2Model.GetRoutesHeaders,
    response: {
      200: 'GetRoutesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: 'Gets the Routes for an API.', operationId: 'GetRoutes' },
  })
  .post('/v2/apis/:apiId/routes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateRouteParams,
    headers: V2Model.CreateRouteHeaders,
    body: V2Model.CreateRouteBody,
    response: {
      201: 'CreateRouteResult',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Creates a Route for an API.', operationId: 'CreateRoute' },
  })
  .get('/v2/apis/:apiId/routes/:routeId/routeresponses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetRouteResponsesParams,
    query: V2Model.GetRouteResponsesQuery,
    headers: V2Model.GetRouteResponsesHeaders,
    response: {
      200: 'GetRouteResponsesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Gets the RouteResponses for a Route.',
      operationId: 'GetRouteResponses',
    },
  })
  .post('/v2/apis/:apiId/routes/:routeId/routeresponses', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateRouteResponseParams,
    headers: V2Model.CreateRouteResponseHeaders,
    body: V2Model.CreateRouteResponseBody,
    response: {
      201: 'CreateRouteResponseResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Creates a RouteResponse for a Route.',
      operationId: 'CreateRouteResponse',
    },
  })
  .get('/v2/apis/:apiId/stages', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetStagesParams,
    query: V2Model.GetStagesQuery,
    headers: V2Model.GetStagesHeaders,
    response: {
      200: 'GetStagesResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: 'Gets the Stages for an API.', operationId: 'GetStages' },
  })
  .post('/v2/apis/:apiId/stages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CreateStageParams,
    headers: V2Model.CreateStageHeaders,
    body: V2Model.CreateStageBody,
    response: {
      201: 'CreateStageResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Creates a Stage for an API.', operationId: 'CreateStage' },
  })
  .get('/v2/vpclinks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.GetVpcLinksQuery,
    headers: V2Model.GetVpcLinksHeaders,
    response: {
      200: 'GetVpcLinksResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets a collection of VPC links.',
      operationId: 'GetVpcLinks',
    },
  })
  .post('/v2/vpclinks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CreateVpcLinkHeaders,
    body: V2Model.CreateVpcLinkBody,
    response: {
      201: 'CreateVpcLinkResponse',
      480: 'BadRequestException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Creates a VPC link.', operationId: 'CreateVpcLink' },
  })
  .delete('/v2/apis/:apiId/stages/:stageName/accesslogsettings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteAccessLogSettingsParams,
    headers: V2Model.DeleteAccessLogSettingsHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: {
      tags: [],
      description:
        'Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its AccessLogSettings.',
      operationId: 'DeleteAccessLogSettings',
    },
  })
  .get('/v2/apis/:apiId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetApiParams,
    headers: V2Model.GetApiHeaders,
    response: { 200: 'GetApiResponse', 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Gets an Api resource.', operationId: 'GetApi' },
  })
  .put('/v2/apis/:apiId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.ReimportApiParams,
    query: V2Model.ReimportApiQuery,
    headers: V2Model.ReimportApiHeaders,
    body: V2Model.ReimportApiBody,
    response: {
      201: 'ReimportApiResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Puts an Api resource.', operationId: 'ReimportApi' },
  })
  .delete('/v2/apis/:apiId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteApiParams,
    headers: V2Model.DeleteApiHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes an Api resource.', operationId: 'DeleteApi' },
  })
  .patch('/v2/apis/:apiId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateApiParams,
    headers: V2Model.UpdateApiHeaders,
    body: V2Model.UpdateApiBody,
    response: {
      200: 'UpdateApiResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates an Api resource.', operationId: 'UpdateApi' },
  })
  .get('/v2/domainnames/:domainName/apimappings/:apiMappingId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetApiMappingParams,
    headers: V2Model.GetApiMappingHeaders,
    response: {
      200: 'GetApiMappingResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: 'Gets an API mapping.', operationId: 'GetApiMapping' },
  })
  .delete('/v2/domainnames/:domainName/apimappings/:apiMappingId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteApiMappingParams,
    headers: V2Model.DeleteApiMappingHeaders,
    response: {
      204: t.Void(),
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: 'Deletes an API mapping.', operationId: 'DeleteApiMapping' },
  })
  .patch(
    '/v2/domainnames/:domainName/apimappings/:apiMappingId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.UpdateApiMappingParams,
      headers: V2Model.UpdateApiMappingHeaders,
      body: V2Model.UpdateApiMappingBody,
      response: {
        200: 'UpdateApiMappingResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
        483: 'ConflictException',
      },
      detail: { tags: [], description: 'The API mapping.', operationId: 'UpdateApiMapping' },
    },
  )
  .get('/v2/apis/:apiId/authorizers/:authorizerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetAuthorizerParams,
    headers: V2Model.GetAuthorizerHeaders,
    response: {
      200: 'GetAuthorizerResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets an Authorizer.', operationId: 'GetAuthorizer' },
  })
  .delete('/v2/apis/:apiId/authorizers/:authorizerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteAuthorizerParams,
    headers: V2Model.DeleteAuthorizerHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes an Authorizer.', operationId: 'DeleteAuthorizer' },
  })
  .patch('/v2/apis/:apiId/authorizers/:authorizerId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateAuthorizerParams,
    headers: V2Model.UpdateAuthorizerHeaders,
    body: V2Model.UpdateAuthorizerBody,
    response: {
      200: 'UpdateAuthorizerResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates an Authorizer.', operationId: 'UpdateAuthorizer' },
  })
  .delete('/v2/apis/:apiId/cors', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteCorsConfigurationParams,
    headers: V2Model.DeleteCorsConfigurationHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: {
      tags: [],
      description: 'Deletes a CORS configuration.',
      operationId: 'DeleteCorsConfiguration',
    },
  })
  .get('/v2/apis/:apiId/deployments/:deploymentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDeploymentParams,
    headers: V2Model.GetDeploymentHeaders,
    response: {
      200: 'GetDeploymentResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets a Deployment.', operationId: 'GetDeployment' },
  })
  .delete('/v2/apis/:apiId/deployments/:deploymentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteDeploymentParams,
    headers: V2Model.DeleteDeploymentHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes a Deployment.', operationId: 'DeleteDeployment' },
  })
  .patch('/v2/apis/:apiId/deployments/:deploymentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateDeploymentParams,
    headers: V2Model.UpdateDeploymentHeaders,
    body: V2Model.UpdateDeploymentBody,
    response: {
      200: 'UpdateDeploymentResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates a Deployment.', operationId: 'UpdateDeployment' },
  })
  .get('/v2/domainnames/:domainName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetDomainNameParams,
    headers: V2Model.GetDomainNameHeaders,
    response: {
      200: 'GetDomainNameResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets a domain name.', operationId: 'GetDomainName' },
  })
  .delete('/v2/domainnames/:domainName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteDomainNameParams,
    headers: V2Model.DeleteDomainNameHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes a domain name.', operationId: 'DeleteDomainName' },
  })
  .patch('/v2/domainnames/:domainName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateDomainNameParams,
    headers: V2Model.UpdateDomainNameHeaders,
    body: V2Model.UpdateDomainNameBody,
    response: {
      200: 'UpdateDomainNameResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates a domain name.', operationId: 'UpdateDomainName' },
  })
  .get('/v2/apis/:apiId/integrations/:integrationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetIntegrationParams,
    headers: V2Model.GetIntegrationHeaders,
    response: {
      200: 'GetIntegrationResult',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets an Integration.', operationId: 'GetIntegration' },
  })
  .delete('/v2/apis/:apiId/integrations/:integrationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteIntegrationParams,
    headers: V2Model.DeleteIntegrationHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes an Integration.', operationId: 'DeleteIntegration' },
  })
  .patch('/v2/apis/:apiId/integrations/:integrationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateIntegrationParams,
    headers: V2Model.UpdateIntegrationHeaders,
    body: V2Model.UpdateIntegrationBody,
    response: {
      200: 'UpdateIntegrationResult',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates an Integration.', operationId: 'UpdateIntegration' },
  })
  .get(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetIntegrationResponseParams,
      headers: V2Model.GetIntegrationResponseHeaders,
      response: {
        200: 'GetIntegrationResponseResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Gets an IntegrationResponses.',
        operationId: 'GetIntegrationResponse',
      },
    },
  )
  .delete(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteIntegrationResponseParams,
      headers: V2Model.DeleteIntegrationResponseHeaders,
      response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
      detail: {
        tags: [],
        description: 'Deletes an IntegrationResponses.',
        operationId: 'DeleteIntegrationResponse',
      },
    },
  )
  .patch(
    '/v2/apis/:apiId/integrations/:integrationId/integrationresponses/:integrationResponseId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.UpdateIntegrationResponseParams,
      headers: V2Model.UpdateIntegrationResponseHeaders,
      body: V2Model.UpdateIntegrationResponseBody,
      response: {
        200: 'UpdateIntegrationResponseResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
        483: 'ConflictException',
      },
      detail: {
        tags: [],
        description: 'Updates an IntegrationResponses.',
        operationId: 'UpdateIntegrationResponse',
      },
    },
  )
  .get('/v2/apis/:apiId/models/:modelId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetModelParams,
    headers: V2Model.GetModelHeaders,
    response: {
      200: 'GetModelResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets a Model.', operationId: 'GetModel' },
  })
  .delete('/v2/apis/:apiId/models/:modelId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteModelParams,
    headers: V2Model.DeleteModelHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes a Model.', operationId: 'DeleteModel' },
  })
  .patch('/v2/apis/:apiId/models/:modelId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateModelParams,
    headers: V2Model.UpdateModelHeaders,
    body: V2Model.UpdateModelBody,
    response: {
      200: 'UpdateModelResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates a Model.', operationId: 'UpdateModel' },
  })
  .get('/v2/apis/:apiId/routes/:routeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetRouteParams,
    headers: V2Model.GetRouteHeaders,
    response: { 200: 'GetRouteResult', 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Gets a Route.', operationId: 'GetRoute' },
  })
  .delete('/v2/apis/:apiId/routes/:routeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteRouteParams,
    headers: V2Model.DeleteRouteHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes a Route.', operationId: 'DeleteRoute' },
  })
  .patch('/v2/apis/:apiId/routes/:routeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateRouteParams,
    headers: V2Model.UpdateRouteHeaders,
    body: V2Model.UpdateRouteBody,
    response: {
      200: 'UpdateRouteResult',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates a Route.', operationId: 'UpdateRoute' },
  })
  .delete(
    '/v2/apis/:apiId/routes/:routeId/requestparameters/:requestParameterKey',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteRouteRequestParameterParams,
      headers: V2Model.DeleteRouteRequestParameterHeaders,
      response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
      detail: {
        tags: [],
        description: 'Deletes a route request parameter.',
        operationId: 'DeleteRouteRequestParameter',
      },
    },
  )
  .get(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.GetRouteResponseParams,
      headers: V2Model.GetRouteResponseHeaders,
      response: {
        200: 'GetRouteResponseResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
      },
      detail: { tags: [], description: 'Gets a RouteResponse.', operationId: 'GetRouteResponse' },
    },
  )
  .delete(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteRouteResponseParams,
      headers: V2Model.DeleteRouteResponseHeaders,
      response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
      detail: {
        tags: [],
        description: 'Deletes a RouteResponse.',
        operationId: 'DeleteRouteResponse',
      },
    },
  )
  .patch(
    '/v2/apis/:apiId/routes/:routeId/routeresponses/:routeResponseId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.UpdateRouteResponseParams,
      headers: V2Model.UpdateRouteResponseHeaders,
      body: V2Model.UpdateRouteResponseBody,
      response: {
        200: 'UpdateRouteResponseResponse',
        480: 'NotFoundException',
        481: 'TooManyRequestsException',
        482: 'BadRequestException',
        483: 'ConflictException',
      },
      detail: {
        tags: [],
        description: 'Updates a RouteResponse.',
        operationId: 'UpdateRouteResponse',
      },
    },
  )
  .delete(
    '/v2/apis/:apiId/stages/:stageName/routesettings/:routeKey',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.DeleteRouteSettingsParams,
      headers: V2Model.DeleteRouteSettingsHeaders,
      response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
      detail: {
        tags: [],
        description: 'Deletes the RouteSettings for a stage.',
        operationId: 'DeleteRouteSettings',
      },
    },
  )
  .get('/v2/apis/:apiId/stages/:stageName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetStageParams,
    headers: V2Model.GetStageHeaders,
    response: {
      200: 'GetStageResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets a Stage.', operationId: 'GetStage' },
  })
  .delete('/v2/apis/:apiId/stages/:stageName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteStageParams,
    headers: V2Model.DeleteStageHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: { tags: [], description: 'Deletes a Stage.', operationId: 'DeleteStage' },
  })
  .patch('/v2/apis/:apiId/stages/:stageName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateStageParams,
    headers: V2Model.UpdateStageHeaders,
    body: V2Model.UpdateStageBody,
    response: {
      200: 'UpdateStageResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates a Stage.', operationId: 'UpdateStage' },
  })
  .get('/v2/vpclinks/:vpcLinkId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetVpcLinkParams,
    headers: V2Model.GetVpcLinkHeaders,
    response: {
      200: 'GetVpcLinkResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets a VPC link.', operationId: 'GetVpcLink' },
  })
  .delete('/v2/vpclinks/:vpcLinkId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.DeleteVpcLinkParams,
    headers: V2Model.DeleteVpcLinkHeaders,
    response: {
      202: 'DeleteVpcLinkResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Deletes a VPC link.', operationId: 'DeleteVpcLink' },
  })
  .patch('/v2/vpclinks/:vpcLinkId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.UpdateVpcLinkParams,
    headers: V2Model.UpdateVpcLinkHeaders,
    body: V2Model.UpdateVpcLinkBody,
    response: {
      200: 'UpdateVpcLinkResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
    },
    detail: { tags: [], description: 'Updates a VPC link.', operationId: 'UpdateVpcLink' },
  })
  .delete('/v2/apis/:apiId/stages/:stageName/cache/authorizers', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.ResetAuthorizersCacheParams,
    headers: V2Model.ResetAuthorizersCacheHeaders,
    response: { 204: t.Void(), 480: 'NotFoundException', 481: 'TooManyRequestsException' },
    detail: {
      tags: [],
      description: 'Resets all authorizer cache entries on a stage. Supported only for HTTP APIs.',
      operationId: 'ResetAuthorizersCache',
    },
  })
  .get('/v2/apis/:apiId/models/:modelId/template', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetModelTemplateParams,
    headers: V2Model.GetModelTemplateHeaders,
    response: {
      200: 'GetModelTemplateResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets a model template.', operationId: 'GetModelTemplate' },
  })
  .get('/v2/tags/:resource-arn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.GetTagsParams,
    headers: V2Model.GetTagsHeaders,
    response: {
      200: 'GetTagsResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Gets a collection of Tag resources.',
      operationId: 'GetTags',
    },
  })
  .post('/v2/tags/:resource-arn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.TagResourceParams,
    headers: V2Model.TagResourceHeaders,
    body: V2Model.TagResourceBody,
    response: {
      201: 'TagResourceResponse',
      480: 'NotFoundException',
      481: 'TooManyRequestsException',
      482: 'BadRequestException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Creates a new Tag resource to represent a tag.',
      operationId: 'TagResource',
    },
  })
