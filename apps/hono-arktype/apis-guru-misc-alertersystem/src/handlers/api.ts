import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'monitor?': 'string',
        'monitor[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'alertService?': 'string',
        'alertService[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'alertLogStatusCode?': 'string',
        'alertLogStatusCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-log-status-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/alert-log-status-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/alert-log/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/alert-service',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/alert-service', sValidator('json', AlertServicePostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/alert-service-transport-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alert-service-transport-code/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/alert-service/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/alert-service/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AlertServicePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/alert-service/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/credits-consumption',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/credits-consumption/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/http-method-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/http-method-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/media-object',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media-object',
    sValidator(
      'form',
      type({
        'dataSegmentCode?': type('string').describe(
          'User-provided string on which to segment and filter data. Max 50 characters.',
        ),
        'file?': 'File',
        'keywords?': type('string').describe(
          'A string of keywords that can be used to search for a resource. Max 100 characters.',
        ),
        'partition?': type('string').describe(
          'The unique id of the partition. Can be just the id or an IRI.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/media-object/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/media-object/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/monitor',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/monitor', sValidator('json', MonitorPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/monitor-status-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor-status-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/monitor-status-log',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'monitor?': 'string',
        'monitor[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'monitorStatusCode?': 'string',
        'monitorStatusCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor-status-log/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/monitor-type-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monitor-type-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/monitor/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/monitor/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', MonitorPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/monitor/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/partition',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/partition', sValidator('json', PartitionPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/partition/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/partition/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PartitionPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/partition/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ping',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'monitor?': 'string',
        'monitor[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/ping', sValidator('json', PingPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ping-method-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ping-method-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/ping/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team-invitation',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'inviteeEmail?': 'string',
        'inviteeEmail[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/team-invitation', sValidator('json', TeamInvitationPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/team-invitation/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/team-invitation/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/team-member',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'userAccount?': 'string',
        'userAccount[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/team-member-role-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/team-member-role-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/team-member/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/team-member/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TeamMemberPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/team-member/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/timezone-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/timezone-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-alerta',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-alerta', sValidator('json', TransportAlertaPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-alerta/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-alerta/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportAlertaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-alerta/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-all-my-sms',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-all-my-sms', sValidator('json', TransportAllMySmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-all-my-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-all-my-sms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportAllMySmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-all-my-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-amazon-sns',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-amazon-sns', sValidator('json', TransportAmazonSnsPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-amazon-sns/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-amazon-sns/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportAmazonSnsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-amazon-sns/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-bandwidth',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-bandwidth', sValidator('json', TransportBandwidthPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-bandwidth/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-bandwidth/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportBandwidthPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-bandwidth/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-chatwork',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-chatwork', sValidator('json', TransportChatworkPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-chatwork/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-chatwork/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportChatworkPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-chatwork/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-click-send',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-click-send', sValidator('json', TransportClickSendPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-click-send/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-click-send/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportClickSendPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-click-send/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-clickatell',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-clickatell', sValidator('json', TransportClickatellPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-clickatell/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-clickatell/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportClickatellPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-clickatell/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-contact-everyone',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-contact-everyone',
    sValidator('json', TransportContactEveryonePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-contact-everyone/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/transport-contact-everyone/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportContactEveryonePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-contact-everyone/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-discord',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-discord', sValidator('json', TransportDiscordPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-discord/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-discord/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportDiscordPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-discord/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-email',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-email', sValidator('json', TransportEmailPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-email/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-email/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportEmailPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-email/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-engagespot',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-engagespot', sValidator('json', TransportEngagespotPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-engagespot/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-engagespot/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportEngagespotPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-engagespot/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-esendex',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-esendex', sValidator('json', TransportEsendexPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-esendex/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-esendex/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportEsendexPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-esendex/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-expo',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-expo', sValidator('json', TransportExpoPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-expo/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-expo/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportExpoPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-expo/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-firebase',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-firebase', sValidator('json', TransportFirebasePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-firebase/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-firebase/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportFirebasePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-firebase/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-forty-six-elks',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-forty-six-elks',
    sValidator('json', TransportFortySixElksPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transport-forty-six-elks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-forty-six-elks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportFortySixElksPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-forty-six-elks/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-free-mobile',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-free-mobile', sValidator('json', TransportFreeMobilePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-free-mobile/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-free-mobile/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportFreeMobilePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-free-mobile/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-freshdesk',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-freshdesk', sValidator('json', TransportFreshdeskPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-freshdesk/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-freshdesk/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportFreshdeskPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-freshdesk/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-gateway-api',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-gateway-api', sValidator('json', TransportGatewayApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-gateway-api/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-gateway-api/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportGatewayApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-gateway-api/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-gitter',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-gitter', sValidator('json', TransportGitterPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-gitter/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-gitter/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportGitterPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-gitter/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-google-chat',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-google-chat', sValidator('json', TransportGoogleChatPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-google-chat/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-google-chat/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportGoogleChatPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-google-chat/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-gotify',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-gotify', sValidator('json', TransportGotifyPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-gotify/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-gotify/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportGotifyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-gotify/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-help-scout',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-help-scout', sValidator('json', TransportHelpScoutPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-help-scout/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-help-scout/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportHelpScoutPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-help-scout/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-infobip',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-infobip', sValidator('json', TransportInfobipPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-infobip/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-infobip/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportInfobipPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-infobip/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-iqsms',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-iqsms', sValidator('json', TransportIqsmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-iqsms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-iqsms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportIqsmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-iqsms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-kaz-info-teh',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-kaz-info-teh', sValidator('json', TransportKazInfoTehPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-kaz-info-teh/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-kaz-info-teh/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportKazInfoTehPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-kaz-info-teh/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-light-sms',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-light-sms', sValidator('json', TransportLightSmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-light-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-light-sms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportLightSmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-light-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-line-notify',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-line-notify', sValidator('json', TransportLineNotifyPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-line-notify/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-line-notify/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportLineNotifyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-line-notify/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-linked-in',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-linked-in', sValidator('json', TransportLinkedInPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-linked-in/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-linked-in/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportLinkedInPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-linked-in/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mailjet',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mailjet', sValidator('json', TransportMailjetPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-mailjet/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-mailjet/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMailjetPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-mailjet/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mastodon',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mastodon', sValidator('json', TransportMastodonPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-mastodon/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-mastodon/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMastodonPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-mastodon/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mattermost',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mattermost', sValidator('json', TransportMattermostPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-mattermost/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-mattermost/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMattermostPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-mattermost/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-mercure',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mercure', sValidator('json', TransportMercurePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-mercure/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-mercure/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMercurePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-mercure/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-message-bird',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-message-bird',
    sValidator('json', TransportMessageBirdPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transport-message-bird/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-message-bird/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMessageBirdPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-message-bird/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-message-media',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-message-media',
    sValidator('json', TransportMessageMediaPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transport-message-media/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-message-media/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMessageMediaPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-message-media/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-microsoft-teams',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-microsoft-teams',
    sValidator('json', TransportMicrosoftTeamsPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transport-microsoft-teams/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-microsoft-teams/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMicrosoftTeamsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-microsoft-teams/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-mobyt',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-mobyt', sValidator('json', TransportMobytPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-mobyt/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-mobyt/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportMobytPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-mobyt/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-octopush',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-octopush', sValidator('json', TransportOctopushPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-octopush/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-octopush/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportOctopushPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-octopush/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-one-signal',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-one-signal', sValidator('json', TransportOneSignalPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-one-signal/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-one-signal/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportOneSignalPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-one-signal/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-opsgenie',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-opsgenie', sValidator('json', TransportOpsgeniePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-opsgenie/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-opsgenie/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportOpsgeniePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-opsgenie/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-orange-sms',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-orange-sms', sValidator('json', TransportOrangeSmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-orange-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-orange-sms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportOrangeSmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-orange-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-ovh-cloud',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-ovh-cloud', sValidator('json', TransportOvhCloudPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-ovh-cloud/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-ovh-cloud/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportOvhCloudPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-ovh-cloud/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pager-duty',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pager-duty', sValidator('json', TransportPagerDutyPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-pager-duty/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-pager-duty/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportPagerDutyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-pager-duty/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pager-tree',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pager-tree', sValidator('json', TransportPagerTreePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-pager-tree/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-pager-tree/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportPagerTreePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-pager-tree/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-plivo',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-plivo', sValidator('json', TransportPlivoPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-plivo/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-plivo/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportPlivoPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-plivo/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pushbullet',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pushbullet', sValidator('json', TransportPushbulletPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-pushbullet/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-pushbullet/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportPushbulletPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-pushbullet/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pushover',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pushover', sValidator('json', TransportPushoverPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-pushover/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-pushover/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportPushoverPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-pushover/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-pushy',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-pushy', sValidator('json', TransportPushyPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-pushy/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-pushy/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportPushyPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-pushy/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-ring-central',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-ring-central',
    sValidator('json', TransportRingCentralPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transport-ring-central/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-ring-central/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportRingCentralPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-ring-central/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-rocket-chat',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-rocket-chat', sValidator('json', TransportRocketChatPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-rocket-chat/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-rocket-chat/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportRocketChatPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-rocket-chat/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sendberry',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sendberry', sValidator('json', TransportSendberryPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-sendberry/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-sendberry/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSendberryPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-sendberry/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sendinblue',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sendinblue', sValidator('json', TransportSendinbluePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-sendinblue/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-sendinblue/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSendinbluePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-sendinblue/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-simple-textin',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transport-simple-textin',
    sValidator('json', TransportSimpleTextinPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transport-simple-textin/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-simple-textin/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSimpleTextinPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transport-simple-textin/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transport-sinch',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sinch', sValidator('json', TransportSinchPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-sinch/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-sinch/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSinchPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-sinch/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-slack',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-slack', sValidator('json', TransportSlackPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-slack/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-slack/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSlackPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-slack/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sms-biuras',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sms-biuras', sValidator('json', TransportSmsBiurasPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-sms-biuras/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-sms-biuras/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSmsBiurasPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-sms-biuras/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sms-factor',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sms-factor', sValidator('json', TransportSmsFactorPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-sms-factor/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-sms-factor/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSmsFactorPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-sms-factor/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-sms77',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-sms77', sValidator('json', TransportSms77PostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-sms77/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-sms77/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSms77PutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-sms77/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-smsapi',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-smsapi', sValidator('json', TransportSmsapiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-smsapi/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-smsapi/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSmsapiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-smsapi/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-smsc',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-smsc', sValidator('json', TransportSmscPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-smsc/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-smsc/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSmscPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-smsc/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-smsmode',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-smsmode', sValidator('json', TransportSmsmodePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-smsmode/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-smsmode/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSmsmodePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-smsmode/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-spot-hit',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-spot-hit', sValidator('json', TransportSpotHitPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-spot-hit/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-spot-hit/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportSpotHitPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-spot-hit/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-telegram',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-telegram', sValidator('json', TransportTelegramPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-telegram/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-telegram/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportTelegramPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-telegram/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-telnyx',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-telnyx', sValidator('json', TransportTelnyxPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-telnyx/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-telnyx/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportTelnyxPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-telnyx/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-termii',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-termii', sValidator('json', TransportTermiiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-termii/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-termii/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportTermiiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-termii/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-trello',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-trello', sValidator('json', TransportTrelloPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-trello/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-trello/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportTrelloPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-trello/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-turbo-sms',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-turbo-sms', sValidator('json', TransportTurboSmsPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-turbo-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-turbo-sms/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportTurboSmsPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-turbo-sms/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-twilio',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-twilio', sValidator('json', TransportTwilioPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-twilio/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-twilio/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportTwilioPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-twilio/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-twitter',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-twitter', sValidator('json', TransportTwitterPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-twitter/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-twitter/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportTwitterPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-twitter/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-vonage',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-vonage', sValidator('json', TransportVonagePostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-vonage/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-vonage/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportVonagePutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-vonage/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-webhook',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-webhook', sValidator('json', TransportWebhookPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-webhook/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-webhook/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportWebhookPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-webhook/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-yunpian',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-yunpian', sValidator('json', TransportYunpianPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-yunpian/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-yunpian/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportYunpianPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-yunpian/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-zendesk',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-zendesk', sValidator('json', TransportZendeskPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-zendesk/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-zendesk/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportZendeskPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-zendesk/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/transport-zulip',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'partition?': 'string',
        'partition[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/transport-zulip', sValidator('json', TransportZulipPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/transport-zulip/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/transport-zulip/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TransportZulipPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/transport-zulip/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user-account',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user-account-level-code',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'properties[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user-account-level-code/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/user-account/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/user-account/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UserAccountPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
