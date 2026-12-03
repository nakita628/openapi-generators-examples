import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AlertServicePostSchema,
  AlertServicePutSchema,
  MonitorPostSchema,
  MonitorPutSchema,
  PartitionPostSchema,
  PartitionPutSchema,
  PingPostSchema,
  TeamInvitationPostSchema,
  TeamMemberPutSchema,
  TransportAlertaPostSchema,
  TransportAlertaPutSchema,
  TransportAllMySmsPostSchema,
  TransportAllMySmsPutSchema,
  TransportAmazonSnsPostSchema,
  TransportAmazonSnsPutSchema,
  TransportBandwidthPostSchema,
  TransportBandwidthPutSchema,
  TransportChatworkPostSchema,
  TransportChatworkPutSchema,
  TransportClickSendPostSchema,
  TransportClickSendPutSchema,
  TransportClickatellPostSchema,
  TransportClickatellPutSchema,
  TransportContactEveryonePostSchema,
  TransportContactEveryonePutSchema,
  TransportDiscordPostSchema,
  TransportDiscordPutSchema,
  TransportEmailPostSchema,
  TransportEmailPutSchema,
  TransportEngagespotPostSchema,
  TransportEngagespotPutSchema,
  TransportEsendexPostSchema,
  TransportEsendexPutSchema,
  TransportExpoPostSchema,
  TransportExpoPutSchema,
  TransportFirebasePostSchema,
  TransportFirebasePutSchema,
  TransportFortySixElksPostSchema,
  TransportFortySixElksPutSchema,
  TransportFreeMobilePostSchema,
  TransportFreeMobilePutSchema,
  TransportFreshdeskPostSchema,
  TransportFreshdeskPutSchema,
  TransportGatewayApiPostSchema,
  TransportGatewayApiPutSchema,
  TransportGitterPostSchema,
  TransportGitterPutSchema,
  TransportGoogleChatPostSchema,
  TransportGoogleChatPutSchema,
  TransportGotifyPostSchema,
  TransportGotifyPutSchema,
  TransportHelpScoutPostSchema,
  TransportHelpScoutPutSchema,
  TransportInfobipPostSchema,
  TransportInfobipPutSchema,
  TransportIqsmsPostSchema,
  TransportIqsmsPutSchema,
  TransportKazInfoTehPostSchema,
  TransportKazInfoTehPutSchema,
  TransportLightSmsPostSchema,
  TransportLightSmsPutSchema,
  TransportLineNotifyPostSchema,
  TransportLineNotifyPutSchema,
  TransportLinkedInPostSchema,
  TransportLinkedInPutSchema,
  TransportMailjetPostSchema,
  TransportMailjetPutSchema,
  TransportMastodonPostSchema,
  TransportMastodonPutSchema,
  TransportMattermostPostSchema,
  TransportMattermostPutSchema,
  TransportMercurePostSchema,
  TransportMercurePutSchema,
  TransportMessageBirdPostSchema,
  TransportMessageBirdPutSchema,
  TransportMessageMediaPostSchema,
  TransportMessageMediaPutSchema,
  TransportMicrosoftTeamsPostSchema,
  TransportMicrosoftTeamsPutSchema,
  TransportMobytPostSchema,
  TransportMobytPutSchema,
  TransportOctopushPostSchema,
  TransportOctopushPutSchema,
  TransportOneSignalPostSchema,
  TransportOneSignalPutSchema,
  TransportOpsgeniePostSchema,
  TransportOpsgeniePutSchema,
  TransportOrangeSmsPostSchema,
  TransportOrangeSmsPutSchema,
  TransportOvhCloudPostSchema,
  TransportOvhCloudPutSchema,
  TransportPagerDutyPostSchema,
  TransportPagerDutyPutSchema,
  TransportPagerTreePostSchema,
  TransportPagerTreePutSchema,
  TransportPlivoPostSchema,
  TransportPlivoPutSchema,
  TransportPushbulletPostSchema,
  TransportPushbulletPutSchema,
  TransportPushoverPostSchema,
  TransportPushoverPutSchema,
  TransportPushyPostSchema,
  TransportPushyPutSchema,
  TransportRingCentralPostSchema,
  TransportRingCentralPutSchema,
  TransportRocketChatPostSchema,
  TransportRocketChatPutSchema,
  TransportSendberryPostSchema,
  TransportSendberryPutSchema,
  TransportSendinbluePostSchema,
  TransportSendinbluePutSchema,
  TransportSimpleTextinPostSchema,
  TransportSimpleTextinPutSchema,
  TransportSinchPostSchema,
  TransportSinchPutSchema,
  TransportSlackPostSchema,
  TransportSlackPutSchema,
  TransportSms77PostSchema,
  TransportSms77PutSchema,
  TransportSmsBiurasPostSchema,
  TransportSmsBiurasPutSchema,
  TransportSmsFactorPostSchema,
  TransportSmsFactorPutSchema,
  TransportSmsapiPostSchema,
  TransportSmsapiPutSchema,
  TransportSmscPostSchema,
  TransportSmscPutSchema,
  TransportSmsmodePostSchema,
  TransportSmsmodePutSchema,
  TransportSpotHitPostSchema,
  TransportSpotHitPutSchema,
  TransportTelegramPostSchema,
  TransportTelegramPutSchema,
  TransportTelnyxPostSchema,
  TransportTelnyxPutSchema,
  TransportTermiiPostSchema,
  TransportTermiiPutSchema,
  TransportTrelloPostSchema,
  TransportTrelloPutSchema,
  TransportTurboSmsPostSchema,
  TransportTurboSmsPutSchema,
  TransportTwilioPostSchema,
  TransportTwilioPutSchema,
  TransportTwitterPostSchema,
  TransportTwitterPutSchema,
  TransportVonagePostSchema,
  TransportVonagePutSchema,
  TransportWebhookPostSchema,
  TransportWebhookPutSchema,
  TransportYunpianPostSchema,
  TransportYunpianPutSchema,
  TransportZendeskPostSchema,
  TransportZendeskPutSchema,
  TransportZulipPostSchema,
  TransportZulipPutSchema,
  UserAccountPutSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/alert-log',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        monitor: Type.Optional(Type.String()),
        'monitor[]': Type.Optional(Type.Array(Type.String())),
        alertService: Type.Optional(Type.String()),
        'alertService[]': Type.Optional(Type.Array(Type.String())),
        alertLogStatusCode: Type.Optional(Type.String()),
        'alertLogStatusCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-log-status-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-log-status-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/alert-log/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/alert-service',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/alert-service', tbValidator('json', AlertServicePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/alert-service-transport-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-service-transport-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-service/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/alert-service/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AlertServicePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/alert-service/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/credits-consumption',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/credits-consumption/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/http-method-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/http-method-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media-object',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media-object',
    tbValidator(
      'form',
      Type.Object({
        dataSegmentCode: Type.Optional(
          Type.String({
            description:
              'User-provided string on which to segment and filter data. Max 50 characters.',
          }),
        ),
        file: Type.Optional(Type.String()),
        keywords: Type.Optional(
          Type.String({
            description:
              'A string of keywords that can be used to search for a resource. Max 100 characters.',
          }),
        ),
        partition: Type.Optional(
          Type.String({
            description: 'The unique id of the partition. Can be just the id or an IRI.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/media-object/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/media-object/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/monitor', tbValidator('json', MonitorPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/monitor-status-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-status-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-status-log',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        monitor: Type.Optional(Type.String()),
        'monitor[]': Type.Optional(Type.Array(Type.String())),
        monitorStatusCode: Type.Optional(Type.String()),
        'monitorStatusCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-status-log/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-type-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monitor-type-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/monitor/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', MonitorPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/monitor/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/partition',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/partition', tbValidator('json', PartitionPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/partition/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/partition/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PartitionPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/partition/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ping',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        monitor: Type.Optional(Type.String()),
        'monitor[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ping', tbValidator('json', PingPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ping-method-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ping-method-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ping/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team-invitation',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        inviteeEmail: Type.Optional(Type.String()),
        'inviteeEmail[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/team-invitation', tbValidator('json', TeamInvitationPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team-invitation/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/team-invitation/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        userAccount: Type.Optional(Type.String()),
        'userAccount[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member-role-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member-role-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/team-member/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/team-member/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TeamMemberPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/team-member/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/timezone-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/timezone-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-alerta',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-alerta', tbValidator('json', TransportAlertaPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-alerta/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-alerta/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportAlertaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-alerta/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-all-my-sms',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-all-my-sms', tbValidator('json', TransportAllMySmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-all-my-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-all-my-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportAllMySmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-all-my-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-amazon-sns',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-amazon-sns', tbValidator('json', TransportAmazonSnsPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-amazon-sns/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-amazon-sns/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportAmazonSnsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-amazon-sns/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-bandwidth',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-bandwidth', tbValidator('json', TransportBandwidthPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-bandwidth/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-bandwidth/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportBandwidthPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-bandwidth/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-chatwork',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-chatwork', tbValidator('json', TransportChatworkPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-chatwork/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-chatwork/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportChatworkPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-chatwork/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-click-send',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-click-send', tbValidator('json', TransportClickSendPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-click-send/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-click-send/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportClickSendPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-click-send/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-clickatell',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-clickatell', tbValidator('json', TransportClickatellPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-clickatell/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-clickatell/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportClickatellPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-clickatell/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-contact-everyone',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-contact-everyone',
    tbValidator('json', TransportContactEveryonePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-contact-everyone/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-contact-everyone/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportContactEveryonePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-contact-everyone/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-discord',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-discord', tbValidator('json', TransportDiscordPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-discord/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-discord/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportDiscordPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-discord/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-email',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-email', tbValidator('json', TransportEmailPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-email/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-email/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportEmailPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-email/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-engagespot',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-engagespot', tbValidator('json', TransportEngagespotPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-engagespot/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-engagespot/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportEngagespotPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-engagespot/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-esendex',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-esendex', tbValidator('json', TransportEsendexPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-esendex/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-esendex/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportEsendexPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-esendex/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-expo',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-expo', tbValidator('json', TransportExpoPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-expo/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-expo/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportExpoPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-expo/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-firebase',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-firebase', tbValidator('json', TransportFirebasePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-firebase/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-firebase/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportFirebasePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-firebase/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-forty-six-elks',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-forty-six-elks',
    tbValidator('json', TransportFortySixElksPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-forty-six-elks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-forty-six-elks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportFortySixElksPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-forty-six-elks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-free-mobile',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-free-mobile', tbValidator('json', TransportFreeMobilePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-free-mobile/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-free-mobile/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportFreeMobilePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-free-mobile/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-freshdesk',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-freshdesk', tbValidator('json', TransportFreshdeskPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-freshdesk/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-freshdesk/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportFreshdeskPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-freshdesk/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gateway-api',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-gateway-api', tbValidator('json', TransportGatewayApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-gateway-api/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-gateway-api/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportGatewayApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-gateway-api/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gitter',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-gitter', tbValidator('json', TransportGitterPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-gitter/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-gitter/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportGitterPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-gitter/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-google-chat',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-google-chat', tbValidator('json', TransportGoogleChatPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-google-chat/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-google-chat/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportGoogleChatPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-google-chat/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-gotify',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-gotify', tbValidator('json', TransportGotifyPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-gotify/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-gotify/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportGotifyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-gotify/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-help-scout',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-help-scout', tbValidator('json', TransportHelpScoutPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-help-scout/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-help-scout/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportHelpScoutPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-help-scout/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-infobip',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-infobip', tbValidator('json', TransportInfobipPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-infobip/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-infobip/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportInfobipPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-infobip/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-iqsms',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-iqsms', tbValidator('json', TransportIqsmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-iqsms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-iqsms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportIqsmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-iqsms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-kaz-info-teh',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-kaz-info-teh',
    tbValidator('json', TransportKazInfoTehPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-kaz-info-teh/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-kaz-info-teh/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportKazInfoTehPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-kaz-info-teh/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-light-sms',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-light-sms', tbValidator('json', TransportLightSmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-light-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-light-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportLightSmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-light-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-line-notify',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-line-notify', tbValidator('json', TransportLineNotifyPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-line-notify/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-line-notify/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportLineNotifyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-line-notify/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-linked-in',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-linked-in', tbValidator('json', TransportLinkedInPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-linked-in/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-linked-in/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportLinkedInPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-linked-in/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mailjet',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mailjet', tbValidator('json', TransportMailjetPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mailjet/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mailjet/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMailjetPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mailjet/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mastodon',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mastodon', tbValidator('json', TransportMastodonPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mastodon/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mastodon/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMastodonPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mastodon/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mattermost',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mattermost', tbValidator('json', TransportMattermostPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mattermost/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mattermost/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMattermostPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mattermost/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mercure',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mercure', tbValidator('json', TransportMercurePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mercure/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mercure/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMercurePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mercure/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-bird',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-message-bird',
    tbValidator('json', TransportMessageBirdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-bird/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-message-bird/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMessageBirdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-message-bird/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-media',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-message-media',
    tbValidator('json', TransportMessageMediaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-message-media/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-message-media/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMessageMediaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-message-media/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-microsoft-teams',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-microsoft-teams',
    tbValidator('json', TransportMicrosoftTeamsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-microsoft-teams/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-microsoft-teams/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMicrosoftTeamsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-microsoft-teams/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mobyt',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mobyt', tbValidator('json', TransportMobytPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mobyt/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-mobyt/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportMobytPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-mobyt/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-octopush',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-octopush', tbValidator('json', TransportOctopushPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-octopush/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-octopush/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportOctopushPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-octopush/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-one-signal',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-one-signal', tbValidator('json', TransportOneSignalPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-one-signal/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-one-signal/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportOneSignalPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-one-signal/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-opsgenie',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-opsgenie', tbValidator('json', TransportOpsgeniePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-opsgenie/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-opsgenie/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportOpsgeniePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-opsgenie/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-orange-sms',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-orange-sms', tbValidator('json', TransportOrangeSmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-orange-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-orange-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportOrangeSmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-orange-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-ovh-cloud',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-ovh-cloud', tbValidator('json', TransportOvhCloudPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-ovh-cloud/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-ovh-cloud/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportOvhCloudPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-ovh-cloud/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pager-duty',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pager-duty', tbValidator('json', TransportPagerDutyPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pager-duty/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pager-duty/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportPagerDutyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pager-duty/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pager-tree',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pager-tree', tbValidator('json', TransportPagerTreePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pager-tree/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pager-tree/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportPagerTreePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pager-tree/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-plivo',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-plivo', tbValidator('json', TransportPlivoPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-plivo/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-plivo/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportPlivoPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-plivo/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushbullet',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pushbullet', tbValidator('json', TransportPushbulletPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pushbullet/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pushbullet/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportPushbulletPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pushbullet/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushover',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pushover', tbValidator('json', TransportPushoverPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pushover/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pushover/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportPushoverPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pushover/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-pushy',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pushy', tbValidator('json', TransportPushyPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pushy/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-pushy/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportPushyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-pushy/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-ring-central',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-ring-central',
    tbValidator('json', TransportRingCentralPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-ring-central/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-ring-central/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportRingCentralPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-ring-central/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-rocket-chat',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-rocket-chat', tbValidator('json', TransportRocketChatPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-rocket-chat/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-rocket-chat/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportRocketChatPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-rocket-chat/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sendberry',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sendberry', tbValidator('json', TransportSendberryPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sendberry/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sendberry/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSendberryPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sendberry/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sendinblue',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sendinblue', tbValidator('json', TransportSendinbluePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sendinblue/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sendinblue/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSendinbluePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sendinblue/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-simple-textin',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-simple-textin',
    tbValidator('json', TransportSimpleTextinPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-simple-textin/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-simple-textin/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSimpleTextinPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-simple-textin/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sinch',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sinch', tbValidator('json', TransportSinchPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sinch/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sinch/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSinchPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sinch/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-slack',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-slack', tbValidator('json', TransportSlackPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-slack/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-slack/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSlackPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-slack/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms-biuras',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sms-biuras', tbValidator('json', TransportSmsBiurasPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sms-biuras/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sms-biuras/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSmsBiurasPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sms-biuras/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms-factor',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sms-factor', tbValidator('json', TransportSmsFactorPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sms-factor/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sms-factor/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSmsFactorPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sms-factor/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sms77',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sms77', tbValidator('json', TransportSms77PostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sms77/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-sms77/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSms77PutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-sms77/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsapi',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-smsapi', tbValidator('json', TransportSmsapiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-smsapi/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-smsapi/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSmsapiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-smsapi/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsc',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-smsc', tbValidator('json', TransportSmscPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-smsc/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-smsc/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSmscPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-smsc/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-smsmode',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-smsmode', tbValidator('json', TransportSmsmodePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-smsmode/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-smsmode/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSmsmodePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-smsmode/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-spot-hit',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-spot-hit', tbValidator('json', TransportSpotHitPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-spot-hit/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-spot-hit/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportSpotHitPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-spot-hit/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-telegram',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-telegram', tbValidator('json', TransportTelegramPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-telegram/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-telegram/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportTelegramPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-telegram/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-telnyx',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-telnyx', tbValidator('json', TransportTelnyxPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-telnyx/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-telnyx/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportTelnyxPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-telnyx/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-termii',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-termii', tbValidator('json', TransportTermiiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-termii/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-termii/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportTermiiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-termii/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-trello',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-trello', tbValidator('json', TransportTrelloPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-trello/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-trello/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportTrelloPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-trello/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-turbo-sms',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-turbo-sms', tbValidator('json', TransportTurboSmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-turbo-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-turbo-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportTurboSmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-turbo-sms/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-twilio',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-twilio', tbValidator('json', TransportTwilioPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-twilio/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-twilio/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportTwilioPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-twilio/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-twitter',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-twitter', tbValidator('json', TransportTwitterPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-twitter/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-twitter/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportTwitterPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-twitter/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-vonage',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-vonage', tbValidator('json', TransportVonagePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-vonage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-vonage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportVonagePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-vonage/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-webhook',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-webhook', tbValidator('json', TransportWebhookPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-webhook/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-webhook/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportWebhookPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-webhook/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-yunpian',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-yunpian', tbValidator('json', TransportYunpianPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-yunpian/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-yunpian/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportYunpianPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-yunpian/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-zendesk',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-zendesk', tbValidator('json', TransportZendeskPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-zendesk/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-zendesk/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportZendeskPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-zendesk/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-zulip',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dataSegmentCode: Type.Optional(Type.String()),
        'dataSegmentCode[]': Type.Optional(Type.Array(Type.String())),
        partition: Type.Optional(Type.String()),
        'partition[]': Type.Optional(Type.Array(Type.String())),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-zulip', tbValidator('json', TransportZulipPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-zulip/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-zulip/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', TransportZulipPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-zulip/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account-level-code',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'properties[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account-level-code/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user-account/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user-account/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UserAccountPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
