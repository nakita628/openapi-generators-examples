import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  Alpha2CountryCodeSchema,
  AreaCodeSchema,
  BadRequestExceptionSchema,
  BooleanSchema,
  CallingRegionSchema,
  CallingRegionListSchema,
  CapabilitySchema,
  CapabilityListSchema,
  ConflictExceptionSchema,
  CountrySchema,
  CpsLimitSchema,
  CreateProxySessionResponseSchema,
  CreateVoiceConnectorResponseSchema,
  CredentialSchema,
  DNISEmergencyCallingConfigurationSchema,
  DNISEmergencyCallingConfigurationListSchema,
  DataRetentionInHoursSchema,
  E164PhoneNumberSchema,
  EmergencyCallingConfigurationSchema,
  ForbiddenExceptionSchema,
  GeoMatchLevelSchema,
  GeoMatchParamsSchema,
  GetProxySessionResponseSchema,
  GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  GetVoiceConnectorLoggingConfigurationResponseSchema,
  GetVoiceConnectorOriginationResponseSchema,
  GetVoiceConnectorProxyResponseSchema,
  GetVoiceConnectorResponseSchema,
  GetVoiceConnectorStreamingConfigurationResponseSchema,
  GetVoiceConnectorTerminationHealthResponseSchema,
  GetVoiceConnectorTerminationResponseSchema,
  IntegerSchema,
  Iso8601TimestampSchema,
  ListProxySessionsResponseSchema,
  ListVoiceConnectorTerminationCredentialsResponseSchema,
  ListVoiceConnectorsResponseSchema,
  LoggingConfigurationSchema,
  NextTokenStringSchema,
  NonEmptyStringSchema,
  NonEmptyString128Schema,
  NotFoundExceptionSchema,
  NotificationTargetSchema,
  NumberSelectionBehaviorSchema,
  OriginationSchema,
  OriginationRouteSchema,
  OriginationRouteListSchema,
  OriginationRoutePrioritySchema,
  OriginationRouteProtocolSchema,
  OriginationRouteWeightSchema,
  ParticipantSchema,
  ParticipantsSchema,
  PortSchema,
  PositiveIntegerSchema,
  ProxySchema,
  ProxySessionSchema,
  ProxySessionStatusSchema,
  ProxySessionsSchema,
  PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  PutVoiceConnectorLoggingConfigurationResponseSchema,
  PutVoiceConnectorOriginationResponseSchema,
  PutVoiceConnectorProxyResponseSchema,
  PutVoiceConnectorStreamingConfigurationResponseSchema,
  PutVoiceConnectorTerminationResponseSchema,
  ResourceLimitExceededExceptionSchema,
  SensitiveStringSchema,
  SensitiveStringListSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StreamingConfigurationSchema,
  StreamingNotificationTargetSchema,
  StreamingNotificationTargetListSchema,
  StringSchema,
  String128Schema,
  StringListSchema,
  TerminationSchema,
  TerminationHealthSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
  UpdateProxySessionResponseSchema,
  UpdateVoiceConnectorResponseSchema,
  VoiceConnectorSchema,
  VoiceConnectorAwsRegionSchema,
  VoiceConnectorListSchema,
  VoiceConnectorNameSchema,
} from '../../components/schemas'
import { VoiceConnectorsModel } from './model'

