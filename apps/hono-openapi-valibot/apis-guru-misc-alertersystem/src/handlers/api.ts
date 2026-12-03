import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(AlertLogGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(AlertLogJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(AlertLogGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        monitor: v.optional(v.string()),
        'monitor[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        alertService: v.optional(v.string()),
        'alertService[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        alertLogStatusCode: v.optional(v.string()),
        'alertLogStatusCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(v.array(AlertLogStatusCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(AlertLogStatusCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(AlertLogStatusCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(AlertLogStatusCodeGetSchema) },
            'application/ld+json': { schema: resolver(AlertLogStatusCodeJsonldGetSchema) },
            'text/html': { schema: resolver(AlertLogStatusCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(AlertLogGetSchema) },
            'application/ld+json': { schema: resolver(AlertLogJsonldGetSchema) },
            'text/html': { schema: resolver(AlertLogGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(AlertServiceGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(AlertServiceJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(AlertServiceGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(AlertServiceGetSchema) },
            'application/ld+json': { schema: resolver(AlertServiceJsonldGetSchema) },
            'text/html': { schema: resolver(AlertServiceGetSchema) },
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
    validator('json', AlertServicePostSchema),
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
            'application/json': { schema: resolver(v.array(AlertServiceTransportCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(AlertServiceTransportCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(AlertServiceTransportCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(AlertServiceTransportCodeGetSchema) },
            'application/ld+json': { schema: resolver(AlertServiceTransportCodeJsonldGetSchema) },
            'text/html': { schema: resolver(AlertServiceTransportCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(AlertServiceGetSchema) },
            'application/ld+json': { schema: resolver(AlertServiceJsonldGetSchema) },
            'text/html': { schema: resolver(AlertServiceGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(AlertServiceGetSchema) },
            'application/ld+json': { schema: resolver(AlertServiceJsonldGetSchema) },
            'text/html': { schema: resolver(AlertServiceGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', AlertServicePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(CreditsConsumptionGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(CreditsConsumptionJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(CreditsConsumptionGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(CreditsConsumptionGetSchema) },
            'application/ld+json': { schema: resolver(CreditsConsumptionJsonldGetSchema) },
            'text/html': { schema: resolver(CreditsConsumptionGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(HttpMethodCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(HttpMethodCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(HttpMethodCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(HttpMethodCodeGetSchema) },
            'application/ld+json': { schema: resolver(HttpMethodCodeJsonldGetSchema) },
            'text/html': { schema: resolver(HttpMethodCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(MediaObjectGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(MediaObjectJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(MediaObjectGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(MediaObjectGetSchema) },
            'application/ld+json': { schema: resolver(MediaObjectJsonldGetSchema) },
            'text/html': { schema: resolver(MediaObjectGetSchema) },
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
      v.partial(
        v.object({
          dataSegmentCode: v.pipe(
            v.string(),
            v.description(
              'User-provided string on which to segment and filter data. Max 50 characters.',
            ),
          ),
          file: v.file(),
          keywords: v.pipe(
            v.string(),
            v.description(
              'A string of keywords that can be used to search for a resource. Max 100 characters.',
            ),
          ),
          partition: v.pipe(
            v.string(),
            v.description('The unique id of the partition. Can be just the id or an IRI.'),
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
            'application/json': { schema: resolver(MediaObjectGetSchema) },
            'application/ld+json': { schema: resolver(MediaObjectJsonldGetSchema) },
            'text/html': { schema: resolver(MediaObjectGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(MonitorGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(MonitorJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(MonitorGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(MonitorGetSchema) },
            'application/ld+json': { schema: resolver(MonitorJsonldGetSchema) },
            'text/html': { schema: resolver(MonitorGetSchema) },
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
    validator('json', MonitorPostSchema),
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
            'application/json': { schema: resolver(v.array(MonitorStatusCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(MonitorStatusCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(MonitorStatusCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(MonitorStatusCodeGetSchema) },
            'application/ld+json': { schema: resolver(MonitorStatusCodeJsonldGetSchema) },
            'text/html': { schema: resolver(MonitorStatusCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(MonitorStatusLogGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(MonitorStatusLogJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(MonitorStatusLogGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        monitor: v.optional(v.string()),
        'monitor[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        monitorStatusCode: v.optional(v.string()),
        'monitorStatusCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(MonitorStatusLogGetSchema) },
            'application/ld+json': { schema: resolver(MonitorStatusLogJsonldGetSchema) },
            'text/html': { schema: resolver(MonitorStatusLogGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(MonitorTypeCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(MonitorTypeCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(MonitorTypeCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(MonitorTypeCodeGetSchema) },
            'application/ld+json': { schema: resolver(MonitorTypeCodeJsonldGetSchema) },
            'text/html': { schema: resolver(MonitorTypeCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(MonitorGetSchema) },
            'application/ld+json': { schema: resolver(MonitorJsonldGetSchema) },
            'text/html': { schema: resolver(MonitorGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(MonitorGetSchema) },
            'application/ld+json': { schema: resolver(MonitorJsonldGetSchema) },
            'text/html': { schema: resolver(MonitorGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', MonitorPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(PartitionGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(PartitionJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(PartitionGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(PartitionGetSchema) },
            'application/ld+json': { schema: resolver(PartitionJsonldGetSchema) },
            'text/html': { schema: resolver(PartitionGetSchema) },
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
    validator('json', PartitionPostSchema),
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
            'application/json': { schema: resolver(PartitionGetSchema) },
            'application/ld+json': { schema: resolver(PartitionJsonldGetSchema) },
            'text/html': { schema: resolver(PartitionGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(PartitionGetSchema) },
            'application/ld+json': { schema: resolver(PartitionJsonldGetSchema) },
            'text/html': { schema: resolver(PartitionGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', PartitionPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(PingGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(PingJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(PingGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        monitor: v.optional(v.string()),
        'monitor[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(PingGetSchema) },
            'application/ld+json': { schema: resolver(PingJsonldGetSchema) },
            'text/html': { schema: resolver(PingGetSchema) },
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
    validator('json', PingPostSchema),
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
            'application/json': { schema: resolver(v.array(PingMethodCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(PingMethodCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(PingMethodCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(PingMethodCodeGetSchema) },
            'application/ld+json': { schema: resolver(PingMethodCodeJsonldGetSchema) },
            'text/html': { schema: resolver(PingMethodCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(PingGetSchema) },
            'application/ld+json': { schema: resolver(PingJsonldGetSchema) },
            'text/html': { schema: resolver(PingGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TeamInvitationGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TeamInvitationJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TeamInvitationGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        inviteeEmail: v.optional(v.string()),
        'inviteeEmail[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TeamInvitationGetSchema) },
            'application/ld+json': { schema: resolver(TeamInvitationJsonldGetSchema) },
            'text/html': { schema: resolver(TeamInvitationGetSchema) },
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
    validator('json', TeamInvitationPostSchema),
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
            'application/json': { schema: resolver(TeamInvitationGetSchema) },
            'application/ld+json': { schema: resolver(TeamInvitationJsonldGetSchema) },
            'text/html': { schema: resolver(TeamInvitationGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TeamMemberGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TeamMemberJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TeamMemberGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        userAccount: v.optional(v.string()),
        'userAccount[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(v.array(TeamMemberRoleCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TeamMemberRoleCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TeamMemberRoleCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TeamMemberRoleCodeGetSchema) },
            'application/ld+json': { schema: resolver(TeamMemberRoleCodeJsonldGetSchema) },
            'text/html': { schema: resolver(TeamMemberRoleCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TeamMemberGetSchema) },
            'application/ld+json': { schema: resolver(TeamMemberJsonldGetSchema) },
            'text/html': { schema: resolver(TeamMemberGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TeamMemberGetSchema) },
            'application/ld+json': { schema: resolver(TeamMemberJsonldGetSchema) },
            'text/html': { schema: resolver(TeamMemberGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TeamMemberPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TimezoneCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TimezoneCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TimezoneCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TimezoneCodeGetSchema) },
            'application/ld+json': { schema: resolver(TimezoneCodeJsonldGetSchema) },
            'text/html': { schema: resolver(TimezoneCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportAlertaGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportAlertaJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportAlertaGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportAlertaGetSchema) },
            'application/ld+json': { schema: resolver(TransportAlertaJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAlertaGetSchema) },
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
    validator('json', TransportAlertaPostSchema),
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
            'application/json': { schema: resolver(TransportAlertaGetSchema) },
            'application/ld+json': { schema: resolver(TransportAlertaJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAlertaGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportAlertaGetSchema) },
            'application/ld+json': { schema: resolver(TransportAlertaJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAlertaGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportAlertaPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportAllMySmsGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportAllMySmsJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportAllMySmsGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportAllMySmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportAllMySmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAllMySmsGetSchema) },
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
    validator('json', TransportAllMySmsPostSchema),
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
            'application/json': { schema: resolver(TransportAllMySmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportAllMySmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAllMySmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportAllMySmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportAllMySmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAllMySmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportAllMySmsPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportAmazonSnsGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportAmazonSnsJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportAmazonSnsGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportAmazonSnsGetSchema) },
            'application/ld+json': { schema: resolver(TransportAmazonSnsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAmazonSnsGetSchema) },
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
    validator('json', TransportAmazonSnsPostSchema),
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
            'application/json': { schema: resolver(TransportAmazonSnsGetSchema) },
            'application/ld+json': { schema: resolver(TransportAmazonSnsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAmazonSnsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportAmazonSnsGetSchema) },
            'application/ld+json': { schema: resolver(TransportAmazonSnsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportAmazonSnsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportAmazonSnsPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportBandwidthGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportBandwidthJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportBandwidthGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportBandwidthGetSchema) },
            'application/ld+json': { schema: resolver(TransportBandwidthJsonldGetSchema) },
            'text/html': { schema: resolver(TransportBandwidthGetSchema) },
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
    validator('json', TransportBandwidthPostSchema),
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
            'application/json': { schema: resolver(TransportBandwidthGetSchema) },
            'application/ld+json': { schema: resolver(TransportBandwidthJsonldGetSchema) },
            'text/html': { schema: resolver(TransportBandwidthGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportBandwidthGetSchema) },
            'application/ld+json': { schema: resolver(TransportBandwidthJsonldGetSchema) },
            'text/html': { schema: resolver(TransportBandwidthGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportBandwidthPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportChatworkGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportChatworkJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportChatworkGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportChatworkGetSchema) },
            'application/ld+json': { schema: resolver(TransportChatworkJsonldGetSchema) },
            'text/html': { schema: resolver(TransportChatworkGetSchema) },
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
    validator('json', TransportChatworkPostSchema),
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
            'application/json': { schema: resolver(TransportChatworkGetSchema) },
            'application/ld+json': { schema: resolver(TransportChatworkJsonldGetSchema) },
            'text/html': { schema: resolver(TransportChatworkGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportChatworkGetSchema) },
            'application/ld+json': { schema: resolver(TransportChatworkJsonldGetSchema) },
            'text/html': { schema: resolver(TransportChatworkGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportChatworkPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportClickSendGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportClickSendJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportClickSendGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportClickSendGetSchema) },
            'application/ld+json': { schema: resolver(TransportClickSendJsonldGetSchema) },
            'text/html': { schema: resolver(TransportClickSendGetSchema) },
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
    validator('json', TransportClickSendPostSchema),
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
            'application/json': { schema: resolver(TransportClickSendGetSchema) },
            'application/ld+json': { schema: resolver(TransportClickSendJsonldGetSchema) },
            'text/html': { schema: resolver(TransportClickSendGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportClickSendGetSchema) },
            'application/ld+json': { schema: resolver(TransportClickSendJsonldGetSchema) },
            'text/html': { schema: resolver(TransportClickSendGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportClickSendPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportClickatellGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportClickatellJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportClickatellGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportClickatellGetSchema) },
            'application/ld+json': { schema: resolver(TransportClickatellJsonldGetSchema) },
            'text/html': { schema: resolver(TransportClickatellGetSchema) },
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
    validator('json', TransportClickatellPostSchema),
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
            'application/json': { schema: resolver(TransportClickatellGetSchema) },
            'application/ld+json': { schema: resolver(TransportClickatellJsonldGetSchema) },
            'text/html': { schema: resolver(TransportClickatellGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportClickatellGetSchema) },
            'application/ld+json': { schema: resolver(TransportClickatellJsonldGetSchema) },
            'text/html': { schema: resolver(TransportClickatellGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportClickatellPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportContactEveryoneGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportContactEveryoneJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportContactEveryoneGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportContactEveryoneGetSchema) },
            'application/ld+json': { schema: resolver(TransportContactEveryoneJsonldGetSchema) },
            'text/html': { schema: resolver(TransportContactEveryoneGetSchema) },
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
    validator('json', TransportContactEveryonePostSchema),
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
            'application/json': { schema: resolver(TransportContactEveryoneGetSchema) },
            'application/ld+json': { schema: resolver(TransportContactEveryoneJsonldGetSchema) },
            'text/html': { schema: resolver(TransportContactEveryoneGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportContactEveryoneGetSchema) },
            'application/ld+json': { schema: resolver(TransportContactEveryoneJsonldGetSchema) },
            'text/html': { schema: resolver(TransportContactEveryoneGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportContactEveryonePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportDiscordGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportDiscordJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportDiscordGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportDiscordGetSchema) },
            'application/ld+json': { schema: resolver(TransportDiscordJsonldGetSchema) },
            'text/html': { schema: resolver(TransportDiscordGetSchema) },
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
    validator('json', TransportDiscordPostSchema),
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
            'application/json': { schema: resolver(TransportDiscordGetSchema) },
            'application/ld+json': { schema: resolver(TransportDiscordJsonldGetSchema) },
            'text/html': { schema: resolver(TransportDiscordGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportDiscordGetSchema) },
            'application/ld+json': { schema: resolver(TransportDiscordJsonldGetSchema) },
            'text/html': { schema: resolver(TransportDiscordGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportDiscordPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportEmailGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportEmailJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportEmailGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportEmailGetSchema) },
            'application/ld+json': { schema: resolver(TransportEmailJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEmailGetSchema) },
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
    validator('json', TransportEmailPostSchema),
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
            'application/json': { schema: resolver(TransportEmailGetSchema) },
            'application/ld+json': { schema: resolver(TransportEmailJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEmailGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportEmailGetSchema) },
            'application/ld+json': { schema: resolver(TransportEmailJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEmailGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportEmailPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportEngagespotGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportEngagespotJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportEngagespotGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportEngagespotGetSchema) },
            'application/ld+json': { schema: resolver(TransportEngagespotJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEngagespotGetSchema) },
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
    validator('json', TransportEngagespotPostSchema),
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
            'application/json': { schema: resolver(TransportEngagespotGetSchema) },
            'application/ld+json': { schema: resolver(TransportEngagespotJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEngagespotGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportEngagespotGetSchema) },
            'application/ld+json': { schema: resolver(TransportEngagespotJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEngagespotGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportEngagespotPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportEsendexGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportEsendexJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportEsendexGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportEsendexGetSchema) },
            'application/ld+json': { schema: resolver(TransportEsendexJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEsendexGetSchema) },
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
    validator('json', TransportEsendexPostSchema),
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
            'application/json': { schema: resolver(TransportEsendexGetSchema) },
            'application/ld+json': { schema: resolver(TransportEsendexJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEsendexGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportEsendexGetSchema) },
            'application/ld+json': { schema: resolver(TransportEsendexJsonldGetSchema) },
            'text/html': { schema: resolver(TransportEsendexGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportEsendexPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportExpoGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportExpoJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportExpoGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportExpoGetSchema) },
            'application/ld+json': { schema: resolver(TransportExpoJsonldGetSchema) },
            'text/html': { schema: resolver(TransportExpoGetSchema) },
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
    validator('json', TransportExpoPostSchema),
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
            'application/json': { schema: resolver(TransportExpoGetSchema) },
            'application/ld+json': { schema: resolver(TransportExpoJsonldGetSchema) },
            'text/html': { schema: resolver(TransportExpoGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportExpoGetSchema) },
            'application/ld+json': { schema: resolver(TransportExpoJsonldGetSchema) },
            'text/html': { schema: resolver(TransportExpoGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportExpoPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportFirebaseGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportFirebaseJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportFirebaseGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportFirebaseGetSchema) },
            'application/ld+json': { schema: resolver(TransportFirebaseJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFirebaseGetSchema) },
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
    validator('json', TransportFirebasePostSchema),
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
            'application/json': { schema: resolver(TransportFirebaseGetSchema) },
            'application/ld+json': { schema: resolver(TransportFirebaseJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFirebaseGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportFirebaseGetSchema) },
            'application/ld+json': { schema: resolver(TransportFirebaseJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFirebaseGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportFirebasePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportFortySixElksGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportFortySixElksJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportFortySixElksGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportFortySixElksGetSchema) },
            'application/ld+json': { schema: resolver(TransportFortySixElksJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFortySixElksGetSchema) },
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
    validator('json', TransportFortySixElksPostSchema),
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
            'application/json': { schema: resolver(TransportFortySixElksGetSchema) },
            'application/ld+json': { schema: resolver(TransportFortySixElksJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFortySixElksGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportFortySixElksGetSchema) },
            'application/ld+json': { schema: resolver(TransportFortySixElksJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFortySixElksGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportFortySixElksPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportFreeMobileGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportFreeMobileJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportFreeMobileGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportFreeMobileGetSchema) },
            'application/ld+json': { schema: resolver(TransportFreeMobileJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFreeMobileGetSchema) },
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
    validator('json', TransportFreeMobilePostSchema),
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
            'application/json': { schema: resolver(TransportFreeMobileGetSchema) },
            'application/ld+json': { schema: resolver(TransportFreeMobileJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFreeMobileGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportFreeMobileGetSchema) },
            'application/ld+json': { schema: resolver(TransportFreeMobileJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFreeMobileGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportFreeMobilePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportFreshdeskGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportFreshdeskJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportFreshdeskGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportFreshdeskGetSchema) },
            'application/ld+json': { schema: resolver(TransportFreshdeskJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFreshdeskGetSchema) },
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
    validator('json', TransportFreshdeskPostSchema),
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
            'application/json': { schema: resolver(TransportFreshdeskGetSchema) },
            'application/ld+json': { schema: resolver(TransportFreshdeskJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFreshdeskGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportFreshdeskGetSchema) },
            'application/ld+json': { schema: resolver(TransportFreshdeskJsonldGetSchema) },
            'text/html': { schema: resolver(TransportFreshdeskGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportFreshdeskPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportGatewayApiGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportGatewayApiJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportGatewayApiGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportGatewayApiGetSchema) },
            'application/ld+json': { schema: resolver(TransportGatewayApiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGatewayApiGetSchema) },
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
    validator('json', TransportGatewayApiPostSchema),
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
            'application/json': { schema: resolver(TransportGatewayApiGetSchema) },
            'application/ld+json': { schema: resolver(TransportGatewayApiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGatewayApiGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportGatewayApiGetSchema) },
            'application/ld+json': { schema: resolver(TransportGatewayApiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGatewayApiGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportGatewayApiPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportGitterGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportGitterJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportGitterGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportGitterGetSchema) },
            'application/ld+json': { schema: resolver(TransportGitterJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGitterGetSchema) },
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
    validator('json', TransportGitterPostSchema),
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
            'application/json': { schema: resolver(TransportGitterGetSchema) },
            'application/ld+json': { schema: resolver(TransportGitterJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGitterGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportGitterGetSchema) },
            'application/ld+json': { schema: resolver(TransportGitterJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGitterGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportGitterPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportGoogleChatGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportGoogleChatJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportGoogleChatGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportGoogleChatGetSchema) },
            'application/ld+json': { schema: resolver(TransportGoogleChatJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGoogleChatGetSchema) },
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
    validator('json', TransportGoogleChatPostSchema),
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
            'application/json': { schema: resolver(TransportGoogleChatGetSchema) },
            'application/ld+json': { schema: resolver(TransportGoogleChatJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGoogleChatGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportGoogleChatGetSchema) },
            'application/ld+json': { schema: resolver(TransportGoogleChatJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGoogleChatGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportGoogleChatPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportGotifyGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportGotifyJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportGotifyGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportGotifyGetSchema) },
            'application/ld+json': { schema: resolver(TransportGotifyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGotifyGetSchema) },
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
    validator('json', TransportGotifyPostSchema),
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
            'application/json': { schema: resolver(TransportGotifyGetSchema) },
            'application/ld+json': { schema: resolver(TransportGotifyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGotifyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportGotifyGetSchema) },
            'application/ld+json': { schema: resolver(TransportGotifyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportGotifyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportGotifyPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportHelpScoutGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportHelpScoutJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportHelpScoutGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportHelpScoutGetSchema) },
            'application/ld+json': { schema: resolver(TransportHelpScoutJsonldGetSchema) },
            'text/html': { schema: resolver(TransportHelpScoutGetSchema) },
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
    validator('json', TransportHelpScoutPostSchema),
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
            'application/json': { schema: resolver(TransportHelpScoutGetSchema) },
            'application/ld+json': { schema: resolver(TransportHelpScoutJsonldGetSchema) },
            'text/html': { schema: resolver(TransportHelpScoutGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportHelpScoutGetSchema) },
            'application/ld+json': { schema: resolver(TransportHelpScoutJsonldGetSchema) },
            'text/html': { schema: resolver(TransportHelpScoutGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportHelpScoutPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportInfobipGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportInfobipJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportInfobipGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportInfobipGetSchema) },
            'application/ld+json': { schema: resolver(TransportInfobipJsonldGetSchema) },
            'text/html': { schema: resolver(TransportInfobipGetSchema) },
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
    validator('json', TransportInfobipPostSchema),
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
            'application/json': { schema: resolver(TransportInfobipGetSchema) },
            'application/ld+json': { schema: resolver(TransportInfobipJsonldGetSchema) },
            'text/html': { schema: resolver(TransportInfobipGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportInfobipGetSchema) },
            'application/ld+json': { schema: resolver(TransportInfobipJsonldGetSchema) },
            'text/html': { schema: resolver(TransportInfobipGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportInfobipPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportIqsmsGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportIqsmsJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportIqsmsGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportIqsmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportIqsmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportIqsmsGetSchema) },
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
    validator('json', TransportIqsmsPostSchema),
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
            'application/json': { schema: resolver(TransportIqsmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportIqsmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportIqsmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportIqsmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportIqsmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportIqsmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportIqsmsPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportKazInfoTehGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportKazInfoTehJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportKazInfoTehGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportKazInfoTehGetSchema) },
            'application/ld+json': { schema: resolver(TransportKazInfoTehJsonldGetSchema) },
            'text/html': { schema: resolver(TransportKazInfoTehGetSchema) },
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
    validator('json', TransportKazInfoTehPostSchema),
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
            'application/json': { schema: resolver(TransportKazInfoTehGetSchema) },
            'application/ld+json': { schema: resolver(TransportKazInfoTehJsonldGetSchema) },
            'text/html': { schema: resolver(TransportKazInfoTehGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportKazInfoTehGetSchema) },
            'application/ld+json': { schema: resolver(TransportKazInfoTehJsonldGetSchema) },
            'text/html': { schema: resolver(TransportKazInfoTehGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportKazInfoTehPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportLightSmsGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportLightSmsJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportLightSmsGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportLightSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportLightSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLightSmsGetSchema) },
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
    validator('json', TransportLightSmsPostSchema),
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
            'application/json': { schema: resolver(TransportLightSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportLightSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLightSmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportLightSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportLightSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLightSmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportLightSmsPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportLineNotifyGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportLineNotifyJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportLineNotifyGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportLineNotifyGetSchema) },
            'application/ld+json': { schema: resolver(TransportLineNotifyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLineNotifyGetSchema) },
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
    validator('json', TransportLineNotifyPostSchema),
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
            'application/json': { schema: resolver(TransportLineNotifyGetSchema) },
            'application/ld+json': { schema: resolver(TransportLineNotifyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLineNotifyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportLineNotifyGetSchema) },
            'application/ld+json': { schema: resolver(TransportLineNotifyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLineNotifyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportLineNotifyPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportLinkedInGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportLinkedInJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportLinkedInGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportLinkedInGetSchema) },
            'application/ld+json': { schema: resolver(TransportLinkedInJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLinkedInGetSchema) },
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
    validator('json', TransportLinkedInPostSchema),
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
            'application/json': { schema: resolver(TransportLinkedInGetSchema) },
            'application/ld+json': { schema: resolver(TransportLinkedInJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLinkedInGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportLinkedInGetSchema) },
            'application/ld+json': { schema: resolver(TransportLinkedInJsonldGetSchema) },
            'text/html': { schema: resolver(TransportLinkedInGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportLinkedInPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMailjetGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMailjetJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMailjetGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMailjetGetSchema) },
            'application/ld+json': { schema: resolver(TransportMailjetJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMailjetGetSchema) },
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
    validator('json', TransportMailjetPostSchema),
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
            'application/json': { schema: resolver(TransportMailjetGetSchema) },
            'application/ld+json': { schema: resolver(TransportMailjetJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMailjetGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMailjetGetSchema) },
            'application/ld+json': { schema: resolver(TransportMailjetJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMailjetGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMailjetPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMastodonGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMastodonJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMastodonGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMastodonGetSchema) },
            'application/ld+json': { schema: resolver(TransportMastodonJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMastodonGetSchema) },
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
    validator('json', TransportMastodonPostSchema),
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
            'application/json': { schema: resolver(TransportMastodonGetSchema) },
            'application/ld+json': { schema: resolver(TransportMastodonJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMastodonGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMastodonGetSchema) },
            'application/ld+json': { schema: resolver(TransportMastodonJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMastodonGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMastodonPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMattermostGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMattermostJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMattermostGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMattermostGetSchema) },
            'application/ld+json': { schema: resolver(TransportMattermostJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMattermostGetSchema) },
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
    validator('json', TransportMattermostPostSchema),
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
            'application/json': { schema: resolver(TransportMattermostGetSchema) },
            'application/ld+json': { schema: resolver(TransportMattermostJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMattermostGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMattermostGetSchema) },
            'application/ld+json': { schema: resolver(TransportMattermostJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMattermostGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMattermostPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMercureGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMercureJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMercureGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMercureGetSchema) },
            'application/ld+json': { schema: resolver(TransportMercureJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMercureGetSchema) },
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
    validator('json', TransportMercurePostSchema),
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
            'application/json': { schema: resolver(TransportMercureGetSchema) },
            'application/ld+json': { schema: resolver(TransportMercureJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMercureGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMercureGetSchema) },
            'application/ld+json': { schema: resolver(TransportMercureJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMercureGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMercurePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMessageBirdGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMessageBirdJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMessageBirdGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMessageBirdGetSchema) },
            'application/ld+json': { schema: resolver(TransportMessageBirdJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMessageBirdGetSchema) },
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
    validator('json', TransportMessageBirdPostSchema),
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
            'application/json': { schema: resolver(TransportMessageBirdGetSchema) },
            'application/ld+json': { schema: resolver(TransportMessageBirdJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMessageBirdGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMessageBirdGetSchema) },
            'application/ld+json': { schema: resolver(TransportMessageBirdJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMessageBirdGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMessageBirdPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMessageMediaGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMessageMediaJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMessageMediaGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMessageMediaGetSchema) },
            'application/ld+json': { schema: resolver(TransportMessageMediaJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMessageMediaGetSchema) },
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
    validator('json', TransportMessageMediaPostSchema),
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
            'application/json': { schema: resolver(TransportMessageMediaGetSchema) },
            'application/ld+json': { schema: resolver(TransportMessageMediaJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMessageMediaGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMessageMediaGetSchema) },
            'application/ld+json': { schema: resolver(TransportMessageMediaJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMessageMediaGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMessageMediaPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMicrosoftTeamsGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMicrosoftTeamsJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMicrosoftTeamsGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMicrosoftTeamsGetSchema) },
            'application/ld+json': { schema: resolver(TransportMicrosoftTeamsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMicrosoftTeamsGetSchema) },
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
    validator('json', TransportMicrosoftTeamsPostSchema),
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
            'application/json': { schema: resolver(TransportMicrosoftTeamsGetSchema) },
            'application/ld+json': { schema: resolver(TransportMicrosoftTeamsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMicrosoftTeamsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMicrosoftTeamsGetSchema) },
            'application/ld+json': { schema: resolver(TransportMicrosoftTeamsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMicrosoftTeamsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMicrosoftTeamsPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportMobytGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportMobytJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportMobytGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportMobytGetSchema) },
            'application/ld+json': { schema: resolver(TransportMobytJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMobytGetSchema) },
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
    validator('json', TransportMobytPostSchema),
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
            'application/json': { schema: resolver(TransportMobytGetSchema) },
            'application/ld+json': { schema: resolver(TransportMobytJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMobytGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportMobytGetSchema) },
            'application/ld+json': { schema: resolver(TransportMobytJsonldGetSchema) },
            'text/html': { schema: resolver(TransportMobytGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportMobytPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportOctopushGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportOctopushJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportOctopushGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportOctopushGetSchema) },
            'application/ld+json': { schema: resolver(TransportOctopushJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOctopushGetSchema) },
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
    validator('json', TransportOctopushPostSchema),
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
            'application/json': { schema: resolver(TransportOctopushGetSchema) },
            'application/ld+json': { schema: resolver(TransportOctopushJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOctopushGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportOctopushGetSchema) },
            'application/ld+json': { schema: resolver(TransportOctopushJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOctopushGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportOctopushPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportOneSignalGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportOneSignalJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportOneSignalGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportOneSignalGetSchema) },
            'application/ld+json': { schema: resolver(TransportOneSignalJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOneSignalGetSchema) },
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
    validator('json', TransportOneSignalPostSchema),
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
            'application/json': { schema: resolver(TransportOneSignalGetSchema) },
            'application/ld+json': { schema: resolver(TransportOneSignalJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOneSignalGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportOneSignalGetSchema) },
            'application/ld+json': { schema: resolver(TransportOneSignalJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOneSignalGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportOneSignalPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportOpsgenieGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportOpsgenieJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportOpsgenieGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportOpsgenieGetSchema) },
            'application/ld+json': { schema: resolver(TransportOpsgenieJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOpsgenieGetSchema) },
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
    validator('json', TransportOpsgeniePostSchema),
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
            'application/json': { schema: resolver(TransportOpsgenieGetSchema) },
            'application/ld+json': { schema: resolver(TransportOpsgenieJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOpsgenieGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportOpsgenieGetSchema) },
            'application/ld+json': { schema: resolver(TransportOpsgenieJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOpsgenieGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportOpsgeniePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportOrangeSmsGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportOrangeSmsJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportOrangeSmsGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportOrangeSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportOrangeSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOrangeSmsGetSchema) },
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
    validator('json', TransportOrangeSmsPostSchema),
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
            'application/json': { schema: resolver(TransportOrangeSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportOrangeSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOrangeSmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportOrangeSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportOrangeSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOrangeSmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportOrangeSmsPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportOvhCloudGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportOvhCloudJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportOvhCloudGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportOvhCloudGetSchema) },
            'application/ld+json': { schema: resolver(TransportOvhCloudJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOvhCloudGetSchema) },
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
    validator('json', TransportOvhCloudPostSchema),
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
            'application/json': { schema: resolver(TransportOvhCloudGetSchema) },
            'application/ld+json': { schema: resolver(TransportOvhCloudJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOvhCloudGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportOvhCloudGetSchema) },
            'application/ld+json': { schema: resolver(TransportOvhCloudJsonldGetSchema) },
            'text/html': { schema: resolver(TransportOvhCloudGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportOvhCloudPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportPagerDutyGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportPagerDutyJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportPagerDutyGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportPagerDutyGetSchema) },
            'application/ld+json': { schema: resolver(TransportPagerDutyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPagerDutyGetSchema) },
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
    validator('json', TransportPagerDutyPostSchema),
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
            'application/json': { schema: resolver(TransportPagerDutyGetSchema) },
            'application/ld+json': { schema: resolver(TransportPagerDutyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPagerDutyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportPagerDutyGetSchema) },
            'application/ld+json': { schema: resolver(TransportPagerDutyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPagerDutyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportPagerDutyPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportPagerTreeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportPagerTreeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportPagerTreeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportPagerTreeGetSchema) },
            'application/ld+json': { schema: resolver(TransportPagerTreeJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPagerTreeGetSchema) },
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
    validator('json', TransportPagerTreePostSchema),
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
            'application/json': { schema: resolver(TransportPagerTreeGetSchema) },
            'application/ld+json': { schema: resolver(TransportPagerTreeJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPagerTreeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportPagerTreeGetSchema) },
            'application/ld+json': { schema: resolver(TransportPagerTreeJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPagerTreeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportPagerTreePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportPlivoGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportPlivoJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportPlivoGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportPlivoGetSchema) },
            'application/ld+json': { schema: resolver(TransportPlivoJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPlivoGetSchema) },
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
    validator('json', TransportPlivoPostSchema),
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
            'application/json': { schema: resolver(TransportPlivoGetSchema) },
            'application/ld+json': { schema: resolver(TransportPlivoJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPlivoGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportPlivoGetSchema) },
            'application/ld+json': { schema: resolver(TransportPlivoJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPlivoGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportPlivoPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportPushbulletGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportPushbulletJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportPushbulletGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportPushbulletGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushbulletJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushbulletGetSchema) },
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
    validator('json', TransportPushbulletPostSchema),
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
            'application/json': { schema: resolver(TransportPushbulletGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushbulletJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushbulletGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportPushbulletGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushbulletJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushbulletGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportPushbulletPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportPushoverGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportPushoverJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportPushoverGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportPushoverGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushoverJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushoverGetSchema) },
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
    validator('json', TransportPushoverPostSchema),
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
            'application/json': { schema: resolver(TransportPushoverGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushoverJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushoverGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportPushoverGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushoverJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushoverGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportPushoverPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportPushyGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportPushyJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportPushyGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportPushyGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushyGetSchema) },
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
    validator('json', TransportPushyPostSchema),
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
            'application/json': { schema: resolver(TransportPushyGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportPushyGetSchema) },
            'application/ld+json': { schema: resolver(TransportPushyJsonldGetSchema) },
            'text/html': { schema: resolver(TransportPushyGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportPushyPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportRingCentralGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportRingCentralJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportRingCentralGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportRingCentralGetSchema) },
            'application/ld+json': { schema: resolver(TransportRingCentralJsonldGetSchema) },
            'text/html': { schema: resolver(TransportRingCentralGetSchema) },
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
    validator('json', TransportRingCentralPostSchema),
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
            'application/json': { schema: resolver(TransportRingCentralGetSchema) },
            'application/ld+json': { schema: resolver(TransportRingCentralJsonldGetSchema) },
            'text/html': { schema: resolver(TransportRingCentralGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportRingCentralGetSchema) },
            'application/ld+json': { schema: resolver(TransportRingCentralJsonldGetSchema) },
            'text/html': { schema: resolver(TransportRingCentralGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportRingCentralPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportRocketChatGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportRocketChatJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportRocketChatGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportRocketChatGetSchema) },
            'application/ld+json': { schema: resolver(TransportRocketChatJsonldGetSchema) },
            'text/html': { schema: resolver(TransportRocketChatGetSchema) },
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
    validator('json', TransportRocketChatPostSchema),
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
            'application/json': { schema: resolver(TransportRocketChatGetSchema) },
            'application/ld+json': { schema: resolver(TransportRocketChatJsonldGetSchema) },
            'text/html': { schema: resolver(TransportRocketChatGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportRocketChatGetSchema) },
            'application/ld+json': { schema: resolver(TransportRocketChatJsonldGetSchema) },
            'text/html': { schema: resolver(TransportRocketChatGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportRocketChatPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSendberryGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSendberryJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSendberryGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSendberryGetSchema) },
            'application/ld+json': { schema: resolver(TransportSendberryJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSendberryGetSchema) },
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
    validator('json', TransportSendberryPostSchema),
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
            'application/json': { schema: resolver(TransportSendberryGetSchema) },
            'application/ld+json': { schema: resolver(TransportSendberryJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSendberryGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSendberryGetSchema) },
            'application/ld+json': { schema: resolver(TransportSendberryJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSendberryGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSendberryPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSendinblueGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSendinblueJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSendinblueGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSendinblueGetSchema) },
            'application/ld+json': { schema: resolver(TransportSendinblueJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSendinblueGetSchema) },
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
    validator('json', TransportSendinbluePostSchema),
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
            'application/json': { schema: resolver(TransportSendinblueGetSchema) },
            'application/ld+json': { schema: resolver(TransportSendinblueJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSendinblueGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSendinblueGetSchema) },
            'application/ld+json': { schema: resolver(TransportSendinblueJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSendinblueGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSendinbluePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSimpleTextinGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSimpleTextinJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSimpleTextinGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSimpleTextinGetSchema) },
            'application/ld+json': { schema: resolver(TransportSimpleTextinJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSimpleTextinGetSchema) },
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
    validator('json', TransportSimpleTextinPostSchema),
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
            'application/json': { schema: resolver(TransportSimpleTextinGetSchema) },
            'application/ld+json': { schema: resolver(TransportSimpleTextinJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSimpleTextinGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSimpleTextinGetSchema) },
            'application/ld+json': { schema: resolver(TransportSimpleTextinJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSimpleTextinGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSimpleTextinPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSinchGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSinchJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSinchGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSinchGetSchema) },
            'application/ld+json': { schema: resolver(TransportSinchJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSinchGetSchema) },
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
    validator('json', TransportSinchPostSchema),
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
            'application/json': { schema: resolver(TransportSinchGetSchema) },
            'application/ld+json': { schema: resolver(TransportSinchJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSinchGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSinchGetSchema) },
            'application/ld+json': { schema: resolver(TransportSinchJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSinchGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSinchPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSlackGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSlackJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSlackGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSlackGetSchema) },
            'application/ld+json': { schema: resolver(TransportSlackJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSlackGetSchema) },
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
    validator('json', TransportSlackPostSchema),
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
            'application/json': { schema: resolver(TransportSlackGetSchema) },
            'application/ld+json': { schema: resolver(TransportSlackJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSlackGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSlackGetSchema) },
            'application/ld+json': { schema: resolver(TransportSlackJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSlackGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSlackPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSmsBiurasGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSmsBiurasJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSmsBiurasGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSmsBiurasGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsBiurasJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsBiurasGetSchema) },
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
    validator('json', TransportSmsBiurasPostSchema),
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
            'application/json': { schema: resolver(TransportSmsBiurasGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsBiurasJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsBiurasGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSmsBiurasGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsBiurasJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsBiurasGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSmsBiurasPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSmsFactorGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSmsFactorJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSmsFactorGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSmsFactorGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsFactorJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsFactorGetSchema) },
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
    validator('json', TransportSmsFactorPostSchema),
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
            'application/json': { schema: resolver(TransportSmsFactorGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsFactorJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsFactorGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSmsFactorGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsFactorJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsFactorGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSmsFactorPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSms77GetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSms77JsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSms77GetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSms77GetSchema) },
            'application/ld+json': { schema: resolver(TransportSms77JsonldGetSchema) },
            'text/html': { schema: resolver(TransportSms77GetSchema) },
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
    validator('json', TransportSms77PostSchema),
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
            'application/json': { schema: resolver(TransportSms77GetSchema) },
            'application/ld+json': { schema: resolver(TransportSms77JsonldGetSchema) },
            'text/html': { schema: resolver(TransportSms77GetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSms77GetSchema) },
            'application/ld+json': { schema: resolver(TransportSms77JsonldGetSchema) },
            'text/html': { schema: resolver(TransportSms77GetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSms77PutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSmsapiGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSmsapiJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSmsapiGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSmsapiGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsapiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsapiGetSchema) },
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
    validator('json', TransportSmsapiPostSchema),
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
            'application/json': { schema: resolver(TransportSmsapiGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsapiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsapiGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSmsapiGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsapiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsapiGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSmsapiPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSmscGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSmscJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSmscGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSmscGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmscJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmscGetSchema) },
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
    validator('json', TransportSmscPostSchema),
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
            'application/json': { schema: resolver(TransportSmscGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmscJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmscGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSmscGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmscJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmscGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSmscPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSmsmodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSmsmodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSmsmodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSmsmodeGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsmodeJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsmodeGetSchema) },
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
    validator('json', TransportSmsmodePostSchema),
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
            'application/json': { schema: resolver(TransportSmsmodeGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsmodeJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsmodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSmsmodeGetSchema) },
            'application/ld+json': { schema: resolver(TransportSmsmodeJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSmsmodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSmsmodePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportSpotHitGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportSpotHitJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportSpotHitGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportSpotHitGetSchema) },
            'application/ld+json': { schema: resolver(TransportSpotHitJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSpotHitGetSchema) },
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
    validator('json', TransportSpotHitPostSchema),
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
            'application/json': { schema: resolver(TransportSpotHitGetSchema) },
            'application/ld+json': { schema: resolver(TransportSpotHitJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSpotHitGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportSpotHitGetSchema) },
            'application/ld+json': { schema: resolver(TransportSpotHitJsonldGetSchema) },
            'text/html': { schema: resolver(TransportSpotHitGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportSpotHitPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportTelegramGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportTelegramJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportTelegramGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportTelegramGetSchema) },
            'application/ld+json': { schema: resolver(TransportTelegramJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTelegramGetSchema) },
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
    validator('json', TransportTelegramPostSchema),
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
            'application/json': { schema: resolver(TransportTelegramGetSchema) },
            'application/ld+json': { schema: resolver(TransportTelegramJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTelegramGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportTelegramGetSchema) },
            'application/ld+json': { schema: resolver(TransportTelegramJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTelegramGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportTelegramPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportTelnyxGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportTelnyxJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportTelnyxGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportTelnyxGetSchema) },
            'application/ld+json': { schema: resolver(TransportTelnyxJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTelnyxGetSchema) },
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
    validator('json', TransportTelnyxPostSchema),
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
            'application/json': { schema: resolver(TransportTelnyxGetSchema) },
            'application/ld+json': { schema: resolver(TransportTelnyxJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTelnyxGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportTelnyxGetSchema) },
            'application/ld+json': { schema: resolver(TransportTelnyxJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTelnyxGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportTelnyxPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportTermiiGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportTermiiJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportTermiiGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportTermiiGetSchema) },
            'application/ld+json': { schema: resolver(TransportTermiiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTermiiGetSchema) },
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
    validator('json', TransportTermiiPostSchema),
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
            'application/json': { schema: resolver(TransportTermiiGetSchema) },
            'application/ld+json': { schema: resolver(TransportTermiiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTermiiGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportTermiiGetSchema) },
            'application/ld+json': { schema: resolver(TransportTermiiJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTermiiGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportTermiiPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportTrelloGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportTrelloJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportTrelloGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportTrelloGetSchema) },
            'application/ld+json': { schema: resolver(TransportTrelloJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTrelloGetSchema) },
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
    validator('json', TransportTrelloPostSchema),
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
            'application/json': { schema: resolver(TransportTrelloGetSchema) },
            'application/ld+json': { schema: resolver(TransportTrelloJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTrelloGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportTrelloGetSchema) },
            'application/ld+json': { schema: resolver(TransportTrelloJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTrelloGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportTrelloPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportTurboSmsGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportTurboSmsJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportTurboSmsGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportTurboSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportTurboSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTurboSmsGetSchema) },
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
    validator('json', TransportTurboSmsPostSchema),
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
            'application/json': { schema: resolver(TransportTurboSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportTurboSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTurboSmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportTurboSmsGetSchema) },
            'application/ld+json': { schema: resolver(TransportTurboSmsJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTurboSmsGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportTurboSmsPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportTwilioGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportTwilioJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportTwilioGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportTwilioGetSchema) },
            'application/ld+json': { schema: resolver(TransportTwilioJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTwilioGetSchema) },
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
    validator('json', TransportTwilioPostSchema),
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
            'application/json': { schema: resolver(TransportTwilioGetSchema) },
            'application/ld+json': { schema: resolver(TransportTwilioJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTwilioGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportTwilioGetSchema) },
            'application/ld+json': { schema: resolver(TransportTwilioJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTwilioGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportTwilioPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportTwitterGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportTwitterJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportTwitterGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportTwitterGetSchema) },
            'application/ld+json': { schema: resolver(TransportTwitterJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTwitterGetSchema) },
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
    validator('json', TransportTwitterPostSchema),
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
            'application/json': { schema: resolver(TransportTwitterGetSchema) },
            'application/ld+json': { schema: resolver(TransportTwitterJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTwitterGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportTwitterGetSchema) },
            'application/ld+json': { schema: resolver(TransportTwitterJsonldGetSchema) },
            'text/html': { schema: resolver(TransportTwitterGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportTwitterPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportVonageGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportVonageJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportVonageGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportVonageGetSchema) },
            'application/ld+json': { schema: resolver(TransportVonageJsonldGetSchema) },
            'text/html': { schema: resolver(TransportVonageGetSchema) },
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
    validator('json', TransportVonagePostSchema),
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
            'application/json': { schema: resolver(TransportVonageGetSchema) },
            'application/ld+json': { schema: resolver(TransportVonageJsonldGetSchema) },
            'text/html': { schema: resolver(TransportVonageGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportVonageGetSchema) },
            'application/ld+json': { schema: resolver(TransportVonageJsonldGetSchema) },
            'text/html': { schema: resolver(TransportVonageGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportVonagePutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportWebhookGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportWebhookJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportWebhookGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportWebhookGetSchema) },
            'application/ld+json': { schema: resolver(TransportWebhookJsonldGetSchema) },
            'text/html': { schema: resolver(TransportWebhookGetSchema) },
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
    validator('json', TransportWebhookPostSchema),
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
            'application/json': { schema: resolver(TransportWebhookGetSchema) },
            'application/ld+json': { schema: resolver(TransportWebhookJsonldGetSchema) },
            'text/html': { schema: resolver(TransportWebhookGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportWebhookGetSchema) },
            'application/ld+json': { schema: resolver(TransportWebhookJsonldGetSchema) },
            'text/html': { schema: resolver(TransportWebhookGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportWebhookPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportYunpianGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportYunpianJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportYunpianGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportYunpianGetSchema) },
            'application/ld+json': { schema: resolver(TransportYunpianJsonldGetSchema) },
            'text/html': { schema: resolver(TransportYunpianGetSchema) },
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
    validator('json', TransportYunpianPostSchema),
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
            'application/json': { schema: resolver(TransportYunpianGetSchema) },
            'application/ld+json': { schema: resolver(TransportYunpianJsonldGetSchema) },
            'text/html': { schema: resolver(TransportYunpianGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportYunpianGetSchema) },
            'application/ld+json': { schema: resolver(TransportYunpianJsonldGetSchema) },
            'text/html': { schema: resolver(TransportYunpianGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportYunpianPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportZendeskGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportZendeskJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportZendeskGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportZendeskGetSchema) },
            'application/ld+json': { schema: resolver(TransportZendeskJsonldGetSchema) },
            'text/html': { schema: resolver(TransportZendeskGetSchema) },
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
    validator('json', TransportZendeskPostSchema),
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
            'application/json': { schema: resolver(TransportZendeskGetSchema) },
            'application/ld+json': { schema: resolver(TransportZendeskJsonldGetSchema) },
            'text/html': { schema: resolver(TransportZendeskGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportZendeskGetSchema) },
            'application/ld+json': { schema: resolver(TransportZendeskJsonldGetSchema) },
            'text/html': { schema: resolver(TransportZendeskGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportZendeskPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(TransportZulipGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(TransportZulipJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(TransportZulipGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        dataSegmentCode: v.optional(v.string()),
        'dataSegmentCode[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        partition: v.optional(v.string()),
        'partition[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(TransportZulipGetSchema) },
            'application/ld+json': { schema: resolver(TransportZulipJsonldGetSchema) },
            'text/html': { schema: resolver(TransportZulipGetSchema) },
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
    validator('json', TransportZulipPostSchema),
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
            'application/json': { schema: resolver(TransportZulipGetSchema) },
            'application/ld+json': { schema: resolver(TransportZulipJsonldGetSchema) },
            'text/html': { schema: resolver(TransportZulipGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(TransportZulipGetSchema) },
            'application/ld+json': { schema: resolver(TransportZulipJsonldGetSchema) },
            'text/html': { schema: resolver(TransportZulipGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', TransportZulipPutSchema),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(UserAccountGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(UserAccountJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(UserAccountGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(v.array(UserAccountLevelCodeGetSchema)) },
            'application/ld+json': {
              schema: resolver(
                v.object({
                  'hydra:member': v.array(UserAccountLevelCodeJsonldGetSchema),
                  'hydra:search': v.optional(
                    v.partial(
                      v.object({
                        '@type': v.string(),
                        'hydra:mapping': v.array(
                          v.partial(
                            v.object({
                              '@type': v.string(),
                              property: v.nullable(v.string()),
                              required: v.boolean(),
                              variable: v.string(),
                            }),
                          ),
                        ),
                        'hydra:template': v.string(),
                        'hydra:variableRepresentation': v.string(),
                      }),
                    ),
                  ),
                  'hydra:totalItems': v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  'hydra:view': v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          '@id': v.string(),
                          '@type': v.string(),
                          'hydra:first': v.string(),
                          'hydra:last': v.string(),
                          'hydra:next': v.string(),
                          'hydra:previous': v.string(),
                        }),
                      ),
                      v.metadata({
                        examples: [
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
                  ),
                }),
              ),
            },
            'text/html': { schema: resolver(v.array(UserAccountLevelCodeGetSchema)) },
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'properties[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(UserAccountLevelCodeGetSchema) },
            'application/ld+json': { schema: resolver(UserAccountLevelCodeJsonldGetSchema) },
            'text/html': { schema: resolver(UserAccountLevelCodeGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(UserAccountGetSchema) },
            'application/ld+json': { schema: resolver(UserAccountJsonldGetSchema) },
            'text/html': { schema: resolver(UserAccountGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(UserAccountGetSchema) },
            'application/ld+json': { schema: resolver(UserAccountJsonldGetSchema) },
            'text/html': { schema: resolver(UserAccountGetSchema) },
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
    validator('param', v.object({ id: v.string() })),
    validator('json', UserAccountPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
