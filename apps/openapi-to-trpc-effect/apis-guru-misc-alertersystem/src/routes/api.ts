import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AlertLogGetSchema,
  AlertLogStatusCodeGetSchema,
  AlertServiceGetSchema,
  AlertServicePostSchema,
  AlertServiceTransportCodeGetSchema,
  CreditsConsumptionGetSchema,
  HttpMethodCodeGetSchema,
  MediaObjectGetSchema,
  MonitorGetSchema,
  MonitorPostSchema,
  MonitorStatusCodeGetSchema,
  MonitorStatusLogGetSchema,
  MonitorTypeCodeGetSchema,
  PartitionGetSchema,
  PartitionPostSchema,
  PingGetSchema,
  PingMethodCodeGetSchema,
  PingPostSchema,
  TeamInvitationGetSchema,
  TeamInvitationPostSchema,
  TeamMemberGetSchema,
  TeamMemberRoleCodeGetSchema,
  TimezoneCodeGetSchema,
  TransportAlertaGetSchema,
  TransportAlertaPostSchema,
  TransportAllMySmsGetSchema,
  TransportAllMySmsPostSchema,
  TransportAmazonSnsGetSchema,
  TransportAmazonSnsPostSchema,
  TransportBandwidthGetSchema,
  TransportBandwidthPostSchema,
  TransportChatworkGetSchema,
  TransportChatworkPostSchema,
  TransportClickSendGetSchema,
  TransportClickSendPostSchema,
  TransportClickatellGetSchema,
  TransportClickatellPostSchema,
  TransportContactEveryoneGetSchema,
  TransportContactEveryonePostSchema,
  TransportDiscordGetSchema,
  TransportDiscordPostSchema,
  TransportEmailGetSchema,
  TransportEmailPostSchema,
  TransportEngagespotGetSchema,
  TransportEngagespotPostSchema,
  TransportEsendexGetSchema,
  TransportEsendexPostSchema,
  TransportExpoGetSchema,
  TransportExpoPostSchema,
  TransportFirebaseGetSchema,
  TransportFirebasePostSchema,
  TransportFortySixElksGetSchema,
  TransportFortySixElksPostSchema,
  TransportFreeMobileGetSchema,
  TransportFreeMobilePostSchema,
  TransportFreshdeskGetSchema,
  TransportFreshdeskPostSchema,
  TransportGatewayApiGetSchema,
  TransportGatewayApiPostSchema,
  TransportGitterGetSchema,
  TransportGitterPostSchema,
  TransportGoogleChatGetSchema,
  TransportGoogleChatPostSchema,
  TransportGotifyGetSchema,
  TransportGotifyPostSchema,
  TransportHelpScoutGetSchema,
  TransportHelpScoutPostSchema,
  TransportInfobipGetSchema,
  TransportInfobipPostSchema,
  TransportIqsmsGetSchema,
  TransportIqsmsPostSchema,
  TransportKazInfoTehGetSchema,
  TransportKazInfoTehPostSchema,
  TransportLightSmsGetSchema,
  TransportLightSmsPostSchema,
  TransportLineNotifyGetSchema,
  TransportLineNotifyPostSchema,
  TransportLinkedInGetSchema,
  TransportLinkedInPostSchema,
  TransportMailjetGetSchema,
  TransportMailjetPostSchema,
  TransportMastodonGetSchema,
  TransportMastodonPostSchema,
  TransportMattermostGetSchema,
  TransportMattermostPostSchema,
  TransportMercureGetSchema,
  TransportMercurePostSchema,
  TransportMessageBirdGetSchema,
  TransportMessageBirdPostSchema,
  TransportMessageMediaGetSchema,
  TransportMessageMediaPostSchema,
  TransportMicrosoftTeamsGetSchema,
  TransportMicrosoftTeamsPostSchema,
  TransportMobytGetSchema,
  TransportMobytPostSchema,
  TransportOctopushGetSchema,
  TransportOctopushPostSchema,
  TransportOneSignalGetSchema,
  TransportOneSignalPostSchema,
  TransportOpsgenieGetSchema,
  TransportOpsgeniePostSchema,
  TransportOrangeSmsGetSchema,
  TransportOrangeSmsPostSchema,
  TransportOvhCloudGetSchema,
  TransportOvhCloudPostSchema,
  TransportPagerDutyGetSchema,
  TransportPagerDutyPostSchema,
  TransportPagerTreeGetSchema,
  TransportPagerTreePostSchema,
  TransportPlivoGetSchema,
  TransportPlivoPostSchema,
  TransportPushbulletGetSchema,
  TransportPushbulletPostSchema,
  TransportPushoverGetSchema,
  TransportPushoverPostSchema,
  TransportPushyGetSchema,
  TransportPushyPostSchema,
  TransportRingCentralGetSchema,
  TransportRingCentralPostSchema,
  TransportRocketChatGetSchema,
  TransportRocketChatPostSchema,
  TransportSendberryGetSchema,
  TransportSendberryPostSchema,
  TransportSendinblueGetSchema,
  TransportSendinbluePostSchema,
  TransportSimpleTextinGetSchema,
  TransportSimpleTextinPostSchema,
  TransportSinchGetSchema,
  TransportSinchPostSchema,
  TransportSlackGetSchema,
  TransportSlackPostSchema,
  TransportSms77GetSchema,
  TransportSms77PostSchema,
  TransportSmsBiurasGetSchema,
  TransportSmsBiurasPostSchema,
  TransportSmsFactorGetSchema,
  TransportSmsFactorPostSchema,
  TransportSmsapiGetSchema,
  TransportSmsapiPostSchema,
  TransportSmscGetSchema,
  TransportSmscPostSchema,
  TransportSmsmodeGetSchema,
  TransportSmsmodePostSchema,
  TransportSpotHitGetSchema,
  TransportSpotHitPostSchema,
  TransportTelegramGetSchema,
  TransportTelegramPostSchema,
  TransportTelnyxGetSchema,
  TransportTelnyxPostSchema,
  TransportTermiiGetSchema,
  TransportTermiiPostSchema,
  TransportTrelloGetSchema,
  TransportTrelloPostSchema,
  TransportTurboSmsGetSchema,
  TransportTurboSmsPostSchema,
  TransportTwilioGetSchema,
  TransportTwilioPostSchema,
  TransportTwitterGetSchema,
  TransportTwitterPostSchema,
  TransportVonageGetSchema,
  TransportVonagePostSchema,
  TransportWebhookGetSchema,
  TransportWebhookPostSchema,
  TransportYunpianGetSchema,
  TransportYunpianPostSchema,
  TransportZendeskGetSchema,
  TransportZendeskPostSchema,
  TransportZulipGetSchema,
  TransportZulipPostSchema,
  UserAccountGetSchema,
  UserAccountLevelCodeGetSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAlertLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          monitor: Schema.optionalKey(Schema.String),
          'monitor[]': Schema.optionalKey(Schema.Array(Schema.String)),
          alertService: Schema.optionalKey(Schema.String),
          'alertService[]': Schema.optionalKey(Schema.Array(Schema.String)),
          alertLogStatusCode: Schema.optionalKey(Schema.String),
          'alertLogStatusCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertLogGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertLogStatusCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AlertLogStatusCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AlertLogGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertServiceGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlertService: t.procedure
    .input(Schema.toStandardSchemaV1(AlertServicePostSchema))
    .output(Schema.toStandardSchemaV1(AlertServiceGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceTransportCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AlertServiceTransportCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceTransportCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AlertServiceTransportCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AlertServiceGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAlertServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          alertServiceName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the alert service. Max 255 characters.' }),
          alertServiceNotes: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10000, {
                  expected: 'a string of at most 10000 characters',
                }),
              ),
            ).annotate({
              description:
                'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
            }),
          ),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          mediaObjects: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
            }),
          ),
          recipientEmailAddress: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The email address where alerts will be sent.',
            jsonSchemaExternalDocs: { url: 'https://schema.org/email' },
          }),
          recipientPhoneNumber: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
          }),
          transportAlerta: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportAllMySms: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportAmazonSns: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportBandwidth: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportChatwork: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportClickSend: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportClickatell: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportContactEveryone: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportDiscord: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportEngagespot: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportEsendex: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportExpo: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportFirebase: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportFortySixElks: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportFreeMobile: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportFreshdesk: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportGatewayApi: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportGitter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportGoogleChat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportGotify: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportHelpScout: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportInfobip: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportIqsms: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportKazInfoTeh: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportLightSms: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportLineNotify: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportLinkedIn: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMailjet: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMastodon: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMattermost: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMercure: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMessageBird: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMessageMedia: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMicrosoftTeams: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportMobyt: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportOctopush: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportOneSignal: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportOpsgenie: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportOrangeSms: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportOvhCloud: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportPagerDuty: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportPagerTree: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportPlivo: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportPushbullet: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportPushover: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportPushy: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportRingCentral: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportRocketChat: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSendberry: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSendinblue: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSimpleTextin: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSinch: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSlack: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSms77: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSmsBiuras: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSmsFactor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSmsapi: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSmsc: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSmsmode: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportSpotHit: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportTelegram: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportTelnyx: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportTermii: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportTrello: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportTurboSms: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportTwilio: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportTwitter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportVonage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportWebhook: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportYunpian: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportZendesk: Schema.optionalKey(Schema.NullOr(Schema.String)),
          transportZulip: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertServiceGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlertServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditsConsumption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CreditsConsumptionGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditsConsumptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CreditsConsumptionGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HttpMethodCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HttpMethodCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaObjectGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMediaObject: t.procedure
    .output(Schema.toStandardSchemaV1(MediaObjectGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaObjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MediaObjectGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMediaObjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonitorGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(MonitorPostSchema))
    .output(Schema.toStandardSchemaV1(MonitorGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonitorStatusCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorStatusCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          monitor: Schema.optionalKey(Schema.String),
          'monitor[]': Schema.optionalKey(Schema.Array(Schema.String)),
          monitorStatusCode: Schema.optionalKey(Schema.String),
          'monitorStatusCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonitorStatusLogGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorStatusLogGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MonitorTypeCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorTypeCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MonitorGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMonitorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          alertPayloadExtended: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2100000, {
                  expected: 'a string of at most 2100000 characters',
                }),
              ),
            ).annotate({
              description:
                'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
            }),
          ),
          alertPayloadShort: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({
              description:
                'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
            }),
          ),
          alertServices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The alert services that are related to this resource.',
            }),
          ),
          allowUnauthenticatedPings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that the monitor will accept pings that are not OAuth authenticated.',
            }),
          ),
          contentCheckMustNotExist: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
            }),
          ),
          contentCheckText: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
            }),
          ),
          contentCheckUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({
              description:
                'The URL that the Web Content monitor type must evaluate for the specified conditions.',
              jsonSchemaExternalDocs: { url: 'https://schema.org/url' },
            }),
          ),
          contentCheckXpathFilter: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
            }),
          ),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          graceSeconds: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
            }),
          ),
          intervalDays: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            }),
          ),
          intervalHours: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            }),
          ),
          intervalMinutes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            }),
          ),
          intervalMonths: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            }),
          ),
          intervalSeconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            }),
          ),
          intervalYears: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
            }),
          ),
          isMonitorPaused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates that the monitor is paused and will not send alerts.',
            }),
          ),
          monitorName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the monitor. Max 255 characters.' }),
          monitorNotes: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10000, {
                  expected: 'a string of at most 10000 characters',
                }),
              ),
            ).annotate({
              description:
                'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
            }),
          ),
          publicDescription: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10000, {
                  expected: 'a string of at most 10000 characters',
                }),
              ),
            ).annotate({
              description:
                'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
            }),
          ),
          startMonitorAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
            }),
          ),
          timezoneCode: Schema.String.annotate({
            description:
              'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
          }),
          webResponseSecondsLimit: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
            }),
          ),
          webResponseUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({
              description:
                'The URL that the Web Response monitor type must evaluate for the specified conditions.',
              jsonSchemaExternalDocs: { url: 'https://schema.org/url' },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MonitorGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMonitorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PartitionGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPartition: t.procedure
    .input(Schema.toStandardSchemaV1(PartitionPostSchema))
    .output(Schema.toStandardSchemaV1(PartitionGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PartitionGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPartitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          partitionName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the partition. Max 255 characters.' }),
          partitionNotes: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 10000, {
                  expected: 'a string of at most 10000 characters',
                }),
              ),
            ).annotate({
              description:
                'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPartitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          monitor: Schema.optionalKey(Schema.String),
          'monitor[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PingGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPing: t.procedure
    .input(Schema.toStandardSchemaV1(PingPostSchema))
    .output(Schema.toStandardSchemaV1(PingGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingMethodCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PingMethodCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingMethodCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PingMethodCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PingGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          inviteeEmail: Schema.optionalKey(Schema.String),
          'inviteeEmail[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamInvitationGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamInvitation: t.procedure
    .input(Schema.toStandardSchemaV1(TeamInvitationPostSchema))
    .output(Schema.toStandardSchemaV1(TeamInvitationGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamInvitationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamInvitationGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamInvitationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          userAccount: Schema.optionalKey(Schema.String),
          'userAccount[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamMemberGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamMemberRoleCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamMemberRoleCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamMemberGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTeamMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          teamMemberRoleCode: Schema.NullOr(Schema.String).annotate({
            description: 'The role of the team member on the team.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamMemberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTimezoneCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TimezoneCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTimezoneCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TimezoneCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAlerta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportAlertaGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAlerta: t.procedure
    .input(Schema.toStandardSchemaV1(TransportAlertaPostSchema))
    .output(Schema.toStandardSchemaV1(TransportAlertaGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAlertaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportAlertaGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAlertaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          alertaApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({ description: 'The API key for the Alerta service.' }),
          alertaCorrelate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'The comma-separated list of related event names for the Alerta service.',
            }),
          ),
          alertaEnvironment: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The environment value for the Alerta service.' }),
          ),
          alertaEvent: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The event value for the Alerta service.' }),
          alertaGroup: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The group value for the Alerta service.' }),
          ),
          alertaHost: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ).annotate({
            description: 'The host name for the Alerta service (omit the "https://" part).',
          }),
          alertaOrigin: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The origin value for the Alerta service.' }),
          ),
          alertaResource: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The resource value for the Alerta service.' }),
          alertaService: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The comma-separated list of affected services for the Alerta service.',
            }),
          ),
          alertaSeverity: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The severity value for the Alerta service.' }),
          ),
          alertaStatus: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The status value for the Alerta service.' }),
          ),
          alertaTags: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The comma-separated list of tags for the Alerta service.' }),
          ),
          alertaType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The type value for the Alerta service.' }),
          ),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportAlertaGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAlertaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAllMySms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportAllMySmsGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAllMySms: t.procedure
    .input(Schema.toStandardSchemaV1(TransportAllMySmsPostSchema))
    .output(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAllMySmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAllMySmsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          allMySmsApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Allmysms service. Stored in encrypted format.',
          }),
          allMySmsFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The sender value (default 36180) for the Allmysms service.',
            }),
          ),
          allMySmsLogin: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The login credential for the Allmysms service.' }),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportAllMySmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAllMySmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAmazonSns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportAmazonSnsGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAmazonSns: t.procedure
    .input(Schema.toStandardSchemaV1(TransportAmazonSnsPostSchema))
    .output(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAmazonSnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAmazonSnsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          amazonSnsAccessKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The access key for the Amazon SNS service.' }),
          amazonSnsRegion: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The region for the Amazon SNS service.' }),
          amazonSnsSecretKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
          }),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportAmazonSnsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAmazonSnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportBandwidth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportBandwidthGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportBandwidth: t.procedure
    .input(Schema.toStandardSchemaV1(TransportBandwidthPostSchema))
    .output(Schema.toStandardSchemaV1(TransportBandwidthGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportBandwidthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportBandwidthGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportBandwidthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          bandwidthAccountId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The account ID value for the Bandwidth service.' }),
          bandwidthApplicationId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The application ID value for the Bandwidth service.' }),
          bandwidthFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The from value for the Bandwidth service.' }),
          bandwidthPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The password for the Bandwidth service. Stored in encrypted format.',
          }),
          bandwidthUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The username for the Bandwidth service.' }),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportBandwidthGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportBandwidthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportChatwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportChatworkGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportChatwork: t.procedure
    .input(Schema.toStandardSchemaV1(TransportChatworkPostSchema))
    .output(Schema.toStandardSchemaV1(TransportChatworkGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportChatworkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportChatworkGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportChatworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          chatworkApiToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API token for the Chatwork service. Stored in encrypted format.',
          }),
          chatworkRoomId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The room ID for the Chatwork service.' }),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportChatworkGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportChatworkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportClickSendGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportClickSend: t.procedure
    .input(Schema.toStandardSchemaV1(TransportClickSendPostSchema))
    .output(Schema.toStandardSchemaV1(TransportClickSendGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickSendId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportClickSendGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickSendId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          clickSendApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the ClickSend service. Stored in encrypted format.',
          }),
          clickSendApiUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The API username for the ClickSend service.' }),
          clickSendFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The from value for the ClickSend service.' }),
          ),
          clickSendFromEmail: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'The from email value where replies must be emailed for the ClickSend service.',
              jsonSchemaExternalDocs: { url: 'https://schema.org/email' },
            }),
          ),
          clickSendListId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The recipient list ID value for the ClickSend service.' }),
          ),
          clickSendSource: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The source method of sending value for the ClickSend service.',
            }),
          ),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportClickSendGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickSendId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickatell: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportClickatellGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportClickatell: t.procedure
    .input(Schema.toStandardSchemaV1(TransportClickatellPostSchema))
    .output(Schema.toStandardSchemaV1(TransportClickatellGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickatellId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportClickatellGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickatellId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          clickatellAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the Clickatell service. Stored in encrypted format.',
          }),
          clickatellFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The from value for the Clickatell service.' }),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportClickatellGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickatellId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportContactEveryone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportContactEveryoneGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportContactEveryone: t.procedure
    .input(Schema.toStandardSchemaV1(TransportContactEveryonePostSchema))
    .output(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportContactEveryoneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportContactEveryoneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          contactEveryoneCategory: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
            }),
          ),
          contactEveryoneDiffusionName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
            }),
          ),
          contactEveryoneToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Contact Everyone service. Stored in encrypted format.',
          }),
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportContactEveryoneGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportContactEveryoneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportDiscord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportDiscordGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportDiscord: t.procedure
    .input(Schema.toStandardSchemaV1(TransportDiscordPostSchema))
    .output(Schema.toStandardSchemaV1(TransportDiscordGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportDiscordId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportDiscordGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportDiscordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          discordToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Discord service. Stored in encrypted format.',
          }),
          discordWebhookId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The webhook ID for the Discord service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportDiscordGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportDiscordId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportEmailGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEmail: t.procedure
    .input(Schema.toStandardSchemaV1(TransportEmailPostSchema))
    .output(Schema.toStandardSchemaV1(TransportEmailGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEmailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportEmailGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEmailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          emailFromAddress: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The sender email address for the SMTP Email service.',
            jsonSchemaExternalDocs: { url: 'https://schema.org/email' },
          }),
          emailFromName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender name for the SMTP Email service.' }),
          emailPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The password for the SMTP Email service. Stored in encrypted format.',
          }),
          emailPort: Schema.NullOr(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
          ).annotate({ description: 'The port for the SMTP Email service.' }),
          emailServer: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The server for the SMTP Email service.' }),
          emailUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The username for the SMTP Email service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportEmailGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEmailId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEngagespot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportEngagespotGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEngagespot: t.procedure
    .input(Schema.toStandardSchemaV1(TransportEngagespotPostSchema))
    .output(Schema.toStandardSchemaV1(TransportEngagespotGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEngagespotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportEngagespotGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEngagespotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          engagespotApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the EngageSpot service. Stored in encrypted format.',
          }),
          engagespotCampaignName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The campaign name for the EngageSpot service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportEngagespotGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEngagespotId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEsendex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportEsendexGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEsendex: t.procedure
    .input(Schema.toStandardSchemaV1(TransportEsendexPostSchema))
    .output(Schema.toStandardSchemaV1(TransportEsendexGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEsendexId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportEsendexGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEsendexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          esendexAccountReference: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The account reference that the message should be sent from for the Esendex service.',
          }),
          esendexFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
          }),
          esendexPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API password for the Esendex service. Stored in encrypted format.',
          }),
          esendexUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The account email for the Esendex service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportEsendexGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEsendexId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportExpo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportExpoGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportExpo: t.procedure
    .input(Schema.toStandardSchemaV1(TransportExpoPostSchema))
    .output(Schema.toStandardSchemaV1(TransportExpoGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportExpoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportExpoGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportExpoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          expoToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Expo service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportExpoGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportExpoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFirebase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportFirebaseGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFirebase: t.procedure
    .input(Schema.toStandardSchemaV1(TransportFirebasePostSchema))
    .output(Schema.toStandardSchemaV1(TransportFirebaseGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFirebaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportFirebaseGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFirebaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          firebasePassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The password for the Firebase service. Stored in encrypted format.',
          }),
          firebaseUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The username for the Firebase service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportFirebaseGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFirebaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFortySixElks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportFortySixElksGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFortySixElks: t.procedure
    .input(Schema.toStandardSchemaV1(TransportFortySixElksPostSchema))
    .output(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFortySixElksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFortySixElksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          fortySixElksApiPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API password for the 46elks service. Stored in encrypted format.',
          }),
          fortySixElksApiUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The API username for the 46elks service.' }),
          fortySixElksFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportFortySixElksGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFortySixElksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreeMobile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportFreeMobileGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFreeMobile: t.procedure
    .input(Schema.toStandardSchemaV1(TransportFreeMobilePostSchema))
    .output(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreeMobileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreeMobileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          freeMobileApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Free Mobile service. Stored in encrypted format.',
          }),
          freeMobileLogin: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The login for the Free Mobile service.' }),
          freeMobilePhone: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The phone number for the Free Mobile service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportFreeMobileGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreeMobileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreshdesk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportFreshdeskGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFreshdesk: t.procedure
    .input(Schema.toStandardSchemaV1(TransportFreshdeskPostSchema))
    .output(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreshdeskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreshdeskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          freshdeskApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Freshdesk service. Stored in encrypted format.',
          }),
          freshdeskEmail: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The requester email address for the Freshdesk service.',
            jsonSchemaExternalDocs: { url: 'https://schema.org/email' },
          }),
          freshdeskHost: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
          }),
          freshdeskPriority: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The ticket priority for the Freshdesk service.',
            }),
          ),
          freshdeskType: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The ticket type for the Freshdesk service.' }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportFreshdeskGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreshdeskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGatewayApi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportGatewayApiGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGatewayApi: t.procedure
    .input(Schema.toStandardSchemaV1(TransportGatewayApiPostSchema))
    .output(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGatewayApiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGatewayApiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          gatewayApiFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender name for the Gateway API service.' }),
          gatewayApiToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Gateway API service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportGatewayApiGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGatewayApiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGitter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportGitterGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGitter: t.procedure
    .input(Schema.toStandardSchemaV1(TransportGitterPostSchema))
    .output(Schema.toStandardSchemaV1(TransportGitterGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGitterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportGitterGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGitterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          gitterRoomId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The room ID for the Gitter service.' }),
          gitterToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Gitter service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportGitterGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGitterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGoogleChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportGoogleChatGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGoogleChat: t.procedure
    .input(Schema.toStandardSchemaV1(TransportGoogleChatPostSchema))
    .output(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGoogleChatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGoogleChatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          googleChatAccessKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The access key for the Google Chat service.' }),
          googleChatAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              'The access token for the Google Chat service. Stored in encrypted format.',
          }),
          googleChatSpace: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The space name for the Google Chat service.' }),
          googleChatThreadKey: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The optional thread key for the Google Chat service.' }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportGoogleChatGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGoogleChatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGotify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportGotifyGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGotify: t.procedure
    .input(Schema.toStandardSchemaV1(TransportGotifyPostSchema))
    .output(Schema.toStandardSchemaV1(TransportGotifyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGotifyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportGotifyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGotifyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          gotifyApiUrl: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
            jsonSchemaExternalDocs: { url: 'https://schema.org/url' },
          }),
          gotifyAppToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The app token for the Gotify service. Stored in encrypted format.',
          }),
          gotifyPriority: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The priority for the Gotify service.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportGotifyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGotifyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportHelpScout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportHelpScoutGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportHelpScout: t.procedure
    .input(Schema.toStandardSchemaV1(TransportHelpScoutPostSchema))
    .output(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportHelpScoutId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportHelpScoutId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          helpScoutCustomerEmail: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The requester customer email address for the HelpScout service.',
            jsonSchemaExternalDocs: { url: 'https://schema.org/email' },
          }),
          helpScoutMailboxId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))).annotate({
              description: 'The mailbox ID for the HelpScout service.',
            }),
          ),
          helpScoutOauthToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportHelpScoutGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportHelpScoutId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportInfobip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportInfobipGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportInfobip: t.procedure
    .input(Schema.toStandardSchemaV1(TransportInfobipPostSchema))
    .output(Schema.toStandardSchemaV1(TransportInfobipGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportInfobipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportInfobipGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportInfobipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          infobipAuthToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The auth token for the Infobip service. Stored in encrypted format.',
          }),
          infobipFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the Infobip service.' }),
          infobipHost: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The host for the Infobip service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportInfobipGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportInfobipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportIqsms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportIqsmsGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportIqsms: t.procedure
    .input(Schema.toStandardSchemaV1(TransportIqsmsPostSchema))
    .output(Schema.toStandardSchemaV1(TransportIqsmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportIqsmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportIqsmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportIqsmsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          iqsmsFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the Iqsms service.' }),
          iqsmsLogin: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The login for the Iqsms service.' }),
          iqsmsPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The password for the Iqsms service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportIqsmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportIqsmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportKazInfoTeh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportKazInfoTehGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportKazInfoTeh: t.procedure
    .input(Schema.toStandardSchemaV1(TransportKazInfoTehPostSchema))
    .output(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportKazInfoTehId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportKazInfoTehId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          kazInfoTehFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The from value for the KazInfoTeh service.' }),
          kazInfoTehPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
          }),
          kazInfoTehUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The username for the KazInfoTeh service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportKazInfoTehGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportKazInfoTehId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLightSms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportLightSmsGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLightSms: t.procedure
    .input(Schema.toStandardSchemaV1(TransportLightSmsPostSchema))
    .output(Schema.toStandardSchemaV1(TransportLightSmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLightSmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportLightSmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLightSmsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          lightSmsLogin: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The login for the LightSMS service.' }),
          lightSmsPhone: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender phone number for the LightSMS service.' }),
          lightSmsToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the LightSMS service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportLightSmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLightSmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLineNotify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportLineNotifyGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLineNotify: t.procedure
    .input(Schema.toStandardSchemaV1(TransportLineNotifyPostSchema))
    .output(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLineNotifyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLineNotifyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          lineNotifyAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              'The access token for the LINE Notify service. Stored in encrypted format.',
          }),
          lineNotifyStickerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The sticker ID value for the LINE Notify service.',
            }),
          ),
          lineNotifyStickerPackageId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The sticker package ID value for the LINE Notify service.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportLineNotifyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLineNotifyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLinkedIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportLinkedInGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLinkedIn: t.procedure
    .input(Schema.toStandardSchemaV1(TransportLinkedInPostSchema))
    .output(Schema.toStandardSchemaV1(TransportLinkedInGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLinkedInId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportLinkedInGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLinkedInId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          linkedInToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the LinkedIn service. Stored in encrypted format.',
          }),
          linkedInUserId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The user ID for the LinkedIn service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportLinkedInGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLinkedInId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMailjet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMailjetGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMailjet: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMailjetPostSchema))
    .output(Schema.toStandardSchemaV1(TransportMailjetGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMailjetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMailjetGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMailjetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          mailjetFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The alphanumeric sender ID for the MailJet service.' }),
          mailjetToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMailjetGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMailjetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMastodon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMastodonGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMastodon: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMastodonPostSchema))
    .output(Schema.toStandardSchemaV1(TransportMastodonGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMastodonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMastodonGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMastodonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          mastodonAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the Mastodon service. Stored in encrypted format.',
          }),
          mastodonHost: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ).annotate({
            description: 'The host name for the Mastodon service (omit the "https://" part).',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMastodonGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMastodonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMattermost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMattermostGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMattermost: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMattermostPostSchema))
    .output(Schema.toStandardSchemaV1(TransportMattermostGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMattermostId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMattermostGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMattermostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          mattermostAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the Mattermost service. Stored in encrypted format.',
          }),
          mattermostChannel: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The default channel ID for the Mattermost service.' }),
          mattermostHost: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The host for the Mattermost service.' }),
          mattermostPath: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The optional path for the Mattermost service.' }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMattermostGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMattermostId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMercure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMercureGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMercure: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMercurePostSchema))
    .output(Schema.toStandardSchemaV1(TransportMercureGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMercureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMercureGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMercureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          mercureHubJwtToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
          }),
          mercureHubUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The URL for the hub for the Mercure service.',
              jsonSchemaExternalDocs: { url: 'https://schema.org/url' },
            }),
          ),
          mercureTopic: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The optional topic for the Mercure service.' }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMercureGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMercureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageBird: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMessageBirdGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMessageBird: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMessageBirdPostSchema))
    .output(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageBirdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageBirdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          messageBirdFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the MessageBird service.' }),
          messageBirdToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the MessageBird service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMessageBirdGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageBirdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMessageMediaGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMessageMedia: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMessageMediaPostSchema))
    .output(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageMediaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageMediaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          messageMediaApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The API key for the MessageMedia service.' }),
          messageMediaApiSecret: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
          }),
          messageMediaFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The optional registered sender ID for the MessageMedia service.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMessageMediaGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageMediaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMicrosoftTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMicrosoftTeamsGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMicrosoftTeams: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMicrosoftTeamsPostSchema))
    .output(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMicrosoftTeamsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMicrosoftTeamsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          microsoftTeamsPath: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMicrosoftTeamsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMicrosoftTeamsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMobyt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportMobytGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMobyt: t.procedure
    .input(Schema.toStandardSchemaV1(TransportMobytPostSchema))
    .output(Schema.toStandardSchemaV1(TransportMobytGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMobytId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportMobytGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMobytId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          mobytAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the Mobyt service. Stored in encrypted format.',
          }),
          mobytFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender for the Mobyt service.' }),
          mobytTypeQuality: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
          }),
          mobytUserKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The user key for the Mobyt service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportMobytGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMobytId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOctopush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportOctopushGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOctopush: t.procedure
    .input(Schema.toStandardSchemaV1(TransportOctopushPostSchema))
    .output(Schema.toStandardSchemaV1(TransportOctopushGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOctopushId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportOctopushGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOctopushId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          octopushApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Octopush service. Stored in encrypted format.',
          }),
          octopushFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the Octopush service.' }),
          octopushType: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
          }),
          octopushUserLogin: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The user login (email) for the Octopush service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportOctopushGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOctopushId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOneSignal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportOneSignalGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOneSignal: t.procedure
    .input(Schema.toStandardSchemaV1(TransportOneSignalPostSchema))
    .output(Schema.toStandardSchemaV1(TransportOneSignalGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOneSignalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportOneSignalGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOneSignalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          oneSignalApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              'The API (auth) key for the One Signal service. Stored in encrypted format.',
          }),
          oneSignalAppId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The App ID for the One Signal service.' }),
          oneSignalDefaultRecipientId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The optional default recipient ID for the One Signal service.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportOneSignalGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOneSignalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOpsgenie: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportOpsgenieGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOpsgenie: t.procedure
    .input(Schema.toStandardSchemaV1(TransportOpsgeniePostSchema))
    .output(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOpsgenieId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOpsgenieId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          opsgenieAlias: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The alias for the Opsgenie service.' }),
          ),
          opsgenieApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Opsgenie service. Stored in encrypted format.',
          }),
          opsgenieEntity: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The entity for the Opsgenie service.' }),
          ),
          opsgenieNote: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The note for the Opsgenie service.' }),
          ),
          opsgeniePriority: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The priority for the Opsgenie service.' }),
          ),
          opsgenieUser: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The user for the Opsgenie service.' }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportOpsgenieGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOpsgenieId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOrangeSms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportOrangeSmsGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOrangeSms: t.procedure
    .input(Schema.toStandardSchemaV1(TransportOrangeSmsPostSchema))
    .output(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOrangeSmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOrangeSmsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          orangeSmsClientId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The app client ID for the Orange SMS service.' }),
          orangeSmsClientSecret: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              'The app client secret for the Orange SMS service. Stored in encrypted format.',
          }),
          orangeSmsFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender phone number for the Orange SMS service.' }),
          orangeSmsSenderName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender name for the Orange SMS service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportOrangeSmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOrangeSmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOvhCloud: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportOvhCloudGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOvhCloud: t.procedure
    .input(Schema.toStandardSchemaV1(TransportOvhCloudPostSchema))
    .output(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOvhCloudId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOvhCloudId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          ovhCloudApplicationKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The application key for the OVHcloud service.' }),
          ovhCloudApplicationSecret: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              'The application secret for the OVHcloud service. Stored in encrypted format.',
          }),
          ovhCloudConsumerKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The consumer key for the OVHcloud service.' }),
          ovhCloudSender: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The optional sender for the OVHcloud service.' }),
          ),
          ovhCloudServiceName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The service name for the OVHcloud service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportOvhCloudGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOvhCloudId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerDuty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportPagerDutyGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPagerDuty: t.procedure
    .input(Schema.toStandardSchemaV1(TransportPagerDutyPostSchema))
    .output(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerDutyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerDutyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          pagerDutyApiToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API token for the Pager Duty service. Stored in encrypted format.',
          }),
          pagerDutyDedupKey: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The dedup key for the Pager Duty service.' }),
          ),
          pagerDutyEventAction: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The event action for the Pager Duty service.' }),
          pagerDutyPayloadClass: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The payload class for the Pager Duty service.' }),
          ),
          pagerDutyPayloadComponent: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The payload component for the Pager Duty service.' }),
          ),
          pagerDutyPayloadGroup: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The payload group for the Pager Duty service.' }),
          ),
          pagerDutyPayloadSeverity: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The payload severity for the Pager Duty service.' }),
          ),
          pagerDutyPayloadSource: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The payload source for the Pager Duty service.' }),
          ),
          pagerDutyRoutingKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The routing key for the Pager Duty service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportPagerDutyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerDutyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerTree: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportPagerTreeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPagerTree: t.procedure
    .input(Schema.toStandardSchemaV1(TransportPagerTreePostSchema))
    .output(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerTreeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerTreeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          pagerTreeAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the Pager Tree service. Stored in encrypted format.',
          }),
          pagerTreeAccountUserId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
            }),
          ),
          pagerTreeRouterId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
            }),
          ),
          pagerTreeTeamId: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description:
                'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
            }),
          ),
          pagerTreeUrgency: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The urgency for the Pager Tree service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportPagerTreeGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerTreeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPlivo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportPlivoGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPlivo: t.procedure
    .input(Schema.toStandardSchemaV1(TransportPlivoPostSchema))
    .output(Schema.toStandardSchemaV1(TransportPlivoGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPlivoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportPlivoGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPlivoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          plivoAuthId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The auth ID for the Plivo service.' }),
          plivoAuthToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The auth token for the Plivo service. Stored in encrypted format.',
          }),
          plivoFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the Plivo service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportPlivoGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPlivoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushbullet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportPushbulletGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushbullet: t.procedure
    .input(Schema.toStandardSchemaV1(TransportPushbulletPostSchema))
    .output(Schema.toStandardSchemaV1(TransportPushbulletGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushbulletId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportPushbulletGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushbulletId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          pushbulletAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the Pushbullet service. Stored in encrypted format.',
          }),
          pushbulletEmail: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The recipient email for the Pushbullet service.',
              jsonSchemaExternalDocs: { url: 'https://schema.org/email' },
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportPushbulletGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushbulletId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportPushoverGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushover: t.procedure
    .input(Schema.toStandardSchemaV1(TransportPushoverPostSchema))
    .output(Schema.toStandardSchemaV1(TransportPushoverGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushoverId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportPushoverGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushoverId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          pushoverAppToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The app token for the Pushover service. Stored in encrypted format.',
          }),
          pushoverUserKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The user key for the Pushover service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportPushoverGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushoverId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportPushyGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushy: t.procedure
    .input(Schema.toStandardSchemaV1(TransportPushyPostSchema))
    .output(Schema.toStandardSchemaV1(TransportPushyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportPushyGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          pushyApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Pushy service. Stored in encrypted format.',
          }),
          pushyTo: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The recipient ID for the Pushy service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportPushyGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRingCentral: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportRingCentralGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportRingCentral: t.procedure
    .input(Schema.toStandardSchemaV1(TransportRingCentralPostSchema))
    .output(Schema.toStandardSchemaV1(TransportRingCentralGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRingCentralId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportRingCentralGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRingCentralId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          ringCentralApiToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API token for the Ring Central service. Stored in encrypted format.',
          }),
          ringCentralFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the Ring Central service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportRingCentralGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRingCentralId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRocketChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportRocketChatGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportRocketChat: t.procedure
    .input(Schema.toStandardSchemaV1(TransportRocketChatPostSchema))
    .output(Schema.toStandardSchemaV1(TransportRocketChatGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRocketChatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportRocketChatGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRocketChatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          rocketChatChannel: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The channel for the Rocket Chat service.' }),
          rocketChatToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description:
              'The access token for the Rocket Chat service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportRocketChatGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRocketChatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendberry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSendberryGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSendberry: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSendberryPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSendberryGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendberryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSendberryGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendberryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          sendberryAuthKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The auth key for the Sendberry service.' }),
          sendberryFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender name or phone number for the Sendberry service.' }),
          sendberryPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The password for the Sendberry service. Stored in encrypted format.',
          }),
          sendberryUsername: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The username for the Sendberry service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSendberryGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendberryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendinblue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSendinblueGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSendinblue: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSendinbluePostSchema))
    .output(Schema.toStandardSchemaV1(TransportSendinblueGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendinblueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSendinblueGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendinblueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          sendinblueApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Sendinblue service. Stored in encrypted format.',
          }),
          sendinblueSenderPhone: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender phone number for the Sendinblue service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSendinblueGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendinblueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSimpleTextin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSimpleTextinGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSimpleTextin: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSimpleTextinPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSimpleTextinId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSimpleTextinId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          simpleTextinApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
          }),
          simpleTextinFrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The from value for the SimpleTextin service.' }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSimpleTextinGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSimpleTextinId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSinch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSinchGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSinch: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSinchPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSinchGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSinchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSinchGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSinchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          sinchAuthToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The auth token for the Sinch service. Stored in encrypted format.',
          }),
          sinchFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender for the Sinch service.' }),
          sinchServicePlanId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The service plan ID for the Sinch service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSinchGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSinchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSlack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSlackGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSlack: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSlackPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSlackGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSlackId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSlackGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSlackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          slackChannel: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
          }),
          slackToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Slack service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSlackGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSlackId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsBiuras: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSmsBiurasGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsBiuras: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSmsBiurasPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsBiurasId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsBiurasId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          smsBiurasApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
          }),
          smsBiurasFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender for the SMSBIURAS service.' }),
          smsBiurasUid: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The client code for the SMSBIURAS service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSmsBiurasGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsBiurasId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsFactor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSmsFactorGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsFactor: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSmsFactorPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsFactorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsFactorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          smsFactorPushType: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The push type for the SMSFactor service.' }),
          smsFactorSender: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the SMSFactor service.' }),
          smsFactorToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the SMSFactor service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSmsFactorGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsFactorId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSms77: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSms77GetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSms77: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSms77PostSchema))
    .output(Schema.toStandardSchemaV1(TransportSms77GetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSms77Id: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSms77GetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSms77Id: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          sms77ApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Sms77 service. Stored in encrypted format.',
          }),
          sms77From: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The optional sender for the Sms77 service.' }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSms77GetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSms77Id: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsapi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSmsapiGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsapi: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSmsapiPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSmsapiGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsapiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSmsapiGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsapiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          smsapiFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender name for the SMS API service.' }),
          smsapiToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API token for the SMS API service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSmsapiGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsapiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSmscGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsc: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSmscPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSmscGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmscId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSmscGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmscId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          smscFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
          }),
          smscLogin: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The login for the Smsc service.' }),
          smscPassword: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API password for the Smsc service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSmscGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmscId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsmode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSmsmodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsmode: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSmsmodePostSchema))
    .output(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsmodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsmodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          smsmodeApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Smsmode service. Stored in encrypted format.',
          }),
          smsmodeFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The from value for the Smsmode service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSmsmodeGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsmodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSpotHit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportSpotHitGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSpotHit: t.procedure
    .input(Schema.toStandardSchemaV1(TransportSpotHitPostSchema))
    .output(Schema.toStandardSchemaV1(TransportSpotHitGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSpotHitId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportSpotHitGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSpotHitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          spotHitFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
          }),
          spotHitToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportSpotHitGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSpotHitId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelegram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportTelegramGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTelegram: t.procedure
    .input(Schema.toStandardSchemaV1(TransportTelegramPostSchema))
    .output(Schema.toStandardSchemaV1(TransportTelegramGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelegramId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportTelegramGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelegramId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          telegramChatId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The chat ID for the Telegram service.' }),
          telegramToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Telegram service. Stored in encrypted format.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportTelegramGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelegramId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelnyx: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportTelnyxGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTelnyx: t.procedure
    .input(Schema.toStandardSchemaV1(TransportTelnyxPostSchema))
    .output(Schema.toStandardSchemaV1(TransportTelnyxGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelnyxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportTelnyxGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelnyxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          telnyxApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Telnyx service. Stored in encrypted format.',
          }),
          telnyxFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The from value for the Telnyx service.' }),
          telnyxMessagingProfileId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
          }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportTelnyxGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelnyxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTermii: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportTermiiGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTermii: t.procedure
    .input(Schema.toStandardSchemaV1(TransportTermiiPostSchema))
    .output(Schema.toStandardSchemaV1(TransportTermiiGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTermiiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportTermiiGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTermiiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          termiiApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Termii service. Stored in encrypted format.',
          }),
          termiiChannel: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The channel for the Termii service.' }),
          termiiFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender value for the Termii service.' }),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportTermiiGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTermiiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTrello: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportTrelloGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTrello: t.procedure
    .input(Schema.toStandardSchemaV1(TransportTrelloPostSchema))
    .output(Schema.toStandardSchemaV1(TransportTrelloGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTrelloId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportTrelloGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTrelloId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          trelloApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The API key for the Trello service.' }),
          trelloApiToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API token for the Trello service. Stored in encrypted format.',
          }),
          trelloListId: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The list ID for the Trello service.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportTrelloGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTrelloId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTurboSms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportTurboSmsGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTurboSms: t.procedure
    .input(Schema.toStandardSchemaV1(TransportTurboSmsPostSchema))
    .output(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTurboSmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTurboSmsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          turboSmsAuthToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The auth token for the TurboSms service. Stored in encrypted format.',
          }),
          turboSmsFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description:
              'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportTurboSmsGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTurboSmsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwilio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportTwilioGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTwilio: t.procedure
    .input(Schema.toStandardSchemaV1(TransportTwilioPostSchema))
    .output(Schema.toStandardSchemaV1(TransportTwilioGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwilioId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportTwilioGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwilioId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          twilioFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender for the Twilio service.' }),
          twilioSid: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The SID for the Twilio service.' }),
          twilioToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Twilio service. Stored in encrypted format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportTwilioGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwilioId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwitter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportTwitterGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTwitter: t.procedure
    .input(Schema.toStandardSchemaV1(TransportTwitterPostSchema))
    .output(Schema.toStandardSchemaV1(TransportTwitterGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwitterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportTwitterGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwitterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          twitterAccessToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The access token for the Twitter service. Stored in encrypted format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportTwitterGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwitterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportVonage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportVonageGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportVonage: t.procedure
    .input(Schema.toStandardSchemaV1(TransportVonagePostSchema))
    .output(Schema.toStandardSchemaV1(TransportVonageGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportVonageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportVonageGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportVonageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          vonageFrom: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The sender for the Vonage service.' }),
          vonageKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The key for the Vonage service.' }),
          vonageSecret: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The secret for the Vonage service. Stored in encrypted format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportVonageGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportVonageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportWebhookGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(TransportWebhookPostSchema))
    .output(Schema.toStandardSchemaV1(TransportWebhookGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportWebhookGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          httpMethodCode: Schema.String.annotate({
            description: 'The HTTP request method that must be used.',
          }),
          mustBeEncryptedValue: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ).annotate({
              description:
                'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          webhookHeaders: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
            }),
          ),
          webhookUrl: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The URL for the Webhook service.',
            jsonSchemaExternalDocs: { url: 'https://schema.org/url' },
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportWebhookGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportYunpian: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportYunpianGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportYunpian: t.procedure
    .input(Schema.toStandardSchemaV1(TransportYunpianPostSchema))
    .output(Schema.toStandardSchemaV1(TransportYunpianGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportYunpianId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportYunpianGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportYunpianId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          yunpianApiKey: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The API key for the Yunpian service. Stored in encrypted format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportYunpianGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportYunpianId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZendesk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportZendeskGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportZendesk: t.procedure
    .input(Schema.toStandardSchemaV1(TransportZendeskPostSchema))
    .output(Schema.toStandardSchemaV1(TransportZendeskGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZendeskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportZendeskGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZendeskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          zendeskEmail: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The login email address for the Zendesk service.',
            jsonSchemaExternalDocs: { url: 'https://schema.org/email' },
          }),
          zendeskHost: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'The host name for the Zendesk service (domain.zendesk.com).',
          }),
          zendeskToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Zendesk service. Stored in encrypted format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportZendeskGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZendeskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZulip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dataSegmentCode: Schema.optionalKey(Schema.String),
          'dataSegmentCode[]': Schema.optionalKey(Schema.Array(Schema.String)),
          partition: Schema.optionalKey(Schema.String),
          'partition[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransportZulipGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportZulip: t.procedure
    .input(Schema.toStandardSchemaV1(TransportZulipPostSchema))
    .output(Schema.toStandardSchemaV1(TransportZulipGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZulipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransportZulipGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZulipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          dataSegmentCode: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
            ).annotate({
              description:
                'User-provided string on which to segment and filter data. Max 50 characters.',
            }),
          ),
          transportName: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The name of the transport.' }),
          zulipChannel: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The channel for the Zulip service.' }),
          zulipEmail: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The email for the Zulip service.' }),
          zulipHost: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({ description: 'The host for the Zulip service.' }),
          zulipToken: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'The token for the Zulip service. Stored in encrypted format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransportZulipGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZulipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserAccountGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          'properties[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserAccountLevelCodeGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCodeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserAccountLevelCodeGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserAccountGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          creditsOveragePercentTripSwitch: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
            ).annotate({
              description:
                "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserAccountGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
