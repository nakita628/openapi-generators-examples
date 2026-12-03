import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(AssociatePhoneNumbersWithVoiceConnectorResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation: Schema.Literal('associate-phone-numbers') }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          E164PhoneNumbers: Schema.Array(E164PhoneNumberSchema).annotate({
            description: 'List of phone numbers, in E.164 format.',
          }),
          ForceAssociate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, associates the provided phone numbers with the provided Amazon Chime Voice Connector and removes any previously existing associations. If false, does not associate any phone numbers that have previously existing associations.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListProxySessionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['Open', 'InProgress', 'Closed'])),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 65535, {
                expected: 'a string of at most 65535 characters',
              }),
            ),
          ),
          'max-results': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(99),
              ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateProxySessionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ParticipantPhoneNumbers: Schema.Array(E164PhoneNumberSchema)
            .check(Schema.isBetweenLength(2, 2))
            .annotate({ description: 'The participant phone numbers.' }),
          Name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^$|^[a-zA-Z0-9 ]{0,30}$/)).annotate({
              description: 'The name of the proxy session.',
            }),
          ),
          ExpiryMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'The number of minutes allowed for the proxy session.',
            }),
          ),
          Capabilities: Schema.Array(CapabilitySchema).annotate({
            description: 'The proxy session capabilities.',
          }),
          NumberSelectionBehavior: Schema.optionalKey(
            Schema.Literals(['PreferSticky', 'AvoidSticky']).annotate({
              description:
                'The preference for proxy phone number reuse, or stickiness, between the same participants across sessions.',
            }),
          ),
          GeoMatchLevel: Schema.optionalKey(
            Schema.Literals(['Country', 'AreaCode']).annotate({
              description:
                'The preference for matching the country or area code of the proxy phone number with that of the first participant.',
            }),
          ),
          GeoMatchParams: Schema.optionalKey(
            Schema.Struct({
              Country: Schema.optionalKey(
                (() => {
                  const M0 = CountrySchema
                  const M1 = Schema.Unknown.annotate({ description: 'The country.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AreaCode: Schema.optionalKey(
                (() => {
                  const M0 = AreaCodeSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The area code.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'The country and area code for a proxy phone number in a proxy phone session.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListVoiceConnectorsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'next-token': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(99),
              ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateVoiceConnectorResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the Amazon Chime Voice Connector.' }),
          AwsRegion: Schema.optionalKey(
            Schema.Literals(['us-east-1', 'us-west-2']).annotate({
              description:
                ' The AWS Region in which the Amazon Chime Voice Connector is created. Default value: <code>us-east-1</code> . ',
            }),
          ),
          RequireEncryption: Schema.Boolean.annotate({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetProxySessionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          proxySessionId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateProxySessionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          proxySessionId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Capabilities: Schema.Array(CapabilitySchema).annotate({
            description: 'The proxy session capabilities.',
          }),
          ExpiryMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'The number of minutes allowed for the proxy session.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          proxySessionId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetVoiceConnectorResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateVoiceConnectorResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the Amazon Chime Voice Connector.' }),
          RequireEncryption: Schema.Boolean.annotate({
            description: 'When enabled, requires encryption for the Amazon Chime Voice Connector.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GetVoiceConnectorEmergencyCallingConfigurationResponseSchema,
                ),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  PutVoiceConnectorEmergencyCallingConfigurationResponseSchema,
                ),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmergencyCallingConfiguration: Schema.Struct({
            DNIS: Schema.optionalKey(
              (() => {
                const M0 = DNISEmergencyCallingConfigurationListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The Dialed Number Identification Service (DNIS) emergency calling configuration details.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'The emergency calling configuration details associated with an Amazon Chime Voice Connector.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetVoiceConnectorOriginationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PutVoiceConnectorOriginationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Origination: Schema.Struct({
            Routes: Schema.optionalKey(
              (() => {
                const M0 = OriginationRouteListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The call distribution properties defined for your SIP hosts. Valid range: Minimum value of 1. Maximum value of 20. This parameter is not required, but you must specify this parameter or <code>Disabled</code>.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            Disabled: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'When origination settings are disabled, inbound calls are not enabled for your Amazon Chime Voice Connector. This parameter is not required, but you must specify this parameter or <code>Routes</code>.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              '<p>Origination settings enable your SIP hosts to receive inbound calls using your Amazon Chime Voice Connector.</p> <note> <p>The parameters listed below are not required, but you must use at least one. </p> </note>',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetVoiceConnectorProxyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PutVoiceConnectorProxyResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DefaultSessionExpiryMinutes: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The default number of minutes allowed for proxy sessions.',
          }),
          PhoneNumberPoolCountries: Schema.Array(CountrySchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'The countries for proxy phone numbers to be selected from.',
            }),
          FallBackPhoneNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\+?[1-9]\d{1,14}$/)).annotate({
              description: 'The phone number to route calls to after a proxy session expires.',
            }),
          ),
          Disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, stops proxy sessions from being created on the specified Amazon Chime Voice Connector.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voiceConnectorId: Schema.String.check(
            Schema.isPattern(/.*\S.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetVoiceConnectorStreamingConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(PutVoiceConnectorStreamingConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StreamingConfiguration: Schema.Struct({
            DataRetentionInHours: Schema.optionalKey(
              (() => {
                const M0 = DataRetentionInHoursSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The retention period, in hours, for the Amazon Kinesis data.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            Disabled: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'When true, media streaming to Amazon Kinesis is turned off.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            StreamingNotificationTargets: Schema.optionalKey(
              (() => {
                const M0 = StreamingNotificationTargetListSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The streaming notification targets.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'The streaming configuration associated with an Amazon Chime Voice Connector. Specifies whether media streaming is enabled for sending to Amazon Kinesis, and shows the retention period for the Amazon Kinesis data, in hours.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetVoiceConnectorTerminationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PutVoiceConnectorTerminationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Termination: Schema.Struct({
            CpsLimit: Schema.optionalKey(
              (() => {
                const M0 = CpsLimitSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The limit on calls per second. Max value based on account service quota. Default value of 1.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            DefaultPhoneNumber: Schema.optionalKey(
              (() => {
                const M0 = E164PhoneNumberSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The default caller ID phone number.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            CallingRegions: Schema.optionalKey(
              (() => {
                const M0 = CallingRegionListSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The countries to which calls are allowed, in ISO 3166-1 alpha-2 format. Required.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            CidrAllowedList: Schema.optionalKey(
              (() => {
                const M0 = StringListSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The IP addresses allowed to make calls, in CIDR format. Required.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            Disabled: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'When termination settings are disabled, outbound calls can not be made.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'Termination settings enable your SIP hosts to make outbound calls using your Amazon Chime Voice Connector.',
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ operation: Schema.Literal('delete') })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Usernames: Schema.Array(SensitiveStringSchema).annotate({
            description:
              'The RFC2617 compliant username associated with the SIP credentials, in US-ASCII format.',
          }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(DisassociatePhoneNumbersFromVoiceConnectorResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation: Schema.Literal('disassociate-phone-numbers') }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          E164PhoneNumbers: Schema.Array(E164PhoneNumberSchema).annotate({
            description: 'List of phone numbers, in E.164 format.',
          }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetVoiceConnectorLoggingConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(PutVoiceConnectorLoggingConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoggingConfiguration: Schema.Struct({
            EnableSIPLogs: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Boolean that enables SIP message logs to Amazon CloudWatch logs.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            EnableMediaMetricLogs: Schema.optionalKey(
              (() => {
                const M0 = BooleanSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Boolean that enables logging of detailed media metrics for Voice Connectors to Amazon CloudWatch logs.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'The logging configuration associated with an Amazon Chime Voice Connector. Specifies whether SIP message logs are enabled for sending to Amazon CloudWatch Logs.',
          }),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(GetVoiceConnectorTerminationHealthResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ListVoiceConnectorTerminationCredentialsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ voiceConnectorId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ operation: Schema.Literal('put') })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Credentials: Schema.optionalKey(
            Schema.Array(CredentialSchema).annotate({
              description: 'The termination SIP credentials.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
