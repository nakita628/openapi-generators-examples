import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AlertLogGetSchema,
  AlertLogJsonldGetSchema,
  AlertLogStatusCodeGetSchema,
  AlertLogStatusCodeJsonldGetSchema,
  AlertServiceGetSchema,
  AlertServicePostSchema,
  AlertServicePutSchema,
  AlertServiceJsonldGetSchema,
  AlertServiceTransportCodeGetSchema,
  AlertServiceTransportCodeJsonldGetSchema,
  CreditsConsumptionGetSchema,
  CreditsConsumptionJsonldGetSchema,
  HttpMethodCodeGetSchema,
  HttpMethodCodeJsonldGetSchema,
  MediaObjectGetSchema,
  MediaObjectJsonldGetSchema,
  MonitorGetSchema,
  MonitorPostSchema,
  MonitorPutSchema,
  MonitorJsonldGetSchema,
  MonitorStatusCodeGetSchema,
  MonitorStatusCodeJsonldGetSchema,
  MonitorStatusLogGetSchema,
  MonitorStatusLogJsonldGetSchema,
  MonitorTypeCodeGetSchema,
  MonitorTypeCodeJsonldGetSchema,
  PartitionGetSchema,
  PartitionPostSchema,
  PartitionPutSchema,
  PartitionJsonldGetSchema,
  PingGetSchema,
  PingPostSchema,
  PingJsonldGetSchema,
  PingMethodCodeGetSchema,
  PingMethodCodeJsonldGetSchema,
  TeamInvitationGetSchema,
  TeamInvitationPostSchema,
  TeamInvitationJsonldGetSchema,
  TeamMemberGetSchema,
  TeamMemberPutSchema,
  TeamMemberJsonldGetSchema,
  TeamMemberRoleCodeGetSchema,
  TeamMemberRoleCodeJsonldGetSchema,
  TimezoneCodeGetSchema,
  TimezoneCodeJsonldGetSchema,
  TransportAlertaGetSchema,
  TransportAlertaPostSchema,
  TransportAlertaPutSchema,
  TransportAlertaJsonldGetSchema,
  TransportAllMySmsGetSchema,
  TransportAllMySmsPostSchema,
  TransportAllMySmsPutSchema,
  TransportAllMySmsJsonldGetSchema,
  TransportAmazonSnsGetSchema,
  TransportAmazonSnsPostSchema,
  TransportAmazonSnsPutSchema,
  TransportAmazonSnsJsonldGetSchema,
  TransportBandwidthGetSchema,
  TransportBandwidthPostSchema,
  TransportBandwidthPutSchema,
  TransportBandwidthJsonldGetSchema,
  TransportChatworkGetSchema,
  TransportChatworkPostSchema,
  TransportChatworkPutSchema,
  TransportChatworkJsonldGetSchema,
  TransportClickSendGetSchema,
  TransportClickSendPostSchema,
  TransportClickSendPutSchema,
  TransportClickSendJsonldGetSchema,
  TransportClickatellGetSchema,
  TransportClickatellPostSchema,
  TransportClickatellPutSchema,
  TransportClickatellJsonldGetSchema,
  TransportContactEveryoneGetSchema,
  TransportContactEveryonePostSchema,
  TransportContactEveryonePutSchema,
  TransportContactEveryoneJsonldGetSchema,
  TransportDiscordGetSchema,
  TransportDiscordPostSchema,
  TransportDiscordPutSchema,
  TransportDiscordJsonldGetSchema,
  TransportEmailGetSchema,
  TransportEmailPostSchema,
  TransportEmailPutSchema,
  TransportEmailJsonldGetSchema,
  TransportEngagespotGetSchema,
  TransportEngagespotPostSchema,
  TransportEngagespotPutSchema,
  TransportEngagespotJsonldGetSchema,
  TransportEsendexGetSchema,
  TransportEsendexPostSchema,
  TransportEsendexPutSchema,
  TransportEsendexJsonldGetSchema,
  TransportExpoGetSchema,
  TransportExpoPostSchema,
  TransportExpoPutSchema,
  TransportExpoJsonldGetSchema,
  TransportFirebaseGetSchema,
  TransportFirebasePostSchema,
  TransportFirebasePutSchema,
  TransportFirebaseJsonldGetSchema,
  TransportFortySixElksGetSchema,
  TransportFortySixElksPostSchema,
  TransportFortySixElksPutSchema,
  TransportFortySixElksJsonldGetSchema,
  TransportFreeMobileGetSchema,
  TransportFreeMobilePostSchema,
  TransportFreeMobilePutSchema,
  TransportFreeMobileJsonldGetSchema,
  TransportFreshdeskGetSchema,
  TransportFreshdeskPostSchema,
  TransportFreshdeskPutSchema,
  TransportFreshdeskJsonldGetSchema,
  TransportGatewayApiGetSchema,
  TransportGatewayApiPostSchema,
  TransportGatewayApiPutSchema,
  TransportGatewayApiJsonldGetSchema,
  TransportGitterGetSchema,
  TransportGitterPostSchema,
  TransportGitterPutSchema,
  TransportGitterJsonldGetSchema,
  TransportGoogleChatGetSchema,
  TransportGoogleChatPostSchema,
  TransportGoogleChatPutSchema,
  TransportGoogleChatJsonldGetSchema,
  TransportGotifyGetSchema,
  TransportGotifyPostSchema,
  TransportGotifyPutSchema,
  TransportGotifyJsonldGetSchema,
  TransportHelpScoutGetSchema,
  TransportHelpScoutPostSchema,
  TransportHelpScoutPutSchema,
  TransportHelpScoutJsonldGetSchema,
  TransportInfobipGetSchema,
  TransportInfobipPostSchema,
  TransportInfobipPutSchema,
  TransportInfobipJsonldGetSchema,
  TransportIqsmsGetSchema,
  TransportIqsmsPostSchema,
  TransportIqsmsPutSchema,
  TransportIqsmsJsonldGetSchema,
  TransportKazInfoTehGetSchema,
  TransportKazInfoTehPostSchema,
  TransportKazInfoTehPutSchema,
  TransportKazInfoTehJsonldGetSchema,
  TransportLightSmsGetSchema,
  TransportLightSmsPostSchema,
  TransportLightSmsPutSchema,
  TransportLightSmsJsonldGetSchema,
  TransportLineNotifyGetSchema,
  TransportLineNotifyPostSchema,
  TransportLineNotifyPutSchema,
  TransportLineNotifyJsonldGetSchema,
  TransportLinkedInGetSchema,
  TransportLinkedInPostSchema,
  TransportLinkedInPutSchema,
  TransportLinkedInJsonldGetSchema,
  TransportMailjetGetSchema,
  TransportMailjetPostSchema,
  TransportMailjetPutSchema,
  TransportMailjetJsonldGetSchema,
  TransportMastodonGetSchema,
  TransportMastodonPostSchema,
  TransportMastodonPutSchema,
  TransportMastodonJsonldGetSchema,
  TransportMattermostGetSchema,
  TransportMattermostPostSchema,
  TransportMattermostPutSchema,
  TransportMattermostJsonldGetSchema,
  TransportMercureGetSchema,
  TransportMercurePostSchema,
  TransportMercurePutSchema,
  TransportMercureJsonldGetSchema,
  TransportMessageBirdGetSchema,
  TransportMessageBirdPostSchema,
  TransportMessageBirdPutSchema,
  TransportMessageBirdJsonldGetSchema,
  TransportMessageMediaGetSchema,
  TransportMessageMediaPostSchema,
  TransportMessageMediaPutSchema,
  TransportMessageMediaJsonldGetSchema,
  TransportMicrosoftTeamsGetSchema,
  TransportMicrosoftTeamsPostSchema,
  TransportMicrosoftTeamsPutSchema,
  TransportMicrosoftTeamsJsonldGetSchema,
  TransportMobytGetSchema,
  TransportMobytPostSchema,
  TransportMobytPutSchema,
  TransportMobytJsonldGetSchema,
  TransportOctopushGetSchema,
  TransportOctopushPostSchema,
  TransportOctopushPutSchema,
  TransportOctopushJsonldGetSchema,
  TransportOneSignalGetSchema,
  TransportOneSignalPostSchema,
  TransportOneSignalPutSchema,
  TransportOneSignalJsonldGetSchema,
  TransportOpsgenieGetSchema,
  TransportOpsgeniePostSchema,
  TransportOpsgeniePutSchema,
  TransportOpsgenieJsonldGetSchema,
  TransportOrangeSmsGetSchema,
  TransportOrangeSmsPostSchema,
  TransportOrangeSmsPutSchema,
  TransportOrangeSmsJsonldGetSchema,
  TransportOvhCloudGetSchema,
  TransportOvhCloudPostSchema,
  TransportOvhCloudPutSchema,
  TransportOvhCloudJsonldGetSchema,
  TransportPagerDutyGetSchema,
  TransportPagerDutyPostSchema,
  TransportPagerDutyPutSchema,
  TransportPagerDutyJsonldGetSchema,
  TransportPagerTreeGetSchema,
  TransportPagerTreePostSchema,
  TransportPagerTreePutSchema,
  TransportPagerTreeJsonldGetSchema,
  TransportPlivoGetSchema,
  TransportPlivoPostSchema,
  TransportPlivoPutSchema,
  TransportPlivoJsonldGetSchema,
  TransportPushbulletGetSchema,
  TransportPushbulletPostSchema,
  TransportPushbulletPutSchema,
  TransportPushbulletJsonldGetSchema,
  TransportPushoverGetSchema,
  TransportPushoverPostSchema,
  TransportPushoverPutSchema,
  TransportPushoverJsonldGetSchema,
  TransportPushyGetSchema,
  TransportPushyPostSchema,
  TransportPushyPutSchema,
  TransportPushyJsonldGetSchema,
  TransportRingCentralGetSchema,
  TransportRingCentralPostSchema,
  TransportRingCentralPutSchema,
  TransportRingCentralJsonldGetSchema,
  TransportRocketChatGetSchema,
  TransportRocketChatPostSchema,
  TransportRocketChatPutSchema,
  TransportRocketChatJsonldGetSchema,
  TransportSendberryGetSchema,
  TransportSendberryPostSchema,
  TransportSendberryPutSchema,
  TransportSendberryJsonldGetSchema,
  TransportSendinblueGetSchema,
  TransportSendinbluePostSchema,
  TransportSendinbluePutSchema,
  TransportSendinblueJsonldGetSchema,
  TransportSimpleTextinGetSchema,
  TransportSimpleTextinPostSchema,
  TransportSimpleTextinPutSchema,
  TransportSimpleTextinJsonldGetSchema,
  TransportSinchGetSchema,
  TransportSinchPostSchema,
  TransportSinchPutSchema,
  TransportSinchJsonldGetSchema,
  TransportSlackGetSchema,
  TransportSlackPostSchema,
  TransportSlackPutSchema,
  TransportSlackJsonldGetSchema,
  TransportSms77GetSchema,
  TransportSms77PostSchema,
  TransportSms77PutSchema,
  TransportSms77JsonldGetSchema,
  TransportSmsBiurasGetSchema,
  TransportSmsBiurasPostSchema,
  TransportSmsBiurasPutSchema,
  TransportSmsBiurasJsonldGetSchema,
  TransportSmsFactorGetSchema,
  TransportSmsFactorPostSchema,
  TransportSmsFactorPutSchema,
  TransportSmsFactorJsonldGetSchema,
  TransportSmsapiGetSchema,
  TransportSmsapiPostSchema,
  TransportSmsapiPutSchema,
  TransportSmsapiJsonldGetSchema,
  TransportSmscGetSchema,
  TransportSmscPostSchema,
  TransportSmscPutSchema,
  TransportSmscJsonldGetSchema,
  TransportSmsmodeGetSchema,
  TransportSmsmodePostSchema,
  TransportSmsmodePutSchema,
  TransportSmsmodeJsonldGetSchema,
  TransportSpotHitGetSchema,
  TransportSpotHitPostSchema,
  TransportSpotHitPutSchema,
  TransportSpotHitJsonldGetSchema,
  TransportTelegramGetSchema,
  TransportTelegramPostSchema,
  TransportTelegramPutSchema,
  TransportTelegramJsonldGetSchema,
  TransportTelnyxGetSchema,
  TransportTelnyxPostSchema,
  TransportTelnyxPutSchema,
  TransportTelnyxJsonldGetSchema,
  TransportTermiiGetSchema,
  TransportTermiiPostSchema,
  TransportTermiiPutSchema,
  TransportTermiiJsonldGetSchema,
  TransportTrelloGetSchema,
  TransportTrelloPostSchema,
  TransportTrelloPutSchema,
  TransportTrelloJsonldGetSchema,
  TransportTurboSmsGetSchema,
  TransportTurboSmsPostSchema,
  TransportTurboSmsPutSchema,
  TransportTurboSmsJsonldGetSchema,
  TransportTwilioGetSchema,
  TransportTwilioPostSchema,
  TransportTwilioPutSchema,
  TransportTwilioJsonldGetSchema,
  TransportTwitterGetSchema,
  TransportTwitterPostSchema,
  TransportTwitterPutSchema,
  TransportTwitterJsonldGetSchema,
  TransportVonageGetSchema,
  TransportVonagePostSchema,
  TransportVonagePutSchema,
  TransportVonageJsonldGetSchema,
  TransportWebhookGetSchema,
  TransportWebhookPostSchema,
  TransportWebhookPutSchema,
  TransportWebhookJsonldGetSchema,
  TransportYunpianGetSchema,
  TransportYunpianPostSchema,
  TransportYunpianPutSchema,
  TransportYunpianJsonldGetSchema,
  TransportZendeskGetSchema,
  TransportZendeskPostSchema,
  TransportZendeskPutSchema,
  TransportZendeskJsonldGetSchema,
  TransportZulipGetSchema,
  TransportZulipPostSchema,
  TransportZulipPutSchema,
  TransportZulipJsonldGetSchema,
  UserAccountGetSchema,
  UserAccountPutSchema,
  UserAccountJsonldGetSchema,
  UserAccountLevelCodeGetSchema,
  UserAccountLevelCodeJsonldGetSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/alert-log',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of AlertLog resources.',
      operationId: 'api_alert-log_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlertLogGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(AlertLogJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlertLogGetSchema))),
            },
          },
          description: 'AlertLog collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of AlertLog resources.',
      tags: ['AlertLog'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          monitor: Schema.optionalKey(Schema.String),
          'monitor[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          alertService: Schema.optionalKey(Schema.String),
          'alertService[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          alertLogStatusCode: Schema.optionalKey(Schema.String),
          'alertLogStatusCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-log-status-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of AlertLogStatusCode resources.',
      operationId: 'api_alert-log-status-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AlertLogStatusCodeGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(AlertLogStatusCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AlertLogStatusCodeGetSchema)),
              ),
            },
          },
          description: 'AlertLogStatusCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of AlertLogStatusCode resources.',
      tags: ['AlertLogStatusCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-log-status-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a AlertLogStatusCode resource.',
      operationId: 'api_alert-log-status-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertLogStatusCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertLogStatusCodeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(AlertLogStatusCodeGetSchema)),
            },
          },
          description: 'AlertLogStatusCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a AlertLogStatusCode resource.',
      tags: ['AlertLogStatusCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-log/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a AlertLog resource.',
      operationId: 'api_alert-log_id_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlertLogGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertLogJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(AlertLogGetSchema)) },
          },
          description: 'AlertLog resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a AlertLog resource.',
      tags: ['AlertLog'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-service',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of AlertService resources.',
      operationId: 'api_alert-service_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlertServiceGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(AlertServiceJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlertServiceGetSchema))),
            },
          },
          description: 'AlertService collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of AlertService resources.',
      tags: ['AlertService'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/alert-service',
    describeRoute({
      deprecated: false,
      description: 'Creates a AlertService resource.',
      operationId: 'api_alert-service_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(AlertServiceGetSchema)) },
          },
          description: 'AlertService resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a AlertService resource.',
      tags: ['AlertService'],
    }),
    validator('json', Schema.toStandardSchemaV1(AlertServicePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-service-transport-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of AlertServiceTransportCode resources.',
      operationId: 'api_alert-service-transport-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AlertServiceTransportCodeGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(AlertServiceTransportCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AlertServiceTransportCodeGetSchema)),
              ),
            },
          },
          description: 'AlertServiceTransportCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of AlertServiceTransportCode resources.',
      tags: ['AlertServiceTransportCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-service-transport-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a AlertServiceTransportCode resource.',
      operationId: 'api_alert-service-transport-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceTransportCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceTransportCodeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceTransportCodeGetSchema)),
            },
          },
          description: 'AlertServiceTransportCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a AlertServiceTransportCode resource.',
      tags: ['AlertServiceTransportCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-service/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a AlertService resource.',
      operationId: 'api_alert-service_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(AlertServiceGetSchema)) },
          },
          description: 'AlertService resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a AlertService resource.',
      tags: ['AlertService'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/alert-service/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the AlertService resource.',
      operationId: 'api_alert-service_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlertServiceJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(AlertServiceGetSchema)) },
          },
          description: 'AlertService resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the AlertService resource.',
      tags: ['AlertService'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AlertServicePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/alert-service/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the AlertService resource.',
      operationId: 'api_alert-service_id_delete',
      responses: {
        '204': { description: 'AlertService resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the AlertService resource.',
      tags: ['AlertService'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/credits-consumption',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of CreditsConsumption resources.',
      operationId: 'api_credits-consumption_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CreditsConsumptionGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(CreditsConsumptionJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CreditsConsumptionGetSchema)),
              ),
            },
          },
          description: 'CreditsConsumption collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of CreditsConsumption resources.',
      tags: ['CreditsConsumption'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/credits-consumption/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a CreditsConsumption resource.',
      operationId: 'api_credits-consumption_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditsConsumptionGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditsConsumptionJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(CreditsConsumptionGetSchema)),
            },
          },
          description: 'CreditsConsumption resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a CreditsConsumption resource.',
      tags: ['CreditsConsumption'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/http-method-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of HttpMethodCode resources.',
      operationId: 'api_http-method-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(HttpMethodCodeGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(HttpMethodCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(HttpMethodCodeGetSchema))),
            },
          },
          description: 'HttpMethodCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of HttpMethodCode resources.',
      tags: ['HttpMethodCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/http-method-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a HttpMethodCode resource.',
      operationId: 'api_http-method-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HttpMethodCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(HttpMethodCodeJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(HttpMethodCodeGetSchema)) },
          },
          description: 'HttpMethodCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a HttpMethodCode resource.',
      tags: ['HttpMethodCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media-object',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of MediaObject resources.',
      operationId: 'api_media-object_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MediaObjectGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(MediaObjectJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MediaObjectGetSchema))),
            },
          },
          description: 'MediaObject collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of MediaObject resources.',
      tags: ['MediaObject'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media-object',
    describeRoute({
      deprecated: false,
      description: 'Creates a MediaObject resource.',
      operationId: 'api_media-object_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MediaObjectGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MediaObjectJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(MediaObjectGetSchema)) },
          },
          description: 'MediaObject resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a MediaObject resource.',
      tags: ['MediaObject'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataSegmentCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          keywords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string of keywords that can be used to search for a resource. Max 100 characters.',
            }),
          ),
          partition: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique id of the partition. Can be just the id or an IRI.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media-object/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a MediaObject resource.',
      operationId: 'api_media-object_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MediaObjectGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MediaObjectJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(MediaObjectGetSchema)) },
          },
          description: 'MediaObject resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a MediaObject resource.',
      tags: ['MediaObject'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/media-object/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the MediaObject resource.',
      operationId: 'api_media-object_id_delete',
      responses: {
        '204': { description: 'MediaObject resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the MediaObject resource.',
      tags: ['MediaObject'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of Monitor resources.',
      operationId: 'api_monitor_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(MonitorJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorGetSchema))),
            },
          },
          description: 'Monitor collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of Monitor resources.',
      tags: ['Monitor'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/monitor',
    describeRoute({
      deprecated: false,
      description: 'Creates a Monitor resource.',
      operationId: 'api_monitor_post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(MonitorGetSchema)) },
          },
          description: 'Monitor resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a Monitor resource.',
      tags: ['Monitor'],
    }),
    validator('json', Schema.toStandardSchemaV1(MonitorPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-status-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of MonitorStatusCode resources.',
      operationId: 'api_monitor-status-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorStatusCodeGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(MonitorStatusCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorStatusCodeGetSchema))),
            },
          },
          description: 'MonitorStatusCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of MonitorStatusCode resources.',
      tags: ['MonitorStatusCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-status-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a MonitorStatusCode resource.',
      operationId: 'api_monitor-status-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorStatusCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorStatusCodeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorStatusCodeGetSchema)),
            },
          },
          description: 'MonitorStatusCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a MonitorStatusCode resource.',
      tags: ['MonitorStatusCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-status-log',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of MonitorStatusLog resources.',
      operationId: 'api_monitor-status-log_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorStatusLogGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(MonitorStatusLogJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorStatusLogGetSchema))),
            },
          },
          description: 'MonitorStatusLog collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of MonitorStatusLog resources.',
      tags: ['MonitorStatusLog'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          monitor: Schema.optionalKey(Schema.String),
          'monitor[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          monitorStatusCode: Schema.optionalKey(Schema.String),
          'monitorStatusCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-status-log/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a MonitorStatusLog resource.',
      operationId: 'api_monitor-status-log_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorStatusLogGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorStatusLogJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(MonitorStatusLogGetSchema)) },
          },
          description: 'MonitorStatusLog resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a MonitorStatusLog resource.',
      tags: ['MonitorStatusLog'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-type-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of MonitorTypeCode resources.',
      operationId: 'api_monitor-type-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorTypeCodeGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(MonitorTypeCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MonitorTypeCodeGetSchema))),
            },
          },
          description: 'MonitorTypeCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of MonitorTypeCode resources.',
      tags: ['MonitorTypeCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-type-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a MonitorTypeCode resource.',
      operationId: 'api_monitor-type-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorTypeCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorTypeCodeJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(MonitorTypeCodeGetSchema)) },
          },
          description: 'MonitorTypeCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a MonitorTypeCode resource.',
      tags: ['MonitorTypeCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a Monitor resource.',
      operationId: 'api_monitor_id_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(MonitorGetSchema)) },
          },
          description: 'Monitor resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a Monitor resource.',
      tags: ['Monitor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/monitor/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the Monitor resource.',
      operationId: 'api_monitor_id_put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MonitorGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(MonitorGetSchema)) },
          },
          description: 'Monitor resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the Monitor resource.',
      tags: ['Monitor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MonitorPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/monitor/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the Monitor resource.',
      operationId: 'api_monitor_id_delete',
      responses: {
        '204': { description: 'Monitor resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the Monitor resource.',
      tags: ['Monitor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/partition',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of Partition resources.',
      operationId: 'api_partition_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PartitionGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(PartitionJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PartitionGetSchema))),
            },
          },
          description: 'Partition collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of Partition resources.',
      tags: ['Partition'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/partition',
    describeRoute({
      deprecated: false,
      description: 'Creates a Partition resource.',
      operationId: 'api_partition_post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartitionGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(PartitionJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(PartitionGetSchema)) },
          },
          description: 'Partition resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a Partition resource.',
      tags: ['Partition'],
    }),
    validator('json', Schema.toStandardSchemaV1(PartitionPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/partition/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a Partition resource.',
      operationId: 'api_partition_id_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartitionGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(PartitionJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(PartitionGetSchema)) },
          },
          description: 'Partition resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a Partition resource.',
      tags: ['Partition'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/partition/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the Partition resource.',
      operationId: 'api_partition_id_put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PartitionGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(PartitionJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(PartitionGetSchema)) },
          },
          description: 'Partition resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the Partition resource.',
      tags: ['Partition'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PartitionPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/partition/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the Partition resource.',
      operationId: 'api_partition_id_delete',
      responses: {
        '204': { description: 'Partition resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the Partition resource.',
      tags: ['Partition'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ping',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of Ping resources.',
      operationId: 'api_ping_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PingGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(PingJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PingGetSchema))),
            },
          },
          description: 'Ping collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of Ping resources.',
      tags: ['Ping'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          monitor: Schema.optionalKey(Schema.String),
          'monitor[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ping',
    describeRoute({
      deprecated: false,
      description: 'Creates a Ping resource.',
      operationId: 'api_ping_post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(PingJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(PingGetSchema)) },
          },
          description: 'Ping resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '402': { description: 'Payment Required' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a Ping resource.',
      tags: ['Ping'],
    }),
    validator('json', Schema.toStandardSchemaV1(PingPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ping-method-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of PingMethodCode resources.',
      operationId: 'api_ping-method-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PingMethodCodeGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(PingMethodCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PingMethodCodeGetSchema))),
            },
          },
          description: 'PingMethodCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of PingMethodCode resources.',
      tags: ['PingMethodCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ping-method-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a PingMethodCode resource.',
      operationId: 'api_ping-method-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PingMethodCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(PingMethodCodeJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(PingMethodCodeGetSchema)) },
          },
          description: 'PingMethodCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a PingMethodCode resource.',
      tags: ['PingMethodCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ping/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a Ping resource.',
      operationId: 'api_ping_id_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PingGetSchema)) },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(PingJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(PingGetSchema)) },
          },
          description: 'Ping resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a Ping resource.',
      tags: ['Ping'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-invitation',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TeamInvitation resources.',
      operationId: 'api_team-invitation_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamInvitationGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TeamInvitationJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamInvitationGetSchema))),
            },
          },
          description: 'TeamInvitation collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TeamInvitation resources.',
      tags: ['TeamInvitation'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          inviteeEmail: Schema.optionalKey(Schema.String),
          'inviteeEmail[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/team-invitation',
    describeRoute({
      deprecated: false,
      description: 'Creates a TeamInvitation resource.',
      operationId: 'api_team-invitation_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamInvitationGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamInvitationJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TeamInvitationGetSchema)) },
          },
          description: 'TeamInvitation resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TeamInvitation resource.',
      tags: ['TeamInvitation'],
    }),
    validator('json', Schema.toStandardSchemaV1(TeamInvitationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-invitation/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TeamInvitation resource.',
      operationId: 'api_team-invitation_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamInvitationGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamInvitationJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TeamInvitationGetSchema)) },
          },
          description: 'TeamInvitation resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TeamInvitation resource.',
      tags: ['TeamInvitation'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/team-invitation/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TeamInvitation resource.',
      operationId: 'api_team-invitation_id_delete',
      responses: {
        '204': { description: 'TeamInvitation resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TeamInvitation resource.',
      tags: ['TeamInvitation'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TeamMember resources.',
      operationId: 'api_team-member_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamMemberGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TeamMemberJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TeamMemberGetSchema))),
            },
          },
          description: 'TeamMember collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TeamMember resources.',
      tags: ['TeamMember'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          userAccount: Schema.optionalKey(Schema.String),
          'userAccount[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member-role-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TeamMemberRoleCode resources.',
      operationId: 'api_team-member-role-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TeamMemberRoleCodeGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TeamMemberRoleCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TeamMemberRoleCodeGetSchema)),
              ),
            },
          },
          description: 'TeamMemberRoleCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TeamMemberRoleCode resources.',
      tags: ['TeamMemberRoleCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member-role-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TeamMemberRoleCode resource.',
      operationId: 'api_team-member-role-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberRoleCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberRoleCodeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberRoleCodeGetSchema)),
            },
          },
          description: 'TeamMemberRoleCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TeamMemberRoleCode resource.',
      tags: ['TeamMemberRoleCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TeamMember resource.',
      operationId: 'api_team-member_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberGetSchema)) },
          },
          description: 'TeamMember resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TeamMember resource.',
      tags: ['TeamMember'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/team-member/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TeamMember resource.',
      operationId: 'api_team-member_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TeamMemberJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TeamMemberGetSchema)) },
          },
          description: 'TeamMember resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TeamMember resource.',
      tags: ['TeamMember'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TeamMemberPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/team-member/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TeamMember resource.',
      operationId: 'api_team-member_id_delete',
      responses: {
        '204': { description: 'TeamMember resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TeamMember resource.',
      tags: ['TeamMember'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/timezone-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TimezoneCode resources.',
      operationId: 'api_timezone-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TimezoneCodeGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TimezoneCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TimezoneCodeGetSchema))),
            },
          },
          description: 'TimezoneCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TimezoneCode resources.',
      tags: ['TimezoneCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/timezone-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TimezoneCode resource.',
      operationId: 'api_timezone-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TimezoneCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TimezoneCodeJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TimezoneCodeGetSchema)) },
          },
          description: 'TimezoneCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TimezoneCode resource.',
      tags: ['TimezoneCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-alerta',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportAlerta resources.',
      operationId: 'api_transport-alerta_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportAlertaGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportAlertaJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportAlertaGetSchema))),
            },
          },
          description: 'TransportAlerta collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportAlerta resources.',
      tags: ['TransportAlerta'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-alerta',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportAlerta resource.',
      operationId: 'api_transport-alerta_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAlertaGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAlertaJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportAlertaGetSchema)) },
          },
          description: 'TransportAlerta resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportAlerta resource.',
      tags: ['TransportAlerta'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportAlertaPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-alerta/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportAlerta resource.',
      operationId: 'api_transport-alerta_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAlertaGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAlertaJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportAlertaGetSchema)) },
          },
          description: 'TransportAlerta resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportAlerta resource.',
      tags: ['TransportAlerta'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-alerta/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportAlerta resource.',
      operationId: 'api_transport-alerta_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAlertaGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAlertaJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportAlertaGetSchema)) },
          },
          description: 'TransportAlerta resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportAlerta resource.',
      tags: ['TransportAlerta'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportAlertaPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-alerta/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportAlerta resource.',
      operationId: 'api_transport-alerta_id_delete',
      responses: {
        '204': { description: 'TransportAlerta resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportAlerta resource.',
      tags: ['TransportAlerta'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-all-my-sms',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportAllMySms resources.',
      operationId: 'api_transport-all-my-sms_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportAllMySmsGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportAllMySmsJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportAllMySmsGetSchema))),
            },
          },
          description: 'TransportAllMySms collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportAllMySms resources.',
      tags: ['TransportAllMySms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-all-my-sms',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema)),
            },
          },
          description: 'TransportAllMySms resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportAllMySms resource.',
      tags: ['TransportAllMySms'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportAllMySmsPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-all-my-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema)),
            },
          },
          description: 'TransportAllMySms resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportAllMySms resource.',
      tags: ['TransportAllMySms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-all-my-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema)),
            },
          },
          description: 'TransportAllMySms resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportAllMySms resource.',
      tags: ['TransportAllMySms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportAllMySmsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-all-my-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportAllMySms resource.',
      operationId: 'api_transport-all-my-sms_id_delete',
      responses: {
        '204': { description: 'TransportAllMySms resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportAllMySms resource.',
      tags: ['TransportAllMySms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-amazon-sns',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportAmazonSns resources.',
      operationId: 'api_transport-amazon-sns_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportAmazonSnsGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportAmazonSnsJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportAmazonSnsGetSchema)),
              ),
            },
          },
          description: 'TransportAmazonSns collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportAmazonSns resources.',
      tags: ['TransportAmazonSns'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-amazon-sns',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema)),
            },
          },
          description: 'TransportAmazonSns resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportAmazonSns resource.',
      tags: ['TransportAmazonSns'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportAmazonSnsPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-amazon-sns/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema)),
            },
          },
          description: 'TransportAmazonSns resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportAmazonSns resource.',
      tags: ['TransportAmazonSns'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-amazon-sns/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema)),
            },
          },
          description: 'TransportAmazonSns resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportAmazonSns resource.',
      tags: ['TransportAmazonSns'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportAmazonSnsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-amazon-sns/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportAmazonSns resource.',
      operationId: 'api_transport-amazon-sns_id_delete',
      responses: {
        '204': { description: 'TransportAmazonSns resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportAmazonSns resource.',
      tags: ['TransportAmazonSns'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-bandwidth',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportBandwidth resources.',
      operationId: 'api_transport-bandwidth_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportBandwidthGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportBandwidthJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportBandwidthGetSchema)),
              ),
            },
          },
          description: 'TransportBandwidth collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportBandwidth resources.',
      tags: ['TransportBandwidth'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-bandwidth',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthGetSchema)),
            },
          },
          description: 'TransportBandwidth resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportBandwidth resource.',
      tags: ['TransportBandwidth'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportBandwidthPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-bandwidth/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthGetSchema)),
            },
          },
          description: 'TransportBandwidth resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportBandwidth resource.',
      tags: ['TransportBandwidth'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-bandwidth/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportBandwidthGetSchema)),
            },
          },
          description: 'TransportBandwidth resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportBandwidth resource.',
      tags: ['TransportBandwidth'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportBandwidthPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-bandwidth/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportBandwidth resource.',
      operationId: 'api_transport-bandwidth_id_delete',
      responses: {
        '204': { description: 'TransportBandwidth resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportBandwidth resource.',
      tags: ['TransportBandwidth'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-chatwork',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportChatwork resources.',
      operationId: 'api_transport-chatwork_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportChatworkGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportChatworkJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportChatworkGetSchema))),
            },
          },
          description: 'TransportChatwork collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportChatwork resources.',
      tags: ['TransportChatwork'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-chatwork',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportChatwork resource.',
      operationId: 'api_transport-chatwork_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkGetSchema)),
            },
          },
          description: 'TransportChatwork resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportChatwork resource.',
      tags: ['TransportChatwork'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportChatworkPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-chatwork/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportChatwork resource.',
      operationId: 'api_transport-chatwork_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkGetSchema)),
            },
          },
          description: 'TransportChatwork resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportChatwork resource.',
      tags: ['TransportChatwork'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-chatwork/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportChatwork resource.',
      operationId: 'api_transport-chatwork_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportChatworkGetSchema)),
            },
          },
          description: 'TransportChatwork resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportChatwork resource.',
      tags: ['TransportChatwork'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportChatworkPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-chatwork/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportChatwork resource.',
      operationId: 'api_transport-chatwork_id_delete',
      responses: {
        '204': { description: 'TransportChatwork resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportChatwork resource.',
      tags: ['TransportChatwork'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-click-send',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportClickSend resources.',
      operationId: 'api_transport-click-send_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportClickSendGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportClickSendJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportClickSendGetSchema)),
              ),
            },
          },
          description: 'TransportClickSend collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportClickSend resources.',
      tags: ['TransportClickSend'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-click-send',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportClickSend resource.',
      operationId: 'api_transport-click-send_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendGetSchema)),
            },
          },
          description: 'TransportClickSend resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportClickSend resource.',
      tags: ['TransportClickSend'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportClickSendPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-click-send/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportClickSend resource.',
      operationId: 'api_transport-click-send_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendGetSchema)),
            },
          },
          description: 'TransportClickSend resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportClickSend resource.',
      tags: ['TransportClickSend'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-click-send/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportClickSend resource.',
      operationId: 'api_transport-click-send_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickSendGetSchema)),
            },
          },
          description: 'TransportClickSend resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportClickSend resource.',
      tags: ['TransportClickSend'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportClickSendPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-click-send/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportClickSend resource.',
      operationId: 'api_transport-click-send_id_delete',
      responses: {
        '204': { description: 'TransportClickSend resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportClickSend resource.',
      tags: ['TransportClickSend'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-clickatell',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportClickatell resources.',
      operationId: 'api_transport-clickatell_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportClickatellGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportClickatellJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportClickatellGetSchema)),
              ),
            },
          },
          description: 'TransportClickatell collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportClickatell resources.',
      tags: ['TransportClickatell'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-clickatell',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportClickatell resource.',
      operationId: 'api_transport-clickatell_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellGetSchema)),
            },
          },
          description: 'TransportClickatell resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportClickatell resource.',
      tags: ['TransportClickatell'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportClickatellPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-clickatell/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportClickatell resource.',
      operationId: 'api_transport-clickatell_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellGetSchema)),
            },
          },
          description: 'TransportClickatell resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportClickatell resource.',
      tags: ['TransportClickatell'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-clickatell/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportClickatell resource.',
      operationId: 'api_transport-clickatell_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportClickatellGetSchema)),
            },
          },
          description: 'TransportClickatell resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportClickatell resource.',
      tags: ['TransportClickatell'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportClickatellPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-clickatell/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportClickatell resource.',
      operationId: 'api_transport-clickatell_id_delete',
      responses: {
        '204': { description: 'TransportClickatell resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportClickatell resource.',
      tags: ['TransportClickatell'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-contact-everyone',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportContactEveryone resources.',
      operationId: 'api_transport-contact-everyone_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportContactEveryoneGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportContactEveryoneJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportContactEveryoneGetSchema)),
              ),
            },
          },
          description: 'TransportContactEveryone collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportContactEveryone resources.',
      tags: ['TransportContactEveryone'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-contact-everyone',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema)),
            },
          },
          description: 'TransportContactEveryone resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportContactEveryone resource.',
      tags: ['TransportContactEveryone'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportContactEveryonePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-contact-everyone/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema)),
            },
          },
          description: 'TransportContactEveryone resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportContactEveryone resource.',
      tags: ['TransportContactEveryone'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-contact-everyone/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema)),
            },
          },
          description: 'TransportContactEveryone resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportContactEveryone resource.',
      tags: ['TransportContactEveryone'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportContactEveryonePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-contact-everyone/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportContactEveryone resource.',
      operationId: 'api_transport-contact-everyone_id_delete',
      responses: {
        '204': { description: 'TransportContactEveryone resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportContactEveryone resource.',
      tags: ['TransportContactEveryone'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-discord',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportDiscord resources.',
      operationId: 'api_transport-discord_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportDiscordGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportDiscordJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportDiscordGetSchema))),
            },
          },
          description: 'TransportDiscord collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportDiscord resources.',
      tags: ['TransportDiscord'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-discord',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportDiscord resource.',
      operationId: 'api_transport-discord_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportDiscordGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportDiscordJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportDiscordGetSchema)) },
          },
          description: 'TransportDiscord resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportDiscord resource.',
      tags: ['TransportDiscord'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportDiscordPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-discord/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportDiscord resource.',
      operationId: 'api_transport-discord_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportDiscordGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportDiscordJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportDiscordGetSchema)) },
          },
          description: 'TransportDiscord resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportDiscord resource.',
      tags: ['TransportDiscord'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-discord/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportDiscord resource.',
      operationId: 'api_transport-discord_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportDiscordGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportDiscordJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportDiscordGetSchema)) },
          },
          description: 'TransportDiscord resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportDiscord resource.',
      tags: ['TransportDiscord'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportDiscordPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-discord/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportDiscord resource.',
      operationId: 'api_transport-discord_id_delete',
      responses: {
        '204': { description: 'TransportDiscord resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportDiscord resource.',
      tags: ['TransportDiscord'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-email',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportEmail resources.',
      operationId: 'api_transport-email_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportEmailGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportEmailJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportEmailGetSchema))),
            },
          },
          description: 'TransportEmail collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportEmail resources.',
      tags: ['TransportEmail'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-email',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportEmail resource.',
      operationId: 'api_transport-email_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEmailGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEmailJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportEmailGetSchema)) },
          },
          description: 'TransportEmail resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportEmail resource.',
      tags: ['TransportEmail'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportEmailPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-email/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportEmail resource.',
      operationId: 'api_transport-email_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEmailGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEmailJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportEmailGetSchema)) },
          },
          description: 'TransportEmail resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportEmail resource.',
      tags: ['TransportEmail'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-email/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportEmail resource.',
      operationId: 'api_transport-email_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEmailGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEmailJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportEmailGetSchema)) },
          },
          description: 'TransportEmail resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportEmail resource.',
      tags: ['TransportEmail'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportEmailPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-email/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportEmail resource.',
      operationId: 'api_transport-email_id_delete',
      responses: {
        '204': { description: 'TransportEmail resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportEmail resource.',
      tags: ['TransportEmail'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-engagespot',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportEngagespot resources.',
      operationId: 'api_transport-engagespot_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportEngagespotGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportEngagespotJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportEngagespotGetSchema)),
              ),
            },
          },
          description: 'TransportEngagespot collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportEngagespot resources.',
      tags: ['TransportEngagespot'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-engagespot',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotGetSchema)),
            },
          },
          description: 'TransportEngagespot resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportEngagespot resource.',
      tags: ['TransportEngagespot'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportEngagespotPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-engagespot/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotGetSchema)),
            },
          },
          description: 'TransportEngagespot resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportEngagespot resource.',
      tags: ['TransportEngagespot'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-engagespot/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEngagespotGetSchema)),
            },
          },
          description: 'TransportEngagespot resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportEngagespot resource.',
      tags: ['TransportEngagespot'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportEngagespotPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-engagespot/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportEngagespot resource.',
      operationId: 'api_transport-engagespot_id_delete',
      responses: {
        '204': { description: 'TransportEngagespot resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportEngagespot resource.',
      tags: ['TransportEngagespot'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-esendex',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportEsendex resources.',
      operationId: 'api_transport-esendex_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportEsendexGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportEsendexJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportEsendexGetSchema))),
            },
          },
          description: 'TransportEsendex collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportEsendex resources.',
      tags: ['TransportEsendex'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-esendex',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportEsendex resource.',
      operationId: 'api_transport-esendex_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEsendexGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEsendexJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportEsendexGetSchema)) },
          },
          description: 'TransportEsendex resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportEsendex resource.',
      tags: ['TransportEsendex'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportEsendexPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-esendex/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportEsendex resource.',
      operationId: 'api_transport-esendex_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEsendexGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEsendexJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportEsendexGetSchema)) },
          },
          description: 'TransportEsendex resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportEsendex resource.',
      tags: ['TransportEsendex'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-esendex/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportEsendex resource.',
      operationId: 'api_transport-esendex_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEsendexGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportEsendexJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportEsendexGetSchema)) },
          },
          description: 'TransportEsendex resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportEsendex resource.',
      tags: ['TransportEsendex'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportEsendexPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-esendex/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportEsendex resource.',
      operationId: 'api_transport-esendex_id_delete',
      responses: {
        '204': { description: 'TransportEsendex resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportEsendex resource.',
      tags: ['TransportEsendex'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-expo',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportExpo resources.',
      operationId: 'api_transport-expo_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportExpoGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportExpoJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportExpoGetSchema))),
            },
          },
          description: 'TransportExpo collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportExpo resources.',
      tags: ['TransportExpo'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-expo',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportExpo resource.',
      operationId: 'api_transport-expo_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportExpoGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportExpoJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportExpoGetSchema)) },
          },
          description: 'TransportExpo resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportExpo resource.',
      tags: ['TransportExpo'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportExpoPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-expo/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportExpo resource.',
      operationId: 'api_transport-expo_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportExpoGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportExpoJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportExpoGetSchema)) },
          },
          description: 'TransportExpo resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportExpo resource.',
      tags: ['TransportExpo'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-expo/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportExpo resource.',
      operationId: 'api_transport-expo_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportExpoGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportExpoJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportExpoGetSchema)) },
          },
          description: 'TransportExpo resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportExpo resource.',
      tags: ['TransportExpo'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportExpoPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-expo/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportExpo resource.',
      operationId: 'api_transport-expo_id_delete',
      responses: {
        '204': { description: 'TransportExpo resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportExpo resource.',
      tags: ['TransportExpo'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-firebase',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportFirebase resources.',
      operationId: 'api_transport-firebase_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportFirebaseGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportFirebaseJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportFirebaseGetSchema))),
            },
          },
          description: 'TransportFirebase collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportFirebase resources.',
      tags: ['TransportFirebase'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-firebase',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportFirebase resource.',
      operationId: 'api_transport-firebase_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseGetSchema)),
            },
          },
          description: 'TransportFirebase resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportFirebase resource.',
      tags: ['TransportFirebase'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportFirebasePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-firebase/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportFirebase resource.',
      operationId: 'api_transport-firebase_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseGetSchema)),
            },
          },
          description: 'TransportFirebase resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportFirebase resource.',
      tags: ['TransportFirebase'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-firebase/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportFirebase resource.',
      operationId: 'api_transport-firebase_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFirebaseGetSchema)),
            },
          },
          description: 'TransportFirebase resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportFirebase resource.',
      tags: ['TransportFirebase'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportFirebasePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-firebase/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportFirebase resource.',
      operationId: 'api_transport-firebase_id_delete',
      responses: {
        '204': { description: 'TransportFirebase resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportFirebase resource.',
      tags: ['TransportFirebase'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-forty-six-elks',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportFortySixElks resources.',
      operationId: 'api_transport-forty-six-elks_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportFortySixElksGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportFortySixElksJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportFortySixElksGetSchema)),
              ),
            },
          },
          description: 'TransportFortySixElks collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportFortySixElks resources.',
      tags: ['TransportFortySixElks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-forty-six-elks',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema)),
            },
          },
          description: 'TransportFortySixElks resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportFortySixElks resource.',
      tags: ['TransportFortySixElks'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportFortySixElksPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-forty-six-elks/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema)),
            },
          },
          description: 'TransportFortySixElks resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportFortySixElks resource.',
      tags: ['TransportFortySixElks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-forty-six-elks/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema)),
            },
          },
          description: 'TransportFortySixElks resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportFortySixElks resource.',
      tags: ['TransportFortySixElks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportFortySixElksPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-forty-six-elks/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportFortySixElks resource.',
      operationId: 'api_transport-forty-six-elks_id_delete',
      responses: {
        '204': { description: 'TransportFortySixElks resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportFortySixElks resource.',
      tags: ['TransportFortySixElks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-free-mobile',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportFreeMobile resources.',
      operationId: 'api_transport-free-mobile_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportFreeMobileGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportFreeMobileJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportFreeMobileGetSchema)),
              ),
            },
          },
          description: 'TransportFreeMobile collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportFreeMobile resources.',
      tags: ['TransportFreeMobile'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-free-mobile',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema)),
            },
          },
          description: 'TransportFreeMobile resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportFreeMobile resource.',
      tags: ['TransportFreeMobile'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportFreeMobilePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-free-mobile/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema)),
            },
          },
          description: 'TransportFreeMobile resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportFreeMobile resource.',
      tags: ['TransportFreeMobile'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-free-mobile/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema)),
            },
          },
          description: 'TransportFreeMobile resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportFreeMobile resource.',
      tags: ['TransportFreeMobile'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportFreeMobilePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-free-mobile/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportFreeMobile resource.',
      operationId: 'api_transport-free-mobile_id_delete',
      responses: {
        '204': { description: 'TransportFreeMobile resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportFreeMobile resource.',
      tags: ['TransportFreeMobile'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-freshdesk',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportFreshdesk resources.',
      operationId: 'api_transport-freshdesk_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportFreshdeskGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportFreshdeskJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportFreshdeskGetSchema)),
              ),
            },
          },
          description: 'TransportFreshdesk collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportFreshdesk resources.',
      tags: ['TransportFreshdesk'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-freshdesk',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema)),
            },
          },
          description: 'TransportFreshdesk resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportFreshdesk resource.',
      tags: ['TransportFreshdesk'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportFreshdeskPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-freshdesk/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema)),
            },
          },
          description: 'TransportFreshdesk resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportFreshdesk resource.',
      tags: ['TransportFreshdesk'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-freshdesk/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema)),
            },
          },
          description: 'TransportFreshdesk resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportFreshdesk resource.',
      tags: ['TransportFreshdesk'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportFreshdeskPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-freshdesk/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportFreshdesk resource.',
      operationId: 'api_transport-freshdesk_id_delete',
      responses: {
        '204': { description: 'TransportFreshdesk resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportFreshdesk resource.',
      tags: ['TransportFreshdesk'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gateway-api',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportGatewayApi resources.',
      operationId: 'api_transport-gateway-api_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportGatewayApiGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportGatewayApiJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportGatewayApiGetSchema)),
              ),
            },
          },
          description: 'TransportGatewayApi collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportGatewayApi resources.',
      tags: ['TransportGatewayApi'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-gateway-api',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema)),
            },
          },
          description: 'TransportGatewayApi resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportGatewayApi resource.',
      tags: ['TransportGatewayApi'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportGatewayApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gateway-api/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema)),
            },
          },
          description: 'TransportGatewayApi resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportGatewayApi resource.',
      tags: ['TransportGatewayApi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-gateway-api/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema)),
            },
          },
          description: 'TransportGatewayApi resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportGatewayApi resource.',
      tags: ['TransportGatewayApi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportGatewayApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-gateway-api/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportGatewayApi resource.',
      operationId: 'api_transport-gateway-api_id_delete',
      responses: {
        '204': { description: 'TransportGatewayApi resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportGatewayApi resource.',
      tags: ['TransportGatewayApi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gitter',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportGitter resources.',
      operationId: 'api_transport-gitter_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportGitterGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportGitterJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportGitterGetSchema))),
            },
          },
          description: 'TransportGitter collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportGitter resources.',
      tags: ['TransportGitter'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-gitter',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportGitter resource.',
      operationId: 'api_transport-gitter_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGitterGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGitterJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportGitterGetSchema)) },
          },
          description: 'TransportGitter resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportGitter resource.',
      tags: ['TransportGitter'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportGitterPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gitter/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportGitter resource.',
      operationId: 'api_transport-gitter_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGitterGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGitterJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportGitterGetSchema)) },
          },
          description: 'TransportGitter resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportGitter resource.',
      tags: ['TransportGitter'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-gitter/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportGitter resource.',
      operationId: 'api_transport-gitter_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGitterGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGitterJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportGitterGetSchema)) },
          },
          description: 'TransportGitter resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportGitter resource.',
      tags: ['TransportGitter'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportGitterPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-gitter/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportGitter resource.',
      operationId: 'api_transport-gitter_id_delete',
      responses: {
        '204': { description: 'TransportGitter resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportGitter resource.',
      tags: ['TransportGitter'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-google-chat',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportGoogleChat resources.',
      operationId: 'api_transport-google-chat_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportGoogleChatGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportGoogleChatJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportGoogleChatGetSchema)),
              ),
            },
          },
          description: 'TransportGoogleChat collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportGoogleChat resources.',
      tags: ['TransportGoogleChat'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-google-chat',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema)),
            },
          },
          description: 'TransportGoogleChat resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportGoogleChat resource.',
      tags: ['TransportGoogleChat'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportGoogleChatPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-google-chat/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema)),
            },
          },
          description: 'TransportGoogleChat resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportGoogleChat resource.',
      tags: ['TransportGoogleChat'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-google-chat/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema)),
            },
          },
          description: 'TransportGoogleChat resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportGoogleChat resource.',
      tags: ['TransportGoogleChat'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportGoogleChatPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-google-chat/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportGoogleChat resource.',
      operationId: 'api_transport-google-chat_id_delete',
      responses: {
        '204': { description: 'TransportGoogleChat resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportGoogleChat resource.',
      tags: ['TransportGoogleChat'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gotify',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportGotify resources.',
      operationId: 'api_transport-gotify_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportGotifyGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportGotifyJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportGotifyGetSchema))),
            },
          },
          description: 'TransportGotify collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportGotify resources.',
      tags: ['TransportGotify'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-gotify',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportGotify resource.',
      operationId: 'api_transport-gotify_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGotifyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGotifyJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportGotifyGetSchema)) },
          },
          description: 'TransportGotify resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportGotify resource.',
      tags: ['TransportGotify'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportGotifyPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gotify/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportGotify resource.',
      operationId: 'api_transport-gotify_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGotifyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGotifyJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportGotifyGetSchema)) },
          },
          description: 'TransportGotify resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportGotify resource.',
      tags: ['TransportGotify'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-gotify/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportGotify resource.',
      operationId: 'api_transport-gotify_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGotifyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportGotifyJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportGotifyGetSchema)) },
          },
          description: 'TransportGotify resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportGotify resource.',
      tags: ['TransportGotify'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportGotifyPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-gotify/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportGotify resource.',
      operationId: 'api_transport-gotify_id_delete',
      responses: {
        '204': { description: 'TransportGotify resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportGotify resource.',
      tags: ['TransportGotify'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-help-scout',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportHelpScout resources.',
      operationId: 'api_transport-help-scout_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportHelpScoutGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportHelpScoutJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportHelpScoutGetSchema)),
              ),
            },
          },
          description: 'TransportHelpScout collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportHelpScout resources.',
      tags: ['TransportHelpScout'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-help-scout',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema)),
            },
          },
          description: 'TransportHelpScout resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportHelpScout resource.',
      tags: ['TransportHelpScout'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportHelpScoutPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-help-scout/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema)),
            },
          },
          description: 'TransportHelpScout resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportHelpScout resource.',
      tags: ['TransportHelpScout'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-help-scout/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema)),
            },
          },
          description: 'TransportHelpScout resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportHelpScout resource.',
      tags: ['TransportHelpScout'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportHelpScoutPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-help-scout/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportHelpScout resource.',
      operationId: 'api_transport-help-scout_id_delete',
      responses: {
        '204': { description: 'TransportHelpScout resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportHelpScout resource.',
      tags: ['TransportHelpScout'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-infobip',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportInfobip resources.',
      operationId: 'api_transport-infobip_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportInfobipGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportInfobipJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportInfobipGetSchema))),
            },
          },
          description: 'TransportInfobip collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportInfobip resources.',
      tags: ['TransportInfobip'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-infobip',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportInfobip resource.',
      operationId: 'api_transport-infobip_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportInfobipGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportInfobipJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportInfobipGetSchema)) },
          },
          description: 'TransportInfobip resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportInfobip resource.',
      tags: ['TransportInfobip'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportInfobipPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-infobip/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportInfobip resource.',
      operationId: 'api_transport-infobip_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportInfobipGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportInfobipJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportInfobipGetSchema)) },
          },
          description: 'TransportInfobip resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportInfobip resource.',
      tags: ['TransportInfobip'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-infobip/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportInfobip resource.',
      operationId: 'api_transport-infobip_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportInfobipGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportInfobipJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportInfobipGetSchema)) },
          },
          description: 'TransportInfobip resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportInfobip resource.',
      tags: ['TransportInfobip'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportInfobipPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-infobip/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportInfobip resource.',
      operationId: 'api_transport-infobip_id_delete',
      responses: {
        '204': { description: 'TransportInfobip resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportInfobip resource.',
      tags: ['TransportInfobip'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-iqsms',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportIqsms resources.',
      operationId: 'api_transport-iqsms_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportIqsmsGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportIqsmsJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportIqsmsGetSchema))),
            },
          },
          description: 'TransportIqsms collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportIqsms resources.',
      tags: ['TransportIqsms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-iqsms',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportIqsms resource.',
      operationId: 'api_transport-iqsms_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsGetSchema)) },
          },
          description: 'TransportIqsms resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportIqsms resource.',
      tags: ['TransportIqsms'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportIqsmsPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-iqsms/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportIqsms resource.',
      operationId: 'api_transport-iqsms_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsGetSchema)) },
          },
          description: 'TransportIqsms resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportIqsms resource.',
      tags: ['TransportIqsms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-iqsms/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportIqsms resource.',
      operationId: 'api_transport-iqsms_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportIqsmsGetSchema)) },
          },
          description: 'TransportIqsms resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportIqsms resource.',
      tags: ['TransportIqsms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportIqsmsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-iqsms/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportIqsms resource.',
      operationId: 'api_transport-iqsms_id_delete',
      responses: {
        '204': { description: 'TransportIqsms resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportIqsms resource.',
      tags: ['TransportIqsms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-kaz-info-teh',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportKazInfoTeh resources.',
      operationId: 'api_transport-kaz-info-teh_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportKazInfoTehGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportKazInfoTehJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportKazInfoTehGetSchema)),
              ),
            },
          },
          description: 'TransportKazInfoTeh collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportKazInfoTeh resources.',
      tags: ['TransportKazInfoTeh'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-kaz-info-teh',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema)),
            },
          },
          description: 'TransportKazInfoTeh resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportKazInfoTeh resource.',
      tags: ['TransportKazInfoTeh'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportKazInfoTehPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-kaz-info-teh/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema)),
            },
          },
          description: 'TransportKazInfoTeh resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportKazInfoTeh resource.',
      tags: ['TransportKazInfoTeh'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-kaz-info-teh/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema)),
            },
          },
          description: 'TransportKazInfoTeh resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportKazInfoTeh resource.',
      tags: ['TransportKazInfoTeh'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportKazInfoTehPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-kaz-info-teh/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportKazInfoTeh resource.',
      operationId: 'api_transport-kaz-info-teh_id_delete',
      responses: {
        '204': { description: 'TransportKazInfoTeh resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportKazInfoTeh resource.',
      tags: ['TransportKazInfoTeh'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-light-sms',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportLightSms resources.',
      operationId: 'api_transport-light-sms_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportLightSmsGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportLightSmsJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportLightSmsGetSchema))),
            },
          },
          description: 'TransportLightSms collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportLightSms resources.',
      tags: ['TransportLightSms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-light-sms',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportLightSms resource.',
      operationId: 'api_transport-light-sms_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsGetSchema)),
            },
          },
          description: 'TransportLightSms resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportLightSms resource.',
      tags: ['TransportLightSms'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportLightSmsPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-light-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportLightSms resource.',
      operationId: 'api_transport-light-sms_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsGetSchema)),
            },
          },
          description: 'TransportLightSms resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportLightSms resource.',
      tags: ['TransportLightSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-light-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportLightSms resource.',
      operationId: 'api_transport-light-sms_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLightSmsGetSchema)),
            },
          },
          description: 'TransportLightSms resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportLightSms resource.',
      tags: ['TransportLightSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportLightSmsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-light-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportLightSms resource.',
      operationId: 'api_transport-light-sms_id_delete',
      responses: {
        '204': { description: 'TransportLightSms resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportLightSms resource.',
      tags: ['TransportLightSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-line-notify',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportLineNotify resources.',
      operationId: 'api_transport-line-notify_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportLineNotifyGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportLineNotifyJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportLineNotifyGetSchema)),
              ),
            },
          },
          description: 'TransportLineNotify collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportLineNotify resources.',
      tags: ['TransportLineNotify'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-line-notify',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema)),
            },
          },
          description: 'TransportLineNotify resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportLineNotify resource.',
      tags: ['TransportLineNotify'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportLineNotifyPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-line-notify/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema)),
            },
          },
          description: 'TransportLineNotify resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportLineNotify resource.',
      tags: ['TransportLineNotify'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-line-notify/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema)),
            },
          },
          description: 'TransportLineNotify resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportLineNotify resource.',
      tags: ['TransportLineNotify'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportLineNotifyPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-line-notify/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportLineNotify resource.',
      operationId: 'api_transport-line-notify_id_delete',
      responses: {
        '204': { description: 'TransportLineNotify resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportLineNotify resource.',
      tags: ['TransportLineNotify'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-linked-in',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportLinkedIn resources.',
      operationId: 'api_transport-linked-in_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportLinkedInGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportLinkedInJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportLinkedInGetSchema))),
            },
          },
          description: 'TransportLinkedIn collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportLinkedIn resources.',
      tags: ['TransportLinkedIn'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-linked-in',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInGetSchema)),
            },
          },
          description: 'TransportLinkedIn resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportLinkedIn resource.',
      tags: ['TransportLinkedIn'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportLinkedInPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-linked-in/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInGetSchema)),
            },
          },
          description: 'TransportLinkedIn resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportLinkedIn resource.',
      tags: ['TransportLinkedIn'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-linked-in/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportLinkedInGetSchema)),
            },
          },
          description: 'TransportLinkedIn resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportLinkedIn resource.',
      tags: ['TransportLinkedIn'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportLinkedInPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-linked-in/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportLinkedIn resource.',
      operationId: 'api_transport-linked-in_id_delete',
      responses: {
        '204': { description: 'TransportLinkedIn resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportLinkedIn resource.',
      tags: ['TransportLinkedIn'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mailjet',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMailjet resources.',
      operationId: 'api_transport-mailjet_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMailjetGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMailjetJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMailjetGetSchema))),
            },
          },
          description: 'TransportMailjet collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMailjet resources.',
      tags: ['TransportMailjet'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-mailjet',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMailjet resource.',
      operationId: 'api_transport-mailjet_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMailjetGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMailjetJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMailjetGetSchema)) },
          },
          description: 'TransportMailjet resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMailjet resource.',
      tags: ['TransportMailjet'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMailjetPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mailjet/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMailjet resource.',
      operationId: 'api_transport-mailjet_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMailjetGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMailjetJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMailjetGetSchema)) },
          },
          description: 'TransportMailjet resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMailjet resource.',
      tags: ['TransportMailjet'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mailjet/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMailjet resource.',
      operationId: 'api_transport-mailjet_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMailjetGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMailjetJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMailjetGetSchema)) },
          },
          description: 'TransportMailjet resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMailjet resource.',
      tags: ['TransportMailjet'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMailjetPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mailjet/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMailjet resource.',
      operationId: 'api_transport-mailjet_id_delete',
      responses: {
        '204': { description: 'TransportMailjet resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMailjet resource.',
      tags: ['TransportMailjet'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mastodon',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMastodon resources.',
      operationId: 'api_transport-mastodon_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMastodonGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMastodonJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMastodonGetSchema))),
            },
          },
          description: 'TransportMastodon collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMastodon resources.',
      tags: ['TransportMastodon'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-mastodon',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMastodon resource.',
      operationId: 'api_transport-mastodon_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonGetSchema)),
            },
          },
          description: 'TransportMastodon resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMastodon resource.',
      tags: ['TransportMastodon'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMastodonPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mastodon/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMastodon resource.',
      operationId: 'api_transport-mastodon_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonGetSchema)),
            },
          },
          description: 'TransportMastodon resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMastodon resource.',
      tags: ['TransportMastodon'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mastodon/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMastodon resource.',
      operationId: 'api_transport-mastodon_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMastodonGetSchema)),
            },
          },
          description: 'TransportMastodon resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMastodon resource.',
      tags: ['TransportMastodon'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMastodonPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mastodon/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMastodon resource.',
      operationId: 'api_transport-mastodon_id_delete',
      responses: {
        '204': { description: 'TransportMastodon resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMastodon resource.',
      tags: ['TransportMastodon'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mattermost',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMattermost resources.',
      operationId: 'api_transport-mattermost_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMattermostGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMattermostJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMattermostGetSchema)),
              ),
            },
          },
          description: 'TransportMattermost collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMattermost resources.',
      tags: ['TransportMattermost'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-mattermost',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMattermost resource.',
      operationId: 'api_transport-mattermost_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostGetSchema)),
            },
          },
          description: 'TransportMattermost resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMattermost resource.',
      tags: ['TransportMattermost'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMattermostPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mattermost/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMattermost resource.',
      operationId: 'api_transport-mattermost_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostGetSchema)),
            },
          },
          description: 'TransportMattermost resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMattermost resource.',
      tags: ['TransportMattermost'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mattermost/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMattermost resource.',
      operationId: 'api_transport-mattermost_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMattermostGetSchema)),
            },
          },
          description: 'TransportMattermost resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMattermost resource.',
      tags: ['TransportMattermost'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMattermostPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mattermost/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMattermost resource.',
      operationId: 'api_transport-mattermost_id_delete',
      responses: {
        '204': { description: 'TransportMattermost resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMattermost resource.',
      tags: ['TransportMattermost'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mercure',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMercure resources.',
      operationId: 'api_transport-mercure_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMercureGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMercureJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMercureGetSchema))),
            },
          },
          description: 'TransportMercure collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMercure resources.',
      tags: ['TransportMercure'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-mercure',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMercure resource.',
      operationId: 'api_transport-mercure_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMercureGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMercureJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMercureGetSchema)) },
          },
          description: 'TransportMercure resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMercure resource.',
      tags: ['TransportMercure'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMercurePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mercure/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMercure resource.',
      operationId: 'api_transport-mercure_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMercureGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMercureJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMercureGetSchema)) },
          },
          description: 'TransportMercure resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMercure resource.',
      tags: ['TransportMercure'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mercure/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMercure resource.',
      operationId: 'api_transport-mercure_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMercureGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMercureJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMercureGetSchema)) },
          },
          description: 'TransportMercure resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMercure resource.',
      tags: ['TransportMercure'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMercurePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mercure/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMercure resource.',
      operationId: 'api_transport-mercure_id_delete',
      responses: {
        '204': { description: 'TransportMercure resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMercure resource.',
      tags: ['TransportMercure'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-bird',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMessageBird resources.',
      operationId: 'api_transport-message-bird_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMessageBirdGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMessageBirdJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMessageBirdGetSchema)),
              ),
            },
          },
          description: 'TransportMessageBird collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMessageBird resources.',
      tags: ['TransportMessageBird'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-message-bird',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema)),
            },
          },
          description: 'TransportMessageBird resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMessageBird resource.',
      tags: ['TransportMessageBird'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMessageBirdPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-bird/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema)),
            },
          },
          description: 'TransportMessageBird resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMessageBird resource.',
      tags: ['TransportMessageBird'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-message-bird/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema)),
            },
          },
          description: 'TransportMessageBird resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMessageBird resource.',
      tags: ['TransportMessageBird'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMessageBirdPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-message-bird/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMessageBird resource.',
      operationId: 'api_transport-message-bird_id_delete',
      responses: {
        '204': { description: 'TransportMessageBird resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMessageBird resource.',
      tags: ['TransportMessageBird'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-media',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMessageMedia resources.',
      operationId: 'api_transport-message-media_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMessageMediaGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMessageMediaJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMessageMediaGetSchema)),
              ),
            },
          },
          description: 'TransportMessageMedia collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMessageMedia resources.',
      tags: ['TransportMessageMedia'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-message-media',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema)),
            },
          },
          description: 'TransportMessageMedia resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMessageMedia resource.',
      tags: ['TransportMessageMedia'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMessageMediaPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-media/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema)),
            },
          },
          description: 'TransportMessageMedia resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMessageMedia resource.',
      tags: ['TransportMessageMedia'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-message-media/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema)),
            },
          },
          description: 'TransportMessageMedia resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMessageMedia resource.',
      tags: ['TransportMessageMedia'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMessageMediaPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-message-media/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMessageMedia resource.',
      operationId: 'api_transport-message-media_id_delete',
      responses: {
        '204': { description: 'TransportMessageMedia resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMessageMedia resource.',
      tags: ['TransportMessageMedia'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-microsoft-teams',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMicrosoftTeams resources.',
      operationId: 'api_transport-microsoft-teams_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMicrosoftTeamsGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMicrosoftTeamsJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportMicrosoftTeamsGetSchema)),
              ),
            },
          },
          description: 'TransportMicrosoftTeams collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMicrosoftTeams resources.',
      tags: ['TransportMicrosoftTeams'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-microsoft-teams',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema)),
            },
          },
          description: 'TransportMicrosoftTeams resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMicrosoftTeams resource.',
      tags: ['TransportMicrosoftTeams'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMicrosoftTeamsPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-microsoft-teams/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema)),
            },
          },
          description: 'TransportMicrosoftTeams resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMicrosoftTeams resource.',
      tags: ['TransportMicrosoftTeams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-microsoft-teams/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema)),
            },
          },
          description: 'TransportMicrosoftTeams resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMicrosoftTeams resource.',
      tags: ['TransportMicrosoftTeams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMicrosoftTeamsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-microsoft-teams/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMicrosoftTeams resource.',
      operationId: 'api_transport-microsoft-teams_id_delete',
      responses: {
        '204': { description: 'TransportMicrosoftTeams resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMicrosoftTeams resource.',
      tags: ['TransportMicrosoftTeams'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mobyt',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportMobyt resources.',
      operationId: 'api_transport-mobyt_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMobytGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportMobytJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportMobytGetSchema))),
            },
          },
          description: 'TransportMobyt collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportMobyt resources.',
      tags: ['TransportMobyt'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-mobyt',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportMobyt resource.',
      operationId: 'api_transport-mobyt_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMobytGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMobytJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMobytGetSchema)) },
          },
          description: 'TransportMobyt resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportMobyt resource.',
      tags: ['TransportMobyt'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportMobytPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mobyt/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportMobyt resource.',
      operationId: 'api_transport-mobyt_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMobytGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMobytJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMobytGetSchema)) },
          },
          description: 'TransportMobyt resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportMobyt resource.',
      tags: ['TransportMobyt'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mobyt/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportMobyt resource.',
      operationId: 'api_transport-mobyt_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMobytGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportMobytJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportMobytGetSchema)) },
          },
          description: 'TransportMobyt resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportMobyt resource.',
      tags: ['TransportMobyt'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportMobytPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mobyt/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportMobyt resource.',
      operationId: 'api_transport-mobyt_id_delete',
      responses: {
        '204': { description: 'TransportMobyt resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportMobyt resource.',
      tags: ['TransportMobyt'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-octopush',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportOctopush resources.',
      operationId: 'api_transport-octopush_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportOctopushGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportOctopushJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportOctopushGetSchema))),
            },
          },
          description: 'TransportOctopush collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportOctopush resources.',
      tags: ['TransportOctopush'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-octopush',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportOctopush resource.',
      operationId: 'api_transport-octopush_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushGetSchema)),
            },
          },
          description: 'TransportOctopush resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportOctopush resource.',
      tags: ['TransportOctopush'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportOctopushPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-octopush/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportOctopush resource.',
      operationId: 'api_transport-octopush_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushGetSchema)),
            },
          },
          description: 'TransportOctopush resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportOctopush resource.',
      tags: ['TransportOctopush'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-octopush/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportOctopush resource.',
      operationId: 'api_transport-octopush_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOctopushGetSchema)),
            },
          },
          description: 'TransportOctopush resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportOctopush resource.',
      tags: ['TransportOctopush'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportOctopushPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-octopush/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportOctopush resource.',
      operationId: 'api_transport-octopush_id_delete',
      responses: {
        '204': { description: 'TransportOctopush resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportOctopush resource.',
      tags: ['TransportOctopush'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-one-signal',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportOneSignal resources.',
      operationId: 'api_transport-one-signal_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportOneSignalGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportOneSignalJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportOneSignalGetSchema)),
              ),
            },
          },
          description: 'TransportOneSignal collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportOneSignal resources.',
      tags: ['TransportOneSignal'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-one-signal',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalGetSchema)),
            },
          },
          description: 'TransportOneSignal resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportOneSignal resource.',
      tags: ['TransportOneSignal'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportOneSignalPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-one-signal/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalGetSchema)),
            },
          },
          description: 'TransportOneSignal resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportOneSignal resource.',
      tags: ['TransportOneSignal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-one-signal/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOneSignalGetSchema)),
            },
          },
          description: 'TransportOneSignal resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportOneSignal resource.',
      tags: ['TransportOneSignal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportOneSignalPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-one-signal/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportOneSignal resource.',
      operationId: 'api_transport-one-signal_id_delete',
      responses: {
        '204': { description: 'TransportOneSignal resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportOneSignal resource.',
      tags: ['TransportOneSignal'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-opsgenie',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportOpsgenie resources.',
      operationId: 'api_transport-opsgenie_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportOpsgenieGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportOpsgenieJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportOpsgenieGetSchema))),
            },
          },
          description: 'TransportOpsgenie collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportOpsgenie resources.',
      tags: ['TransportOpsgenie'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-opsgenie',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema)),
            },
          },
          description: 'TransportOpsgenie resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportOpsgenie resource.',
      tags: ['TransportOpsgenie'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportOpsgeniePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-opsgenie/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema)),
            },
          },
          description: 'TransportOpsgenie resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportOpsgenie resource.',
      tags: ['TransportOpsgenie'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-opsgenie/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema)),
            },
          },
          description: 'TransportOpsgenie resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportOpsgenie resource.',
      tags: ['TransportOpsgenie'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportOpsgeniePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-opsgenie/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportOpsgenie resource.',
      operationId: 'api_transport-opsgenie_id_delete',
      responses: {
        '204': { description: 'TransportOpsgenie resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportOpsgenie resource.',
      tags: ['TransportOpsgenie'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-orange-sms',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportOrangeSms resources.',
      operationId: 'api_transport-orange-sms_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportOrangeSmsGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportOrangeSmsJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportOrangeSmsGetSchema)),
              ),
            },
          },
          description: 'TransportOrangeSms collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportOrangeSms resources.',
      tags: ['TransportOrangeSms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-orange-sms',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema)),
            },
          },
          description: 'TransportOrangeSms resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportOrangeSms resource.',
      tags: ['TransportOrangeSms'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportOrangeSmsPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-orange-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema)),
            },
          },
          description: 'TransportOrangeSms resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportOrangeSms resource.',
      tags: ['TransportOrangeSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-orange-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema)),
            },
          },
          description: 'TransportOrangeSms resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportOrangeSms resource.',
      tags: ['TransportOrangeSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportOrangeSmsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-orange-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportOrangeSms resource.',
      operationId: 'api_transport-orange-sms_id_delete',
      responses: {
        '204': { description: 'TransportOrangeSms resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportOrangeSms resource.',
      tags: ['TransportOrangeSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-ovh-cloud',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportOvhCloud resources.',
      operationId: 'api_transport-ovh-cloud_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportOvhCloudGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportOvhCloudJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportOvhCloudGetSchema))),
            },
          },
          description: 'TransportOvhCloud collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportOvhCloud resources.',
      tags: ['TransportOvhCloud'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-ovh-cloud',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema)),
            },
          },
          description: 'TransportOvhCloud resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportOvhCloud resource.',
      tags: ['TransportOvhCloud'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportOvhCloudPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-ovh-cloud/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema)),
            },
          },
          description: 'TransportOvhCloud resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportOvhCloud resource.',
      tags: ['TransportOvhCloud'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-ovh-cloud/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema)),
            },
          },
          description: 'TransportOvhCloud resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportOvhCloud resource.',
      tags: ['TransportOvhCloud'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportOvhCloudPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-ovh-cloud/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportOvhCloud resource.',
      operationId: 'api_transport-ovh-cloud_id_delete',
      responses: {
        '204': { description: 'TransportOvhCloud resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportOvhCloud resource.',
      tags: ['TransportOvhCloud'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pager-duty',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportPagerDuty resources.',
      operationId: 'api_transport-pager-duty_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportPagerDutyGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportPagerDutyJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportPagerDutyGetSchema)),
              ),
            },
          },
          description: 'TransportPagerDuty collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportPagerDuty resources.',
      tags: ['TransportPagerDuty'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-pager-duty',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema)),
            },
          },
          description: 'TransportPagerDuty resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportPagerDuty resource.',
      tags: ['TransportPagerDuty'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportPagerDutyPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pager-duty/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema)),
            },
          },
          description: 'TransportPagerDuty resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportPagerDuty resource.',
      tags: ['TransportPagerDuty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pager-duty/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema)),
            },
          },
          description: 'TransportPagerDuty resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportPagerDuty resource.',
      tags: ['TransportPagerDuty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportPagerDutyPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pager-duty/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportPagerDuty resource.',
      operationId: 'api_transport-pager-duty_id_delete',
      responses: {
        '204': { description: 'TransportPagerDuty resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportPagerDuty resource.',
      tags: ['TransportPagerDuty'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pager-tree',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportPagerTree resources.',
      operationId: 'api_transport-pager-tree_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportPagerTreeGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportPagerTreeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportPagerTreeGetSchema)),
              ),
            },
          },
          description: 'TransportPagerTree collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportPagerTree resources.',
      tags: ['TransportPagerTree'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-pager-tree',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema)),
            },
          },
          description: 'TransportPagerTree resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportPagerTree resource.',
      tags: ['TransportPagerTree'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportPagerTreePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pager-tree/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema)),
            },
          },
          description: 'TransportPagerTree resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportPagerTree resource.',
      tags: ['TransportPagerTree'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pager-tree/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema)),
            },
          },
          description: 'TransportPagerTree resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportPagerTree resource.',
      tags: ['TransportPagerTree'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportPagerTreePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pager-tree/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportPagerTree resource.',
      operationId: 'api_transport-pager-tree_id_delete',
      responses: {
        '204': { description: 'TransportPagerTree resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportPagerTree resource.',
      tags: ['TransportPagerTree'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-plivo',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportPlivo resources.',
      operationId: 'api_transport-plivo_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportPlivoGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportPlivoJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportPlivoGetSchema))),
            },
          },
          description: 'TransportPlivo collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportPlivo resources.',
      tags: ['TransportPlivo'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-plivo',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportPlivo resource.',
      operationId: 'api_transport-plivo_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPlivoGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPlivoJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportPlivoGetSchema)) },
          },
          description: 'TransportPlivo resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportPlivo resource.',
      tags: ['TransportPlivo'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportPlivoPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-plivo/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportPlivo resource.',
      operationId: 'api_transport-plivo_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPlivoGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPlivoJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportPlivoGetSchema)) },
          },
          description: 'TransportPlivo resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportPlivo resource.',
      tags: ['TransportPlivo'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-plivo/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportPlivo resource.',
      operationId: 'api_transport-plivo_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPlivoGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPlivoJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportPlivoGetSchema)) },
          },
          description: 'TransportPlivo resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportPlivo resource.',
      tags: ['TransportPlivo'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportPlivoPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-plivo/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportPlivo resource.',
      operationId: 'api_transport-plivo_id_delete',
      responses: {
        '204': { description: 'TransportPlivo resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportPlivo resource.',
      tags: ['TransportPlivo'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushbullet',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportPushbullet resources.',
      operationId: 'api_transport-pushbullet_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportPushbulletGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportPushbulletJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportPushbulletGetSchema)),
              ),
            },
          },
          description: 'TransportPushbullet collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportPushbullet resources.',
      tags: ['TransportPushbullet'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-pushbullet',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletGetSchema)),
            },
          },
          description: 'TransportPushbullet resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportPushbullet resource.',
      tags: ['TransportPushbullet'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportPushbulletPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushbullet/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletGetSchema)),
            },
          },
          description: 'TransportPushbullet resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportPushbullet resource.',
      tags: ['TransportPushbullet'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pushbullet/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushbulletGetSchema)),
            },
          },
          description: 'TransportPushbullet resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportPushbullet resource.',
      tags: ['TransportPushbullet'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportPushbulletPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pushbullet/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportPushbullet resource.',
      operationId: 'api_transport-pushbullet_id_delete',
      responses: {
        '204': { description: 'TransportPushbullet resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportPushbullet resource.',
      tags: ['TransportPushbullet'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushover',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportPushover resources.',
      operationId: 'api_transport-pushover_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportPushoverGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportPushoverJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportPushoverGetSchema))),
            },
          },
          description: 'TransportPushover collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportPushover resources.',
      tags: ['TransportPushover'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-pushover',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportPushover resource.',
      operationId: 'api_transport-pushover_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverGetSchema)),
            },
          },
          description: 'TransportPushover resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportPushover resource.',
      tags: ['TransportPushover'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportPushoverPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushover/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportPushover resource.',
      operationId: 'api_transport-pushover_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverGetSchema)),
            },
          },
          description: 'TransportPushover resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportPushover resource.',
      tags: ['TransportPushover'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pushover/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportPushover resource.',
      operationId: 'api_transport-pushover_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushoverGetSchema)),
            },
          },
          description: 'TransportPushover resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportPushover resource.',
      tags: ['TransportPushover'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportPushoverPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pushover/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportPushover resource.',
      operationId: 'api_transport-pushover_id_delete',
      responses: {
        '204': { description: 'TransportPushover resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportPushover resource.',
      tags: ['TransportPushover'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushy',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportPushy resources.',
      operationId: 'api_transport-pushy_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportPushyGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportPushyJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportPushyGetSchema))),
            },
          },
          description: 'TransportPushy collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportPushy resources.',
      tags: ['TransportPushy'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-pushy',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportPushy resource.',
      operationId: 'api_transport-pushy_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushyJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportPushyGetSchema)) },
          },
          description: 'TransportPushy resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportPushy resource.',
      tags: ['TransportPushy'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportPushyPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushy/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportPushy resource.',
      operationId: 'api_transport-pushy_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushyJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportPushyGetSchema)) },
          },
          description: 'TransportPushy resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportPushy resource.',
      tags: ['TransportPushy'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pushy/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportPushy resource.',
      operationId: 'api_transport-pushy_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushyGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportPushyJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportPushyGetSchema)) },
          },
          description: 'TransportPushy resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportPushy resource.',
      tags: ['TransportPushy'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportPushyPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pushy/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportPushy resource.',
      operationId: 'api_transport-pushy_id_delete',
      responses: {
        '204': { description: 'TransportPushy resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportPushy resource.',
      tags: ['TransportPushy'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-ring-central',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportRingCentral resources.',
      operationId: 'api_transport-ring-central_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportRingCentralGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportRingCentralJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportRingCentralGetSchema)),
              ),
            },
          },
          description: 'TransportRingCentral collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportRingCentral resources.',
      tags: ['TransportRingCentral'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-ring-central',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralGetSchema)),
            },
          },
          description: 'TransportRingCentral resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportRingCentral resource.',
      tags: ['TransportRingCentral'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportRingCentralPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-ring-central/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralGetSchema)),
            },
          },
          description: 'TransportRingCentral resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportRingCentral resource.',
      tags: ['TransportRingCentral'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-ring-central/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRingCentralGetSchema)),
            },
          },
          description: 'TransportRingCentral resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportRingCentral resource.',
      tags: ['TransportRingCentral'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportRingCentralPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-ring-central/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportRingCentral resource.',
      operationId: 'api_transport-ring-central_id_delete',
      responses: {
        '204': { description: 'TransportRingCentral resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportRingCentral resource.',
      tags: ['TransportRingCentral'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-rocket-chat',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportRocketChat resources.',
      operationId: 'api_transport-rocket-chat_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportRocketChatGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportRocketChatJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportRocketChatGetSchema)),
              ),
            },
          },
          description: 'TransportRocketChat collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportRocketChat resources.',
      tags: ['TransportRocketChat'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-rocket-chat',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatGetSchema)),
            },
          },
          description: 'TransportRocketChat resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportRocketChat resource.',
      tags: ['TransportRocketChat'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportRocketChatPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-rocket-chat/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatGetSchema)),
            },
          },
          description: 'TransportRocketChat resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportRocketChat resource.',
      tags: ['TransportRocketChat'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-rocket-chat/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportRocketChatGetSchema)),
            },
          },
          description: 'TransportRocketChat resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportRocketChat resource.',
      tags: ['TransportRocketChat'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportRocketChatPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-rocket-chat/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportRocketChat resource.',
      operationId: 'api_transport-rocket-chat_id_delete',
      responses: {
        '204': { description: 'TransportRocketChat resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportRocketChat resource.',
      tags: ['TransportRocketChat'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sendberry',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSendberry resources.',
      operationId: 'api_transport-sendberry_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSendberryGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSendberryJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSendberryGetSchema)),
              ),
            },
          },
          description: 'TransportSendberry collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSendberry resources.',
      tags: ['TransportSendberry'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-sendberry',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSendberry resource.',
      operationId: 'api_transport-sendberry_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryGetSchema)),
            },
          },
          description: 'TransportSendberry resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSendberry resource.',
      tags: ['TransportSendberry'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSendberryPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sendberry/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSendberry resource.',
      operationId: 'api_transport-sendberry_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryGetSchema)),
            },
          },
          description: 'TransportSendberry resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSendberry resource.',
      tags: ['TransportSendberry'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sendberry/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSendberry resource.',
      operationId: 'api_transport-sendberry_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendberryGetSchema)),
            },
          },
          description: 'TransportSendberry resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSendberry resource.',
      tags: ['TransportSendberry'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSendberryPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sendberry/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSendberry resource.',
      operationId: 'api_transport-sendberry_id_delete',
      responses: {
        '204': { description: 'TransportSendberry resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSendberry resource.',
      tags: ['TransportSendberry'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sendinblue',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSendinblue resources.',
      operationId: 'api_transport-sendinblue_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSendinblueGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSendinblueJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSendinblueGetSchema)),
              ),
            },
          },
          description: 'TransportSendinblue collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSendinblue resources.',
      tags: ['TransportSendinblue'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-sendinblue',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueGetSchema)),
            },
          },
          description: 'TransportSendinblue resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSendinblue resource.',
      tags: ['TransportSendinblue'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSendinbluePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sendinblue/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueGetSchema)),
            },
          },
          description: 'TransportSendinblue resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSendinblue resource.',
      tags: ['TransportSendinblue'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sendinblue/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSendinblueGetSchema)),
            },
          },
          description: 'TransportSendinblue resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSendinblue resource.',
      tags: ['TransportSendinblue'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSendinbluePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sendinblue/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSendinblue resource.',
      operationId: 'api_transport-sendinblue_id_delete',
      responses: {
        '204': { description: 'TransportSendinblue resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSendinblue resource.',
      tags: ['TransportSendinblue'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-simple-textin',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSimpleTextin resources.',
      operationId: 'api_transport-simple-textin_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSimpleTextinGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSimpleTextinJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSimpleTextinGetSchema)),
              ),
            },
          },
          description: 'TransportSimpleTextin collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSimpleTextin resources.',
      tags: ['TransportSimpleTextin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-simple-textin',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema)),
            },
          },
          description: 'TransportSimpleTextin resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSimpleTextin resource.',
      tags: ['TransportSimpleTextin'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSimpleTextinPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-simple-textin/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema)),
            },
          },
          description: 'TransportSimpleTextin resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSimpleTextin resource.',
      tags: ['TransportSimpleTextin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-simple-textin/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema)),
            },
          },
          description: 'TransportSimpleTextin resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSimpleTextin resource.',
      tags: ['TransportSimpleTextin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSimpleTextinPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-simple-textin/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSimpleTextin resource.',
      operationId: 'api_transport-simple-textin_id_delete',
      responses: {
        '204': { description: 'TransportSimpleTextin resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSimpleTextin resource.',
      tags: ['TransportSimpleTextin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sinch',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSinch resources.',
      operationId: 'api_transport-sinch_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSinchGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSinchJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSinchGetSchema))),
            },
          },
          description: 'TransportSinch collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSinch resources.',
      tags: ['TransportSinch'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-sinch',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSinch resource.',
      operationId: 'api_transport-sinch_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSinchGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSinchJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSinchGetSchema)) },
          },
          description: 'TransportSinch resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSinch resource.',
      tags: ['TransportSinch'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSinchPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sinch/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSinch resource.',
      operationId: 'api_transport-sinch_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSinchGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSinchJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSinchGetSchema)) },
          },
          description: 'TransportSinch resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSinch resource.',
      tags: ['TransportSinch'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sinch/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSinch resource.',
      operationId: 'api_transport-sinch_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSinchGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSinchJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSinchGetSchema)) },
          },
          description: 'TransportSinch resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSinch resource.',
      tags: ['TransportSinch'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSinchPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sinch/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSinch resource.',
      operationId: 'api_transport-sinch_id_delete',
      responses: {
        '204': { description: 'TransportSinch resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSinch resource.',
      tags: ['TransportSinch'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-slack',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSlack resources.',
      operationId: 'api_transport-slack_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSlackGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSlackJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSlackGetSchema))),
            },
          },
          description: 'TransportSlack collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSlack resources.',
      tags: ['TransportSlack'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-slack',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSlack resource.',
      operationId: 'api_transport-slack_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSlackGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSlackJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSlackGetSchema)) },
          },
          description: 'TransportSlack resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSlack resource.',
      tags: ['TransportSlack'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSlackPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-slack/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSlack resource.',
      operationId: 'api_transport-slack_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSlackGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSlackJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSlackGetSchema)) },
          },
          description: 'TransportSlack resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSlack resource.',
      tags: ['TransportSlack'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-slack/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSlack resource.',
      operationId: 'api_transport-slack_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSlackGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSlackJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSlackGetSchema)) },
          },
          description: 'TransportSlack resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSlack resource.',
      tags: ['TransportSlack'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSlackPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-slack/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSlack resource.',
      operationId: 'api_transport-slack_id_delete',
      responses: {
        '204': { description: 'TransportSlack resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSlack resource.',
      tags: ['TransportSlack'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms-biuras',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSmsBiuras resources.',
      operationId: 'api_transport-sms-biuras_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSmsBiurasGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSmsBiurasJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSmsBiurasGetSchema)),
              ),
            },
          },
          description: 'TransportSmsBiuras collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSmsBiuras resources.',
      tags: ['TransportSmsBiuras'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-sms-biuras',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema)),
            },
          },
          description: 'TransportSmsBiuras resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSmsBiuras resource.',
      tags: ['TransportSmsBiuras'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSmsBiurasPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms-biuras/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema)),
            },
          },
          description: 'TransportSmsBiuras resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSmsBiuras resource.',
      tags: ['TransportSmsBiuras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sms-biuras/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema)),
            },
          },
          description: 'TransportSmsBiuras resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSmsBiuras resource.',
      tags: ['TransportSmsBiuras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSmsBiurasPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sms-biuras/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSmsBiuras resource.',
      operationId: 'api_transport-sms-biuras_id_delete',
      responses: {
        '204': { description: 'TransportSmsBiuras resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSmsBiuras resource.',
      tags: ['TransportSmsBiuras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms-factor',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSmsFactor resources.',
      operationId: 'api_transport-sms-factor_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSmsFactorGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSmsFactorJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TransportSmsFactorGetSchema)),
              ),
            },
          },
          description: 'TransportSmsFactor collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSmsFactor resources.',
      tags: ['TransportSmsFactor'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-sms-factor',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema)),
            },
          },
          description: 'TransportSmsFactor resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSmsFactor resource.',
      tags: ['TransportSmsFactor'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSmsFactorPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms-factor/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema)),
            },
          },
          description: 'TransportSmsFactor resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSmsFactor resource.',
      tags: ['TransportSmsFactor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sms-factor/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema)),
            },
          },
          description: 'TransportSmsFactor resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSmsFactor resource.',
      tags: ['TransportSmsFactor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSmsFactorPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sms-factor/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSmsFactor resource.',
      operationId: 'api_transport-sms-factor_id_delete',
      responses: {
        '204': { description: 'TransportSmsFactor resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSmsFactor resource.',
      tags: ['TransportSmsFactor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms77',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSms77 resources.',
      operationId: 'api_transport-sms77_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSms77GetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSms77JsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSms77GetSchema))),
            },
          },
          description: 'TransportSms77 collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSms77 resources.',
      tags: ['TransportSms77'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-sms77',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSms77 resource.',
      operationId: 'api_transport-sms77_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSms77GetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSms77JsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSms77GetSchema)) },
          },
          description: 'TransportSms77 resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSms77 resource.',
      tags: ['TransportSms77'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSms77PostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms77/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSms77 resource.',
      operationId: 'api_transport-sms77_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSms77GetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSms77JsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSms77GetSchema)) },
          },
          description: 'TransportSms77 resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSms77 resource.',
      tags: ['TransportSms77'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sms77/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSms77 resource.',
      operationId: 'api_transport-sms77_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSms77GetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSms77JsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSms77GetSchema)) },
          },
          description: 'TransportSms77 resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSms77 resource.',
      tags: ['TransportSms77'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSms77PutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sms77/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSms77 resource.',
      operationId: 'api_transport-sms77_id_delete',
      responses: {
        '204': { description: 'TransportSms77 resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSms77 resource.',
      tags: ['TransportSms77'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsapi',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSmsapi resources.',
      operationId: 'api_transport-smsapi_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSmsapiGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSmsapiJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSmsapiGetSchema))),
            },
          },
          description: 'TransportSmsapi collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSmsapi resources.',
      tags: ['TransportSmsapi'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-smsapi',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiGetSchema)) },
          },
          description: 'TransportSmsapi resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSmsapi resource.',
      tags: ['TransportSmsapi'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSmsapiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsapi/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiGetSchema)) },
          },
          description: 'TransportSmsapi resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSmsapi resource.',
      tags: ['TransportSmsapi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-smsapi/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmsapiGetSchema)) },
          },
          description: 'TransportSmsapi resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSmsapi resource.',
      tags: ['TransportSmsapi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSmsapiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-smsapi/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSmsapi resource.',
      operationId: 'api_transport-smsapi_id_delete',
      responses: {
        '204': { description: 'TransportSmsapi resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSmsapi resource.',
      tags: ['TransportSmsapi'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsc',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSmsc resources.',
      operationId: 'api_transport-smsc_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSmscGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSmscJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSmscGetSchema))),
            },
          },
          description: 'TransportSmsc collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSmsc resources.',
      tags: ['TransportSmsc'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-smsc',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSmsc resource.',
      operationId: 'api_transport-smsc_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmscGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmscJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmscGetSchema)) },
          },
          description: 'TransportSmsc resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSmsc resource.',
      tags: ['TransportSmsc'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSmscPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsc/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSmsc resource.',
      operationId: 'api_transport-smsc_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmscGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmscJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmscGetSchema)) },
          },
          description: 'TransportSmsc resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSmsc resource.',
      tags: ['TransportSmsc'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-smsc/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSmsc resource.',
      operationId: 'api_transport-smsc_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmscGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmscJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmscGetSchema)) },
          },
          description: 'TransportSmsc resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSmsc resource.',
      tags: ['TransportSmsc'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSmscPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-smsc/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSmsc resource.',
      operationId: 'api_transport-smsc_id_delete',
      responses: {
        '204': { description: 'TransportSmsc resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSmsc resource.',
      tags: ['TransportSmsc'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsmode',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSmsmode resources.',
      operationId: 'api_transport-smsmode_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSmsmodeGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSmsmodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSmsmodeGetSchema))),
            },
          },
          description: 'TransportSmsmode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSmsmode resources.',
      tags: ['TransportSmsmode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-smsmode',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema)) },
          },
          description: 'TransportSmsmode resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSmsmode resource.',
      tags: ['TransportSmsmode'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSmsmodePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsmode/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema)) },
          },
          description: 'TransportSmsmode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSmsmode resource.',
      tags: ['TransportSmsmode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-smsmode/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema)) },
          },
          description: 'TransportSmsmode resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSmsmode resource.',
      tags: ['TransportSmsmode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSmsmodePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-smsmode/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSmsmode resource.',
      operationId: 'api_transport-smsmode_id_delete',
      responses: {
        '204': { description: 'TransportSmsmode resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSmsmode resource.',
      tags: ['TransportSmsmode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-spot-hit',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportSpotHit resources.',
      operationId: 'api_transport-spot-hit_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSpotHitGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportSpotHitJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportSpotHitGetSchema))),
            },
          },
          description: 'TransportSpotHit collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportSpotHit resources.',
      tags: ['TransportSpotHit'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-spot-hit',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitGetSchema)) },
          },
          description: 'TransportSpotHit resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportSpotHit resource.',
      tags: ['TransportSpotHit'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportSpotHitPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-spot-hit/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitGetSchema)) },
          },
          description: 'TransportSpotHit resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportSpotHit resource.',
      tags: ['TransportSpotHit'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-spot-hit/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportSpotHitGetSchema)) },
          },
          description: 'TransportSpotHit resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportSpotHit resource.',
      tags: ['TransportSpotHit'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportSpotHitPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-spot-hit/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportSpotHit resource.',
      operationId: 'api_transport-spot-hit_id_delete',
      responses: {
        '204': { description: 'TransportSpotHit resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportSpotHit resource.',
      tags: ['TransportSpotHit'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-telegram',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportTelegram resources.',
      operationId: 'api_transport-telegram_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTelegramGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportTelegramJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTelegramGetSchema))),
            },
          },
          description: 'TransportTelegram collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportTelegram resources.',
      tags: ['TransportTelegram'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-telegram',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportTelegram resource.',
      operationId: 'api_transport-telegram_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramGetSchema)),
            },
          },
          description: 'TransportTelegram resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportTelegram resource.',
      tags: ['TransportTelegram'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportTelegramPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-telegram/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportTelegram resource.',
      operationId: 'api_transport-telegram_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramGetSchema)),
            },
          },
          description: 'TransportTelegram resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportTelegram resource.',
      tags: ['TransportTelegram'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-telegram/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportTelegram resource.',
      operationId: 'api_transport-telegram_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelegramGetSchema)),
            },
          },
          description: 'TransportTelegram resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportTelegram resource.',
      tags: ['TransportTelegram'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportTelegramPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-telegram/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportTelegram resource.',
      operationId: 'api_transport-telegram_id_delete',
      responses: {
        '204': { description: 'TransportTelegram resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportTelegram resource.',
      tags: ['TransportTelegram'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-telnyx',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportTelnyx resources.',
      operationId: 'api_transport-telnyx_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTelnyxGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportTelnyxJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTelnyxGetSchema))),
            },
          },
          description: 'TransportTelnyx collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportTelnyx resources.',
      tags: ['TransportTelnyx'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-telnyx',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxGetSchema)) },
          },
          description: 'TransportTelnyx resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportTelnyx resource.',
      tags: ['TransportTelnyx'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportTelnyxPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-telnyx/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxGetSchema)) },
          },
          description: 'TransportTelnyx resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportTelnyx resource.',
      tags: ['TransportTelnyx'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-telnyx/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTelnyxGetSchema)) },
          },
          description: 'TransportTelnyx resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportTelnyx resource.',
      tags: ['TransportTelnyx'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportTelnyxPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-telnyx/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportTelnyx resource.',
      operationId: 'api_transport-telnyx_id_delete',
      responses: {
        '204': { description: 'TransportTelnyx resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportTelnyx resource.',
      tags: ['TransportTelnyx'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-termii',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportTermii resources.',
      operationId: 'api_transport-termii_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTermiiGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportTermiiJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTermiiGetSchema))),
            },
          },
          description: 'TransportTermii collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportTermii resources.',
      tags: ['TransportTermii'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-termii',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportTermii resource.',
      operationId: 'api_transport-termii_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTermiiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTermiiJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTermiiGetSchema)) },
          },
          description: 'TransportTermii resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportTermii resource.',
      tags: ['TransportTermii'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportTermiiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-termii/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportTermii resource.',
      operationId: 'api_transport-termii_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTermiiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTermiiJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTermiiGetSchema)) },
          },
          description: 'TransportTermii resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportTermii resource.',
      tags: ['TransportTermii'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-termii/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportTermii resource.',
      operationId: 'api_transport-termii_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTermiiGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTermiiJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTermiiGetSchema)) },
          },
          description: 'TransportTermii resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportTermii resource.',
      tags: ['TransportTermii'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportTermiiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-termii/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportTermii resource.',
      operationId: 'api_transport-termii_id_delete',
      responses: {
        '204': { description: 'TransportTermii resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportTermii resource.',
      tags: ['TransportTermii'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-trello',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportTrello resources.',
      operationId: 'api_transport-trello_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTrelloGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportTrelloJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTrelloGetSchema))),
            },
          },
          description: 'TransportTrello collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportTrello resources.',
      tags: ['TransportTrello'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-trello',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportTrello resource.',
      operationId: 'api_transport-trello_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTrelloGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTrelloJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTrelloGetSchema)) },
          },
          description: 'TransportTrello resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportTrello resource.',
      tags: ['TransportTrello'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportTrelloPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-trello/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportTrello resource.',
      operationId: 'api_transport-trello_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTrelloGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTrelloJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTrelloGetSchema)) },
          },
          description: 'TransportTrello resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportTrello resource.',
      tags: ['TransportTrello'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-trello/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportTrello resource.',
      operationId: 'api_transport-trello_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTrelloGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTrelloJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTrelloGetSchema)) },
          },
          description: 'TransportTrello resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportTrello resource.',
      tags: ['TransportTrello'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportTrelloPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-trello/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportTrello resource.',
      operationId: 'api_transport-trello_id_delete',
      responses: {
        '204': { description: 'TransportTrello resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportTrello resource.',
      tags: ['TransportTrello'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-turbo-sms',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportTurboSms resources.',
      operationId: 'api_transport-turbo-sms_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTurboSmsGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportTurboSmsJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTurboSmsGetSchema))),
            },
          },
          description: 'TransportTurboSms collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportTurboSms resources.',
      tags: ['TransportTurboSms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-turbo-sms',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema)),
            },
          },
          description: 'TransportTurboSms resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportTurboSms resource.',
      tags: ['TransportTurboSms'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportTurboSmsPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-turbo-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema)),
            },
          },
          description: 'TransportTurboSms resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportTurboSms resource.',
      tags: ['TransportTurboSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-turbo-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema)),
            },
          },
          description: 'TransportTurboSms resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportTurboSms resource.',
      tags: ['TransportTurboSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportTurboSmsPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-turbo-sms/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportTurboSms resource.',
      operationId: 'api_transport-turbo-sms_id_delete',
      responses: {
        '204': { description: 'TransportTurboSms resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportTurboSms resource.',
      tags: ['TransportTurboSms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-twilio',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportTwilio resources.',
      operationId: 'api_transport-twilio_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTwilioGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportTwilioJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTwilioGetSchema))),
            },
          },
          description: 'TransportTwilio collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportTwilio resources.',
      tags: ['TransportTwilio'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-twilio',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportTwilio resource.',
      operationId: 'api_transport-twilio_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwilioGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwilioJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTwilioGetSchema)) },
          },
          description: 'TransportTwilio resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportTwilio resource.',
      tags: ['TransportTwilio'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportTwilioPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-twilio/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportTwilio resource.',
      operationId: 'api_transport-twilio_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwilioGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwilioJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTwilioGetSchema)) },
          },
          description: 'TransportTwilio resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportTwilio resource.',
      tags: ['TransportTwilio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-twilio/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportTwilio resource.',
      operationId: 'api_transport-twilio_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwilioGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwilioJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTwilioGetSchema)) },
          },
          description: 'TransportTwilio resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportTwilio resource.',
      tags: ['TransportTwilio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportTwilioPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-twilio/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportTwilio resource.',
      operationId: 'api_transport-twilio_id_delete',
      responses: {
        '204': { description: 'TransportTwilio resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportTwilio resource.',
      tags: ['TransportTwilio'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-twitter',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportTwitter resources.',
      operationId: 'api_transport-twitter_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTwitterGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportTwitterJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportTwitterGetSchema))),
            },
          },
          description: 'TransportTwitter collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportTwitter resources.',
      tags: ['TransportTwitter'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-twitter',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportTwitter resource.',
      operationId: 'api_transport-twitter_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwitterGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwitterJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTwitterGetSchema)) },
          },
          description: 'TransportTwitter resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportTwitter resource.',
      tags: ['TransportTwitter'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportTwitterPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-twitter/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportTwitter resource.',
      operationId: 'api_transport-twitter_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwitterGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwitterJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTwitterGetSchema)) },
          },
          description: 'TransportTwitter resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportTwitter resource.',
      tags: ['TransportTwitter'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-twitter/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportTwitter resource.',
      operationId: 'api_transport-twitter_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwitterGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportTwitterJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportTwitterGetSchema)) },
          },
          description: 'TransportTwitter resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportTwitter resource.',
      tags: ['TransportTwitter'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportTwitterPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-twitter/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportTwitter resource.',
      operationId: 'api_transport-twitter_id_delete',
      responses: {
        '204': { description: 'TransportTwitter resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportTwitter resource.',
      tags: ['TransportTwitter'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-vonage',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportVonage resources.',
      operationId: 'api_transport-vonage_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportVonageGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportVonageJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportVonageGetSchema))),
            },
          },
          description: 'TransportVonage collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportVonage resources.',
      tags: ['TransportVonage'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-vonage',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportVonage resource.',
      operationId: 'api_transport-vonage_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportVonageGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportVonageJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportVonageGetSchema)) },
          },
          description: 'TransportVonage resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportVonage resource.',
      tags: ['TransportVonage'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportVonagePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-vonage/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportVonage resource.',
      operationId: 'api_transport-vonage_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportVonageGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportVonageJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportVonageGetSchema)) },
          },
          description: 'TransportVonage resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportVonage resource.',
      tags: ['TransportVonage'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-vonage/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportVonage resource.',
      operationId: 'api_transport-vonage_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportVonageGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportVonageJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportVonageGetSchema)) },
          },
          description: 'TransportVonage resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportVonage resource.',
      tags: ['TransportVonage'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportVonagePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-vonage/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportVonage resource.',
      operationId: 'api_transport-vonage_id_delete',
      responses: {
        '204': { description: 'TransportVonage resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportVonage resource.',
      tags: ['TransportVonage'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-webhook',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportWebhook resources.',
      operationId: 'api_transport-webhook_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportWebhookGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportWebhookJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportWebhookGetSchema))),
            },
          },
          description: 'TransportWebhook collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportWebhook resources.',
      tags: ['TransportWebhook'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-webhook',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportWebhook resource.',
      operationId: 'api_transport-webhook_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportWebhookGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportWebhookJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportWebhookGetSchema)) },
          },
          description: 'TransportWebhook resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportWebhook resource.',
      tags: ['TransportWebhook'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportWebhookPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-webhook/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportWebhook resource.',
      operationId: 'api_transport-webhook_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportWebhookGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportWebhookJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportWebhookGetSchema)) },
          },
          description: 'TransportWebhook resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportWebhook resource.',
      tags: ['TransportWebhook'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-webhook/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportWebhook resource.',
      operationId: 'api_transport-webhook_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportWebhookGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportWebhookJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportWebhookGetSchema)) },
          },
          description: 'TransportWebhook resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportWebhook resource.',
      tags: ['TransportWebhook'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportWebhookPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-webhook/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportWebhook resource.',
      operationId: 'api_transport-webhook_id_delete',
      responses: {
        '204': { description: 'TransportWebhook resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportWebhook resource.',
      tags: ['TransportWebhook'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-yunpian',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportYunpian resources.',
      operationId: 'api_transport-yunpian_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportYunpianGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportYunpianJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportYunpianGetSchema))),
            },
          },
          description: 'TransportYunpian collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportYunpian resources.',
      tags: ['TransportYunpian'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-yunpian',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportYunpian resource.',
      operationId: 'api_transport-yunpian_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportYunpianGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportYunpianJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportYunpianGetSchema)) },
          },
          description: 'TransportYunpian resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportYunpian resource.',
      tags: ['TransportYunpian'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportYunpianPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-yunpian/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportYunpian resource.',
      operationId: 'api_transport-yunpian_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportYunpianGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportYunpianJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportYunpianGetSchema)) },
          },
          description: 'TransportYunpian resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportYunpian resource.',
      tags: ['TransportYunpian'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-yunpian/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportYunpian resource.',
      operationId: 'api_transport-yunpian_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportYunpianGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportYunpianJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportYunpianGetSchema)) },
          },
          description: 'TransportYunpian resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportYunpian resource.',
      tags: ['TransportYunpian'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportYunpianPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-yunpian/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportYunpian resource.',
      operationId: 'api_transport-yunpian_id_delete',
      responses: {
        '204': { description: 'TransportYunpian resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportYunpian resource.',
      tags: ['TransportYunpian'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-zendesk',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportZendesk resources.',
      operationId: 'api_transport-zendesk_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportZendeskGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportZendeskJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportZendeskGetSchema))),
            },
          },
          description: 'TransportZendesk collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportZendesk resources.',
      tags: ['TransportZendesk'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-zendesk',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportZendesk resource.',
      operationId: 'api_transport-zendesk_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZendeskGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZendeskJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportZendeskGetSchema)) },
          },
          description: 'TransportZendesk resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportZendesk resource.',
      tags: ['TransportZendesk'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportZendeskPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-zendesk/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportZendesk resource.',
      operationId: 'api_transport-zendesk_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZendeskGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZendeskJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportZendeskGetSchema)) },
          },
          description: 'TransportZendesk resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportZendesk resource.',
      tags: ['TransportZendesk'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-zendesk/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportZendesk resource.',
      operationId: 'api_transport-zendesk_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZendeskGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZendeskJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportZendeskGetSchema)) },
          },
          description: 'TransportZendesk resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportZendesk resource.',
      tags: ['TransportZendesk'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportZendeskPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-zendesk/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportZendesk resource.',
      operationId: 'api_transport-zendesk_id_delete',
      responses: {
        '204': { description: 'TransportZendesk resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportZendesk resource.',
      tags: ['TransportZendesk'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-zulip',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of TransportZulip resources.',
      operationId: 'api_transport-zulip_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportZulipGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(TransportZulipJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TransportZulipGetSchema))),
            },
          },
          description: 'TransportZulip collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of TransportZulip resources.',
      tags: ['TransportZulip'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-zulip',
    describeRoute({
      deprecated: false,
      description: 'Creates a TransportZulip resource.',
      operationId: 'api_transport-zulip_post',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZulipGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZulipJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportZulipGetSchema)) },
          },
          description: 'TransportZulip resource created',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Creates a TransportZulip resource.',
      tags: ['TransportZulip'],
    }),
    validator('json', Schema.toStandardSchemaV1(TransportZulipPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-zulip/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a TransportZulip resource.',
      operationId: 'api_transport-zulip_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZulipGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZulipJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportZulipGetSchema)) },
          },
          description: 'TransportZulip resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a TransportZulip resource.',
      tags: ['TransportZulip'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-zulip/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the TransportZulip resource.',
      operationId: 'api_transport-zulip_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZulipGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(TransportZulipJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(TransportZulipGetSchema)) },
          },
          description: 'TransportZulip resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the TransportZulip resource.',
      tags: ['TransportZulip'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransportZulipPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-zulip/:id',
    describeRoute({
      deprecated: false,
      description: 'Removes the TransportZulip resource.',
      operationId: 'api_transport-zulip_id_delete',
      responses: {
        '204': { description: 'TransportZulip resource deleted' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Removes the TransportZulip resource.',
      tags: ['TransportZulip'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of UserAccount resources.',
      operationId: 'api_user-account_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserAccountGetSchema))),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(UserAccountJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserAccountGetSchema))),
            },
          },
          description: 'UserAccount collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of UserAccount resources.',
      tags: ['UserAccount'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account-level-code',
    describeRoute({
      deprecated: false,
      description: 'Retrieves the collection of UserAccountLevelCode resources.',
      operationId: 'api_user-account-level-code_get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UserAccountLevelCodeGetSchema)),
              ),
            },
            'application/ld+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'hydra:member': Schema.Array(UserAccountLevelCodeJsonldGetSchema),
                    'hydra:search': Schema.optionalKey(
                      Schema.Struct({
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:mapping': Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              '@type': Schema.optionalKey(Schema.String),
                              property: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              required: Schema.optionalKey(Schema.Boolean),
                              variable: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        'hydra:template': Schema.optionalKey(Schema.String),
                        'hydra:variableRepresentation': Schema.optionalKey(Schema.String),
                      }),
                    ),
                    'hydra:totalItems': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                    ),
                    'hydra:view': Schema.optionalKey(
                      Schema.Struct({
                        '@id': Schema.optionalKey(Schema.String),
                        '@type': Schema.optionalKey(Schema.String),
                        'hydra:first': Schema.optionalKey(Schema.String),
                        'hydra:last': Schema.optionalKey(Schema.String),
                        'hydra:next': Schema.optionalKey(Schema.String),
                        'hydra:previous': Schema.optionalKey(Schema.String),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            '@id': 'string',
                            'hydra:first': 'string',
                            'hydra:last': 'string',
                            'hydra:next': 'string',
                            'hydra:previous': 'string',
                            type: 'string',
                          },
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UserAccountLevelCodeGetSchema)),
              ),
            },
          },
          description: 'UserAccountLevelCode collection',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves the collection of UserAccountLevelCode resources.',
      tags: ['UserAccountLevelCode'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          'properties[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account-level-code/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a UserAccountLevelCode resource.',
      operationId: 'api_user-account-level-code_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountLevelCodeGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountLevelCodeJsonldGetSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountLevelCodeGetSchema)),
            },
          },
          description: 'UserAccountLevelCode resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a UserAccountLevelCode resource.',
      tags: ['UserAccountLevelCode'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account/:id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a UserAccount resource.',
      operationId: 'api_user-account_id_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(UserAccountGetSchema)) },
          },
          description: 'UserAccount resource',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Retrieves a UserAccount resource.',
      tags: ['UserAccount'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/user-account/:id',
    describeRoute({
      deprecated: false,
      description: 'Replaces the UserAccount resource.',
      operationId: 'api_user-account_id_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountGetSchema)),
            },
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountJsonldGetSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(UserAccountGetSchema)) },
          },
          description: 'UserAccount resource updated',
          links: {},
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Unprocessable entity' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Replaces the UserAccount resource.',
      tags: ['UserAccount'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UserAccountPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
