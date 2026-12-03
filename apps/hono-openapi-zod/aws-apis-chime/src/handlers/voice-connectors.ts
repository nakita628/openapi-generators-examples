import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  AssociatePhoneNumbersWithVoiceConnectorResponseSchema,
  E164PhoneNumberSchema,
  ResourceLimitExceededExceptionSchema,
  ConflictExceptionSchema,
  CreateProxySessionResponseSchema,
  CapabilitySchema,
  CountrySchema,
  AreaCodeSchema,
  SensitiveStringSchema,
  CreateVoiceConnectorResponseSchema,
  DisassociatePhoneNumbersFromVoiceConnectorResponseSchema,
  GetProxySessionResponseSchema,
  GetVoiceConnectorResponseSchema,
  GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  GetVoiceConnectorLoggingConfigurationResponseSchema,
  GetVoiceConnectorOriginationResponseSchema,
  GetVoiceConnectorProxyResponseSchema,
  GetVoiceConnectorStreamingConfigurationResponseSchema,
  GetVoiceConnectorTerminationResponseSchema,
  GetVoiceConnectorTerminationHealthResponseSchema,
  ListProxySessionsResponseSchema,
  ListVoiceConnectorTerminationCredentialsResponseSchema,
  ListVoiceConnectorsResponseSchema,
  BooleanSchema,
  PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
  DNISEmergencyCallingConfigurationListSchema,
  PutVoiceConnectorLoggingConfigurationResponseSchema,
  PutVoiceConnectorOriginationResponseSchema,
  OriginationRouteListSchema,
  PutVoiceConnectorProxyResponseSchema,
  PutVoiceConnectorStreamingConfigurationResponseSchema,
  DataRetentionInHoursSchema,
  StreamingNotificationTargetListSchema,
  PutVoiceConnectorTerminationResponseSchema,
  CpsLimitSchema,
  CallingRegionListSchema,
  StringListSchema,
  CredentialSchema,
  UpdateProxySessionResponseSchema,
  UpdateVoiceConnectorResponseSchema,
} from '../components'