export const voiceConnectors = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Alpha2CountryCode: Alpha2CountryCodeSchema,
    AreaCode: AreaCodeSchema,
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    CallingRegion: CallingRegionSchema,
    CallingRegionList: CallingRegionListSchema,
    Capability: CapabilitySchema,
    CapabilityList: CapabilityListSchema,
    ConflictException: ConflictExceptionSchema,
    Country: CountrySchema,
    CpsLimit: CpsLimitSchema,
    CreateProxySessionResponse: CreateProxySessionResponseSchema,
    CreateVoiceConnectorResponse: CreateVoiceConnectorResponseSchema,
    Credential: CredentialSchema,
    DNISEmergencyCallingConfiguration: DNISEmergencyCallingConfigurationSchema,
    DNISEmergencyCallingConfigurationList: DNISEmergencyCallingConfigurationListSchema,
    DataRetentionInHours: DataRetentionInHoursSchema,
    E164PhoneNumber: E164PhoneNumberSchema,
    EmergencyCallingConfiguration: EmergencyCallingConfigurationSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GeoMatchLevel: GeoMatchLevelSchema,
    GeoMatchParams: GeoMatchParamsSchema,
    GetProxySessionResponse: GetProxySessionResponseSchema,
    GetVoiceConnectorEmergencyCallingConfigurationResponse:
      GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
    GetVoiceConnectorLoggingConfigurationResponse:
      GetVoiceConnectorLoggingConfigurationResponseSchema,
    GetVoiceConnectorOriginationResponse: GetVoiceConnectorOriginationResponseSchema,
    GetVoiceConnectorProxyResponse: GetVoiceConnectorProxyResponseSchema,
    GetVoiceConnectorResponse: GetVoiceConnectorResponseSchema,
    GetVoiceConnectorStreamingConfigurationResponse:
      GetVoiceConnectorStreamingConfigurationResponseSchema,
    GetVoiceConnectorTerminationHealthResponse: GetVoiceConnectorTerminationHealthResponseSchema,
    GetVoiceConnectorTerminationResponse: GetVoiceConnectorTerminationResponseSchema,
    Integer: IntegerSchema,
    Iso8601Timestamp: Iso8601TimestampSchema,
    ListProxySessionsResponse: ListProxySessionsResponseSchema,
    ListVoiceConnectorTerminationCredentialsResponse:
      ListVoiceConnectorTerminationCredentialsResponseSchema,
    ListVoiceConnectorsResponse: ListVoiceConnectorsResponseSchema,
    LoggingConfiguration: LoggingConfigurationSchema,
    NextTokenString: NextTokenStringSchema,
    NonEmptyString: NonEmptyStringSchema,
    NonEmptyString128: NonEmptyString128Schema,
    NotFoundException: NotFoundExceptionSchema,
    NotificationTarget: NotificationTargetSchema,
    NumberSelectionBehavior: NumberSelectionBehaviorSchema,
    Origination: OriginationSchema,
    OriginationRoute: OriginationRouteSchema,
    OriginationRouteList: OriginationRouteListSchema,
    OriginationRoutePriority: OriginationRoutePrioritySchema,
    OriginationRouteProtocol: OriginationRouteProtocolSchema,
    OriginationRouteWeight: OriginationRouteWeightSchema,
    Participant: ParticipantSchema,
    Participants: ParticipantsSchema,
    Port: PortSchema,
    PositiveInteger: PositiveIntegerSchema,
    Proxy: ProxySchema,
    ProxySession: ProxySessionSchema,
    ProxySessionStatus: ProxySessionStatusSchema,
    ProxySessions: ProxySessionsSchema,
    PutVoiceConnectorEmergencyCallingConfigurationResponse:
      PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
    PutVoiceConnectorLoggingConfigurationResponse:
      PutVoiceConnectorLoggingConfigurationResponseSchema,
    PutVoiceConnectorOriginationResponse: PutVoiceConnectorOriginationResponseSchema,
    PutVoiceConnectorProxyResponse: PutVoiceConnectorProxyResponseSchema,
    PutVoiceConnectorStreamingConfigurationResponse:
      PutVoiceConnectorStreamingConfigurationResponseSchema,
    PutVoiceConnectorTerminationResponse: PutVoiceConnectorTerminationResponseSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    SensitiveString: SensitiveStringSchema,
    SensitiveStringList: SensitiveStringListSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StreamingConfiguration: StreamingConfigurationSchema,
    StreamingNotificationTarget: StreamingNotificationTargetSchema,
    StreamingNotificationTargetList: StreamingNotificationTargetListSchema,
    String: StringSchema,
    String128: String128Schema,
    StringList: StringListSchema,
    Termination: TerminationSchema,
    TerminationHealth: TerminationHealthSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
    UpdateProxySessionResponse: UpdateProxySessionResponseSchema,
    UpdateVoiceConnectorResponse: UpdateVoiceConnectorResponseSchema,
    VoiceConnector: VoiceConnectorSchema,
    VoiceConnectorAwsRegion: VoiceConnectorAwsRegionSchema,
    VoiceConnectorList: VoiceConnectorListSchema,
    VoiceConnectorName: VoiceConnectorNameSchema,
  })
  .get('/voice-connectors/:voiceConnectorId/proxy-sessions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.ListProxySessionsParams,
    query: VoiceConnectorsModel.ListProxySessionsQuery,
    headers: VoiceConnectorsModel.ListProxySessionsHeaders,
    response: {
      200: 'ListProxySessionsResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'Lists the proxy sessions for the specified Amazon Chime Voice Connector.',
      operationId: 'ListProxySessions',
    },
  })
  .post('/voice-connectors/:voiceConnectorId/proxy-sessions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.CreateProxySessionParams,
    headers: VoiceConnectorsModel.CreateProxySessionHeaders,
    body: VoiceConnectorsModel.CreateProxySessionBody,
    response: {
      201: 'CreateProxySessionResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Creates a proxy session on the specified Amazon Chime Voice Connector for the specified participant phone numbers.',
      operationId: 'CreateProxySession',
    },
  })
  .get('/voice-connectors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VoiceConnectorsModel.ListVoiceConnectorsQuery,
    headers: VoiceConnectorsModel.ListVoiceConnectorsHeaders,
    response: {
      200: 'ListVoiceConnectorsResponse',
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: "Lists the Amazon Chime Voice Connectors for the administrator's AWS account.",
      operationId: 'ListVoiceConnectors',
    },
  })
  .post('/voice-connectors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VoiceConnectorsModel.CreateVoiceConnectorHeaders,
    body: VoiceConnectorsModel.CreateVoiceConnectorBody,
    response: {
      201: 'CreateVoiceConnectorResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'AccessDeniedException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ResourceLimitExceededException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        "<p>Creates an Amazon Chime Voice Connector under the administrator's AWS account. You can choose to create an Amazon Chime Voice Connector in a specific AWS Region.</p> <p> Enabling <a>CreateVoiceConnectorRequest$RequireEncryption</a> configures your Amazon Chime Voice Connector to use TLS transport for SIP signaling and Secure RTP (SRTP) for media. Inbound calls use TLS transport, and unencrypted outbound calls are blocked. </p>",
      operationId: 'CreateVoiceConnector',
    },
  })
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.GetProxySessionParams,
      headers: VoiceConnectorsModel.GetProxySessionHeaders,
      response: {
        200: 'GetProxySessionResponse',
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Gets the specified proxy session details for the specified Amazon Chime Voice Connector.',
        operationId: 'GetProxySession',
      },
    },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.UpdateProxySessionParams,
      headers: VoiceConnectorsModel.UpdateProxySessionHeaders,
      body: VoiceConnectorsModel.UpdateProxySessionBody,
      response: {
        201: 'UpdateProxySessionResponse',
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Updates the specified proxy session details, such as voice or SMS capabilities.',
        operationId: 'UpdateProxySession',
      },
    },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.DeleteProxySessionParams,
      headers: VoiceConnectorsModel.DeleteProxySessionHeaders,
      response: {
        204: t.Void(),
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the specified proxy session from the specified Amazon Chime Voice Connector.',
        operationId: 'DeleteProxySession',
      },
    },
  )
  .get('/voice-connectors/:voiceConnectorId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.GetVoiceConnectorParams,
    headers: VoiceConnectorsModel.GetVoiceConnectorHeaders,
    response: {
      200: 'GetVoiceConnectorResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves details for the specified Amazon Chime Voice Connector, such as timestamps,name, outbound host, and encryption requirements.',
      operationId: 'GetVoiceConnector',
    },
  })
  .put('/voice-connectors/:voiceConnectorId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.UpdateVoiceConnectorParams,
    headers: VoiceConnectorsModel.UpdateVoiceConnectorHeaders,
    body: VoiceConnectorsModel.UpdateVoiceConnectorBody,
    response: {
      200: 'UpdateVoiceConnectorResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'Updates details for the specified Amazon Chime Voice Connector.',
      operationId: 'UpdateVoiceConnector',
    },
  })
  .delete('/voice-connectors/:voiceConnectorId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.DeleteVoiceConnectorParams,
    headers: VoiceConnectorsModel.DeleteVoiceConnectorHeaders,
    response: {
      204: t.Void(),
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ConflictException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified Amazon Chime Voice Connector. Any phone numbers associated with the Amazon Chime Voice Connector must be disassociated from it before it can be deleted.',
      operationId: 'DeleteVoiceConnector',
    },
  })
  .get(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.GetVoiceConnectorEmergencyCallingConfigurationParams,
      headers: VoiceConnectorsModel.GetVoiceConnectorEmergencyCallingConfigurationHeaders,
      response: {
        200: 'GetVoiceConnectorEmergencyCallingConfigurationResponse',
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Gets the emergency calling configuration details for the specified Amazon Chime Voice Connector.',
        operationId: 'GetVoiceConnectorEmergencyCallingConfiguration',
      },
    },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.PutVoiceConnectorEmergencyCallingConfigurationParams,
      headers: VoiceConnectorsModel.PutVoiceConnectorEmergencyCallingConfigurationHeaders,
      body: VoiceConnectorsModel.PutVoiceConnectorEmergencyCallingConfigurationBody,
      response: {
        200: 'PutVoiceConnectorEmergencyCallingConfigurationResponse',
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Puts emergency calling configuration details to the specified Amazon Chime Voice Connector, such as emergency phone numbers and calling countries. Origination and termination settings must be enabled for the Amazon Chime Voice Connector before emergency calling can be configured.',
        operationId: 'PutVoiceConnectorEmergencyCallingConfiguration',
      },
    },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.DeleteVoiceConnectorEmergencyCallingConfigurationParams,
      headers: VoiceConnectorsModel.DeleteVoiceConnectorEmergencyCallingConfigurationHeaders,
      response: {
        204: t.Void(),
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the emergency calling configuration details from the specified Amazon Chime Voice Connector.',
        operationId: 'DeleteVoiceConnectorEmergencyCallingConfiguration',
      },
    },
  )
  .get('/voice-connectors/:voiceConnectorId/origination', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.GetVoiceConnectorOriginationParams,
    headers: VoiceConnectorsModel.GetVoiceConnectorOriginationHeaders,
    response: {
      200: 'GetVoiceConnectorOriginationResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves origination setting details for the specified Amazon Chime Voice Connector.',
      operationId: 'GetVoiceConnectorOrigination',
    },
  })
  .put('/voice-connectors/:voiceConnectorId/origination', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.PutVoiceConnectorOriginationParams,
    headers: VoiceConnectorsModel.PutVoiceConnectorOriginationHeaders,
    body: VoiceConnectorsModel.PutVoiceConnectorOriginationBody,
    response: {
      200: 'PutVoiceConnectorOriginationResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off origination settings.</p> </note>',
      operationId: 'PutVoiceConnectorOrigination',
    },
  })
  .delete('/voice-connectors/:voiceConnectorId/origination', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.DeleteVoiceConnectorOriginationParams,
    headers: VoiceConnectorsModel.DeleteVoiceConnectorOriginationHeaders,
    response: {
      204: t.Void(),
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the origination settings.</p> </note>',
      operationId: 'DeleteVoiceConnectorOrigination',
    },
  })
  .get(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.GetVoiceConnectorProxyParams,
      headers: VoiceConnectorsModel.GetVoiceConnectorProxyHeaders,
      response: {
        200: 'GetVoiceConnectorProxyResponse',
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Gets the proxy configuration details for the specified Amazon Chime Voice Connector.',
        operationId: 'GetVoiceConnectorProxy',
      },
    },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.PutVoiceConnectorProxyParams,
      headers: VoiceConnectorsModel.PutVoiceConnectorProxyHeaders,
      body: VoiceConnectorsModel.PutVoiceConnectorProxyBody,
      response: {
        200: 'PutVoiceConnectorProxyResponse',
        480: 'UnauthorizedClientException',
        481: 'AccessDeniedException',
        482: 'NotFoundException',
        483: 'ForbiddenException',
        484: 'BadRequestException',
        485: 'ThrottledClientException',
        486: 'ServiceUnavailableException',
        487: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Puts the specified proxy configuration to the specified Amazon Chime Voice Connector.',
        operationId: 'PutVoiceConnectorProxy',
      },
    },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.DeleteVoiceConnectorProxyParams,
      headers: VoiceConnectorsModel.DeleteVoiceConnectorProxyHeaders,
      response: {
        204: t.Void(),
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the proxy configuration from the specified Amazon Chime Voice Connector.',
        operationId: 'DeleteVoiceConnectorProxy',
      },
    },
  )
  .get('/voice-connectors/:voiceConnectorId/streaming-configuration', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.GetVoiceConnectorStreamingConfigurationParams,
    headers: VoiceConnectorsModel.GetVoiceConnectorStreamingConfigurationHeaders,
    response: {
      200: 'GetVoiceConnectorStreamingConfigurationResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the streaming configuration details for the specified Amazon Chime Voice Connector. Shows whether media streaming is enabled for sending to Amazon Kinesis. It also shows the retention period, in hours, for the Amazon Kinesis data.',
      operationId: 'GetVoiceConnectorStreamingConfiguration',
    },
  })
  .put(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.PutVoiceConnectorStreamingConfigurationParams,
      headers: VoiceConnectorsModel.PutVoiceConnectorStreamingConfigurationHeaders,
      body: VoiceConnectorsModel.PutVoiceConnectorStreamingConfigurationBody,
      response: {
        200: 'PutVoiceConnectorStreamingConfigurationResponse',
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Adds a streaming configuration for the specified Amazon Chime Voice Connector. The streaming configuration specifies whether media streaming is enabled for sending to Kinesis. It also sets the retention period, in hours, for the Amazon Kinesis data.',
        operationId: 'PutVoiceConnectorStreamingConfiguration',
      },
    },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.DeleteVoiceConnectorStreamingConfigurationParams,
      headers: VoiceConnectorsModel.DeleteVoiceConnectorStreamingConfigurationHeaders,
      response: {
        204: t.Void(),
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the streaming configuration for the specified Amazon Chime Voice Connector.',
        operationId: 'DeleteVoiceConnectorStreamingConfiguration',
      },
    },
  )
  .get('/voice-connectors/:voiceConnectorId/termination', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.GetVoiceConnectorTerminationParams,
    headers: VoiceConnectorsModel.GetVoiceConnectorTerminationHeaders,
    response: {
      200: 'GetVoiceConnectorTerminationResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves termination setting details for the specified Amazon Chime Voice Connector.',
      operationId: 'GetVoiceConnectorTermination',
    },
  })
  .put('/voice-connectors/:voiceConnectorId/termination', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.PutVoiceConnectorTerminationParams,
    headers: VoiceConnectorsModel.PutVoiceConnectorTerminationHeaders,
    body: VoiceConnectorsModel.PutVoiceConnectorTerminationBody,
    response: {
      200: 'PutVoiceConnectorTerminationResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'AccessDeniedException',
      485: 'ThrottledClientException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off termination settings.</p> </note>',
      operationId: 'PutVoiceConnectorTermination',
    },
  })
  .delete('/voice-connectors/:voiceConnectorId/termination', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.DeleteVoiceConnectorTerminationParams,
    headers: VoiceConnectorsModel.DeleteVoiceConnectorTerminationHeaders,
    response: {
      204: t.Void(),
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the termination settings.</p> </note>',
      operationId: 'DeleteVoiceConnectorTermination',
    },
  })
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=delete',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.DeleteVoiceConnectorTerminationCredentialsParams,
      query: VoiceConnectorsModel.DeleteVoiceConnectorTerminationCredentialsQuery,
      headers: VoiceConnectorsModel.DeleteVoiceConnectorTerminationCredentialsHeaders,
      body: VoiceConnectorsModel.DeleteVoiceConnectorTerminationCredentialsBody,
      response: {
        204: t.Void(),
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Deletes the specified SIP credentials used by your equipment to authenticate during call termination.',
        operationId: 'DeleteVoiceConnectorTerminationCredentials',
      },
    },
  )
  .get('/voice-connectors/:voiceConnectorId/logging-configuration', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.GetVoiceConnectorLoggingConfigurationParams,
    headers: VoiceConnectorsModel.GetVoiceConnectorLoggingConfigurationHeaders,
    response: {
      200: 'GetVoiceConnectorLoggingConfigurationResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the logging configuration details for the specified Amazon Chime Voice Connector. Shows whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
      operationId: 'GetVoiceConnectorLoggingConfiguration',
    },
  })
  .put(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.PutVoiceConnectorLoggingConfigurationParams,
      headers: VoiceConnectorsModel.PutVoiceConnectorLoggingConfigurationHeaders,
      body: VoiceConnectorsModel.PutVoiceConnectorLoggingConfigurationBody,
      response: {
        200: 'PutVoiceConnectorLoggingConfigurationResponse',
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Adds a logging configuration for the specified Amazon Chime Voice Connector. The logging configuration specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
        operationId: 'PutVoiceConnectorLoggingConfiguration',
      },
    },
  )
  .get('/voice-connectors/:voiceConnectorId/termination/health', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.GetVoiceConnectorTerminationHealthParams,
    headers: VoiceConnectorsModel.GetVoiceConnectorTerminationHealthHeaders,
    response: {
      200: 'GetVoiceConnectorTerminationHealthResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the last time a SIP <code>OPTIONS</code> ping was received from your SIP infrastructure for the specified Amazon Chime Voice Connector.',
      operationId: 'GetVoiceConnectorTerminationHealth',
    },
  })
  .get('/voice-connectors/:voiceConnectorId/termination/credentials', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VoiceConnectorsModel.ListVoiceConnectorTerminationCredentialsParams,
    headers: VoiceConnectorsModel.ListVoiceConnectorTerminationCredentialsHeaders,
    response: {
      200: 'ListVoiceConnectorTerminationCredentialsResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: 'Lists the SIP credentials for the specified Amazon Chime Voice Connector.',
      operationId: 'ListVoiceConnectorTerminationCredentials',
    },
  })
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=put',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: VoiceConnectorsModel.PutVoiceConnectorTerminationCredentialsParams,
      query: VoiceConnectorsModel.PutVoiceConnectorTerminationCredentialsQuery,
      headers: VoiceConnectorsModel.PutVoiceConnectorTerminationCredentialsHeaders,
      body: VoiceConnectorsModel.PutVoiceConnectorTerminationCredentialsBody,
      response: {
        204: t.Void(),
        480: 'UnauthorizedClientException',
        481: 'NotFoundException',
        482: 'ForbiddenException',
        483: 'BadRequestException',
        484: 'ThrottledClientException',
        485: 'ServiceUnavailableException',
        486: 'ServiceFailureException',
      },
      detail: {
        tags: [],
        description:
          'Adds termination SIP credentials for the specified Amazon Chime Voice Connector.',
        operationId: 'PutVoiceConnectorTerminationCredentials',
      },
    },
  )