export const voiceConnectorsHandler = new Hono()
  .post(
    '/voice-connectors/:voiceConnectorId#operation=associate-phone-numbers',
    describeRoute({
      operationId: 'AssociatePhoneNumbersWithVoiceConnector',
      description: 'Associates phone numbers with the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(AssociatePhoneNumbersWithVoiceConnectorResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator('query', z.object({ operation: z.literal('associate-phone-numbers') })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        E164PhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .meta({ description: 'List of phone numbers, in E.164 format.' }),
        ForceAssociate: z
          .boolean()
          .meta({
            description:
              'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    describeRoute({
      operationId: 'ListProxySessions',
      description: 'Lists the proxy sessions for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListProxySessionsResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'query',
      z.object({
        status: z.enum(['Open', 'InProgress', 'Closed']).exactOptional(),
        'next-token': z.string().max(65535).exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(99),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    describeRoute({
      operationId: 'CreateProxySession',
      description:
        'Creates a proxy session on the specified Amazon Chime Voice Connector for the specified participant phone numbers.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateProxySessionResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ParticipantPhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .length(2)
          .meta({ description: 'The participant phone numbers.' }),
        Name: z
          .string()
          .regex(/^$|^[a-zA-Z0-9 ]{0,30}$/)
          .meta({ description: 'The name of the proxy session.' })
          .exactOptional(),
        ExpiryMinutes: z
          .int()
          .min(1)
          .meta({ description: 'The number of minutes allowed for the proxy session.' })
          .exactOptional(),
        Capabilities: z
          .array(CapabilitySchema)
          .meta({ description: 'The proxy session capabilities.' }),
        NumberSelectionBehavior: z
          .enum(['PreferSticky', 'AvoidSticky'])
          .meta({
            description:
              'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
          })
          .exactOptional(),
        GeoMatchLevel: z
          .enum(['Country', 'AreaCode'])
          .meta({
            description:
              'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
          })
          .exactOptional(),
        GeoMatchParams: z
          .object({
            Country: z
              .intersection(CountrySchema, z.any().meta({ description: 'The country.' }))
              .exactOptional(),
            AreaCode: z
              .intersection(AreaCodeSchema, z.any().meta({ description: 'The area code.' }))
              .exactOptional(),
          })
          .meta({
            description:
              'The country and area code for a proxy phone number in a proxy phone session.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors',
    describeRoute({
      operationId: 'ListVoiceConnectors',
      description: "Lists the Amazon Chime Voice Connectors for the administrator's AWS account.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListVoiceConnectorsResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(99),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors',
    describeRoute({
      operationId: 'CreateVoiceConnector',
      description:
        "<p>Creates an Amazon Chime Voice Connector under the administrator's AWS account. You can choose to create an Amazon Chime Voice Connector in a specific AWS Region.</p> <p> Enabling <a>CreateVoiceConnectorRequest$RequireEncryption</a> configures your Amazon Chime Voice Connector to use TLS transport for SIP signaling and Secure RTP (SRTP) for media. Inbound calls use TLS transport, and unencrypted outbound calls are blocked. </p>",
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateVoiceConnectorResponseSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
        AwsRegion: z
          .enum(['us-east-1', 'us-west-2'])
          .meta({
            description:
              ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
          })
          .exactOptional(),
        RequireEncryption: z
          .boolean()
          .meta({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    describeRoute({
      operationId: 'GetProxySession',
      description:
        'Gets the specified proxy session details for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetProxySessionResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
        proxySessionId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    describeRoute({
      operationId: 'UpdateProxySession',
      description:
        'Updates the specified proxy session details, such as voice or SMS capabilities.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateProxySessionResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
        proxySessionId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Capabilities: z
          .array(CapabilitySchema)
          .meta({ description: 'The proxy session capabilities.' }),
        ExpiryMinutes: z
          .int()
          .min(1)
          .meta({ description: 'The number of minutes allowed for the proxy session.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    describeRoute({
      operationId: 'DeleteProxySession',
      description:
        'Deletes the specified proxy session from the specified Amazon Chime Voice Connector.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
        proxySessionId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId',
    describeRoute({
      operationId: 'GetVoiceConnector',
      description:
        'Retrieves details for the specified Amazon Chime Voice Connector, such as timestamps,name, outbound host, and encryption requirements.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetVoiceConnectorResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId',
    describeRoute({
      operationId: 'UpdateVoiceConnector',
      description: 'Updates details for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateVoiceConnectorResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The name of the Amazon Chime Voice Connector.' }),
        RequireEncryption: z
          .boolean()
          .meta({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId',
    describeRoute({
      operationId: 'DeleteVoiceConnector',
      description:
        'Deletes the specified Amazon Chime Voice Connector. Any phone numbers associated with the Amazon Chime Voice Connector must be disassociated from it before it can be deleted.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    describeRoute({
      operationId: 'GetVoiceConnectorEmergencyCallingConfiguration',
      description:
        'Gets the emergency calling configuration details for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetVoiceConnectorEmergencyCallingConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    describeRoute({
      operationId: 'PutVoiceConnectorEmergencyCallingConfiguration',
      description:
        'Puts emergency calling configuration details to the specified Amazon Chime Voice Connector, such as emergency phone numbers and calling countries. Origination and termination settings must be enabled for the Amazon Chime Voice Connector before emergency calling can be configured.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PutVoiceConnectorEmergencyCallingConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        EmergencyCallingConfiguration: z
          .object({
            DNIS: z
              .intersection(
                DNISEmergencyCallingConfigurationListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    describeRoute({
      operationId: 'DeleteVoiceConnectorEmergencyCallingConfiguration',
      description:
        'Deletes the emergency calling configuration details from the specified Amazon Chime Voice Connector.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/origination',
    describeRoute({
      operationId: 'GetVoiceConnectorOrigination',
      description:
        'Retrieves origination setting details for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetVoiceConnectorOriginationResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/origination',
    describeRoute({
      operationId: 'PutVoiceConnectorOrigination',
      description:
        '<p>Adds origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off origination settings.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutVoiceConnectorOriginationResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Origination: z
          .object({
            Routes: z
              .intersection(
                OriginationRouteListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
                  }),
              )
              .exactOptional(),
            Disabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/origination',
    describeRoute({
      operationId: 'DeleteVoiceConnectorOrigination',
      description:
        '<p>Deletes the origination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the origination settings.</p> </note>',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    describeRoute({
      operationId: 'GetVoiceConnectorProxy',
      description:
        'Gets the proxy configuration details for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetVoiceConnectorProxyResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    describeRoute({
      operationId: 'PutVoiceConnectorProxy',
      description:
        'Puts the specified proxy configuration to the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutVoiceConnectorProxyResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '484': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DefaultSessionExpiryMinutes: z
          .int()
          .meta({ description: 'The default number of minutes allowed for proxy sessions.' }),
        PhoneNumberPoolCountries: z
          .array(CountrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'The countries for proxy phone numbers to be selected from.' }),
        FallBackPhoneNumber: z
          .string()
          .regex(/^\+?[1-9]\d{1,14}$/)
          .meta({
            description: 'The phone number to route calls to after a proxy session expires.',
          })
          .exactOptional(),
        Disabled: z
          .boolean()
          .meta({
            description:
              'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    describeRoute({
      operationId: 'DeleteVoiceConnectorProxy',
      description:
        'Deletes the proxy configuration from the specified Amazon Chime Voice Connector.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        voiceConnectorId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    describeRoute({
      operationId: 'GetVoiceConnectorStreamingConfiguration',
      description:
        'Retrieves the streaming configuration details for the specified Amazon Chime Voice Connector. Shows whether media streaming is enabled for sending to Amazon Kinesis. It also shows the retention period, in hours, for the Amazon Kinesis data.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetVoiceConnectorStreamingConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    describeRoute({
      operationId: 'PutVoiceConnectorStreamingConfiguration',
      description:
        'Adds a streaming configuration for the specified Amazon Chime Voice Connector. The streaming configuration specifies whether media streaming is enabled for sending to Kinesis. It also sets the retention period, in hours, for the Amazon Kinesis data.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PutVoiceConnectorStreamingConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        StreamingConfiguration: z
          .object({
            DataRetentionInHours: z
              .intersection(
                DataRetentionInHoursSchema,
                z
                  .any()
                  .meta({
                    description: 'The retention period, in hours, for the Amazon Kinesis data.',
                  }),
              )
              .exactOptional(),
            Disabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'When true, media streaming to Amazon Kinesis is turned off.',
                  }),
              )
              .exactOptional(),
            StreamingNotificationTargets: z
              .intersection(
                StreamingNotificationTargetListSchema,
                z.any().meta({ description: 'The streaming notification targets.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    describeRoute({
      operationId: 'DeleteVoiceConnectorStreamingConfiguration',
      description:
        'Deletes the streaming configuration for the specified Amazon Chime Voice Connector.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination',
    describeRoute({
      operationId: 'GetVoiceConnectorTermination',
      description:
        'Retrieves termination setting details for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetVoiceConnectorTerminationResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/termination',
    describeRoute({
      operationId: 'PutVoiceConnectorTermination',
      description:
        '<p>Adds termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to turning off termination settings.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutVoiceConnectorTerminationResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Termination: z
          .object({
            CpsLimit: z
              .intersection(
                CpsLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The limit on calls per second. Max value based on account service quota. Default value of 1.',
                  }),
              )
              .exactOptional(),
            DefaultPhoneNumber: z
              .intersection(
                E164PhoneNumberSchema,
                z.any().meta({ description: 'The default caller ID phone number.' }),
              )
              .exactOptional(),
            CallingRegions: z
              .intersection(
                CallingRegionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
                  }),
              )
              .exactOptional(),
            CidrAllowedList: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The IP addresses allowed to make calls, in CIDR format. Required.',
                  }),
              )
              .exactOptional(),
            Disabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When termination settings are disabled, outbound calls can not be made.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/termination',
    describeRoute({
      operationId: 'DeleteVoiceConnectorTermination',
      description:
        '<p>Deletes the termination settings for the specified Amazon Chime Voice Connector.</p> <note> <p>If emergency calling is configured for the Amazon Chime Voice Connector, it must be deleted prior to deleting the termination settings.</p> </note>',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=delete',
    describeRoute({
      operationId: 'DeleteVoiceConnectorTerminationCredentials',
      description:
        'Deletes the specified SIP credentials used by your equipment to authenticate during call termination.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator('query', z.object({ operation: z.literal('delete') })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Usernames: z
          .array(SensitiveStringSchema)
          .meta({
            description:
              'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId#operation=disassociate-phone-numbers',
    describeRoute({
      operationId: 'DisassociatePhoneNumbersFromVoiceConnector',
      description:
        'Disassociates the specified phone numbers from the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociatePhoneNumbersFromVoiceConnectorResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator('query', z.object({ operation: z.literal('disassociate-phone-numbers') })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        E164PhoneNumbers: z
          .array(E164PhoneNumberSchema)
          .meta({ description: 'List of phone numbers, in E.164 format.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    describeRoute({
      operationId: 'GetVoiceConnectorLoggingConfiguration',
      description:
        'Retrieves the logging configuration details for the specified Amazon Chime Voice Connector. Shows whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetVoiceConnectorLoggingConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    describeRoute({
      operationId: 'PutVoiceConnectorLoggingConfiguration',
      description:
        'Adds a logging configuration for the specified Amazon Chime Voice Connector. The logging configuration specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(PutVoiceConnectorLoggingConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        LoggingConfiguration: z
          .object({
            EnableSIPLogs: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description: 'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
                  }),
              )
              .exactOptional(),
            EnableMediaMetricLogs: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/health',
    describeRoute({
      operationId: 'GetVoiceConnectorTerminationHealth',
      description:
        'Retrieves information about the last time a SIP <code>OPTIONS</code> ping was received from your SIP infrastructure for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetVoiceConnectorTerminationHealthResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/credentials',
    describeRoute({
      operationId: 'ListVoiceConnectorTerminationCredentials',
      description: 'Lists the SIP credentials for the specified Amazon Chime Voice Connector.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListVoiceConnectorTerminationCredentialsResponseSchema),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=put',
    describeRoute({
      operationId: 'PutVoiceConnectorTerminationCredentials',
      description:
        'Adds termination SIP credentials for the specified Amazon Chime Voice Connector.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ voiceConnectorId: z.string().regex(/.*\S.*/) })),
    validator('query', z.object({ operation: z.literal('put') })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Credentials: z
          .array(CredentialSchema)
          .meta({ description: 'The termination SIP credentials.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
